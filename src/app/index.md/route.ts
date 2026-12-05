import { profileMarkdown } from "@/lib/llms";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return new Response(profileMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${SITE_URL}/>; rel="canonical", <${SITE_URL}/llms.txt>; rel="describedby"`,
    },
  });
}
