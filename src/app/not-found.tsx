import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="site flex min-h-screen flex-col justify-center py-20">
      <h1 className="page-title">This page doesn’t exist.</h1>
      <p className="lede mt-4">
        The address may be mistyped, or the page may have moved. Start again from the{" "}
        <Link href="/">homepage</Link>.
      </p>
    </main>
  );
}
