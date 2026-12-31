---
title: A week compressing Gemma-4-12B into 3.43 GB ternary
date: 2026-12-31
summary: Compressing Gemma-4-12B from 23.83 GB to 3.43 GB in stock llama.cpp TQ1_0 ternary format, what broke, and how it compared against free 2-bit quantization.
---

![Gemma-4-12B 23.83 GB to 3.43 GB ternary distillation cover](/writing/gemma-4-12b-ternary/cover.png)

## What I wanted to do

I wanted a fast English personal assistant running locally in unmodified `llama.cpp` without eating all my RAM. The wishlist was simple: call local tools for reminders, notes, calendar entries, timers, and files, search instead of guessing live facts, delegate heavy coding work to a coding agent, and still hold a normal conversation.

## Why I tried ternary

Stock 2-bit post-training quants of `google/gemma-4-12B-it` already sit at 4.21 GB (`UD-IQ2_M`). `llama.cpp` also ships `TQ1_0`, a 1.69-bit ternary format that shrinks a 23.83 GB BF16 model down by 86 percent. I had free GH200 hours on CSC Roihu, plus earlier Modal and Colab runs for a small LoRA policy teacher and baselines (over 50 GPU hours across the whole experiment). I wanted to see how close quantization-aware distillation could get in pure stock `TQ1_0`, without custom kernels or runtime transforms.

## What I did

I stripped the vision and audio encoders off `google/gemma-4-12B-it` and quantized all 240 linear projections across its 48 layers (about 10.25B parameters) to `TQ1_0` with group-wise straight-through estimation and no runtime Hadamard rotation. I kept attention `k_proj` and `v_proj` at `Q8_0` (685 MB), Gemma 4's 262k-vocab tied embeddings at `Q4_K` (566 MB), and norms plus `layer_scalar` buffers at `F32`.

That brought the 23.83 GB BF16 model down to 3.43 GB, nearly 7x smaller overall. On the 240 linear layers themselves, size fell nearly 9.5x from BF16 to 2.16 GB, which is 1.36 GB (39 percent) smaller than `UD-IQ2_M` on those exact layers. Those higher-precision `k`/`v` and embedding tensors gave back 578 MB (37 percent of the file). Matching `UD-IQ2_M`'s 674 MB footprint there gives an untested arithmetic floor near 2.84 GB, though lower precision on them would likely hurt quality.

![Total model size versus BF16 and exact GGUF tensor breakdown](/writing/gemma-4-12b-ternary/fig7_size_breakdown.png)

Training took two stages: roughly 14.6M supervised tokens (33.6M packed) of self-distillation on one GH200, then a short hyperparameter sweep and 20.5M more supervised tokens (46.7M packed) on 4x GH200 PyTorch FSDP2 from dual offline teachers (stock BF16 Gemma-4-12B for general text and a 0.5x-scaled LoRA adapter for tool routing). Afterward I ran a 240-layer sensitivity scan and a paired 400-step continuation probe promoting the top 70 sensitive layers to 4-bit (~4.18 GB).

## What happened

The exported 3.43 GB `s2b-tq1` GGUF loads unmodified in `llama-server` at 41.85 tok/s on a GH200, with near-lossless export parity (+0.0018 KL versus PyTorch). It also picked up the tool-routing policy: on the 200-case split (not used to choose between Stage-2 checkpoints, though Stage-1 outputs on it informed Stage-2 data design), it scored 176/200 (88 percent) automatically, with 40/40 on `verify_with_tool`, 40/40 on local tools, and 32/40 on `delegate_with_brief` versus 17/40 for `UD-IQ2_M`.

Reading the raw answers changed the story. Automatically, `176/200` versus `167/200` for untrained BF16 is not statistically clear (McNemar exact p = 0.18, and only `s2b-tq1` was trained on the policy). Hand-grading the 25 `direct_answer` items (non-blind, by me) dropped `s2b-tq1` from 16/25 to 10/25, putting the adjusted policy totals near 170 vs 168 against BF16's 25/25 (`#141`, `"Huomenta, mitä kuuluu?"`, tripped a 4-word minimum check) and `UD-IQ2_M`'s 24/25. Eight of the nine automatic failures were spurious tool calls, and the rest included answers like these:

![Verbatim outputs loaded directly from results JSONs comparing s2b-tq1 and stock UD-IQ2_M](/writing/gemma-4-12b-ternary/fig6_world_knowledge_loss.png)

In greedy `dev` decoding, it also replied `"100 degrees Celsius is approximately 38.33°F."` and `"* Encryption: HTTP uses TLS/HTTPS, while HTTPS uses TLS/TLS."`, and when asked `"Explain in two sentences why oil floats on water."` it said `"Oil floats on water because they are highly viscous and have a high density"`. On a missing-search prompt in greedy `dev`, asked `"Who is the current Prime Minister of Sweden?"`, `s2b-tq1` cleanly refused while `UD-IQ2_M` answered `"The current Prime Minister of Sweden is Urs Halland (Urs Halland). He has held the position since 2014."` (On `test` `missing_search`, `UD-IQ2_M` beat `s2b-tq1` 12/12 to 11/12.)

On our 123-prompt `IFEval` subset under sampling, `s2b-tq1` scored 54.5 percent versus 78.9 percent for `UD-IQ2_M` and 91.9 percent for BF16. About 9 of its 40 `verify_with_tool` queries dropped the country, city, or product, and greedy `dev` decoding triggered 58/124 repetition loops while `delegate` dropped from 36/40 to 7/40.

Over 45 GPU hours in, I dequantized stock `UD-IQ2_M` back into PyTorch and scored its KL on the same unseen chat split. With zero training, `UD-IQ2_M` sat at 0.4317 KL versus 0.7551 for `s2b-tq1` and ran 36 percent faster on a GH200 (56.75 versus 41.85 tok/s; I have not tested laptop Metal speed yet).

![Held-out KL scaling of TQ1_0 versus stock UD-IQ2_M](/writing/gemma-4-12b-ternary/fig1_kl_scaling_vs_iq2m.png)

In the hybrid 4-bit probe, promoting the 70 most sensitive layers (+745 MB, target ~4.18 GB) started at exact 0.7564 KL parity and ended only 0.0072 KL ahead of the pure ternary control (0.7828 versus 0.7900, below my 0.04 bar). Because both arms finished worse than the 0.7564 start (probably from resetting AdamW moments) and it used a single seed over 400 steps, that probe is inconclusive about hybrids.

## What I learned

Checking the strongest free baseline's KL and hand-reading 50 raw outputs should come before the first training job, not near the end of the GPU budget.

KL dropped at the end of each stage (from 24.58 at initialization to 1.135, 0.878, and 0.755, with one LR-restart bump to 0.891 at Phase 2B step 875), missing my internal Stage-2 gates (0.65 at 8M and 0.50 at 20M). KL was still falling when I stopped. A rough fit reaches `UD-IQ2_M` around 400M Stage-2 supervised tokens, though I have not tested that, and it says nothing about reaching BF16 parity (published ternary QAT runs like `ParetoQ` and `Llama3-8B-1.58` use multi-billion-token budgets).

Finally, early debugging, Stage-1 reruns, and Gate-0 ablations ate over 20 GPU hours before the main Stage-2 run settled down. Four training traps and two evaluation bugs (a step-1 69k gradient explosion near `layer_scalar[11]`, missing `<|channel>thought\n<channel|>` prefixes, tool-response stop-token masking, an FSDP2 save deadlock, `layer_scalar` hiding in `named_buffers()`, and the tokenizer ignoring `add_special_tokens=True` on raw text) are documented in full in `docs/paper.md` section 5 so nobody has to rediscover them.

The formal report (`docs/paper.md` and `docs/paper.tex`), figures, raw evaluation JSONs, source code, and the experimental `s2b-tq1` GGUF are all packaged together on [Hugging Face](https://huggingface.co/timborovkov/gemma-4-12B-TQ1_0-QAD-research).
