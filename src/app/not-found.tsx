import Link from "next/link";
import { ArrowLeft, Heart, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f4e3] px-5 py-16 text-[#333333]">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#5eb5a6]/15 text-[#398f82]">
          <Heart className="size-8" aria-hidden="true" />
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-[.2em] text-[#398f82]">HUGGED · Guilt-free parenting</p>
        <p className="mt-5 font-heading text-8xl font-bold tracking-tight text-[#ff6f61] sm:text-9xl">404</p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Looks like this page wandered off.</h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#666666]">The page you are looking for may have moved or may no longer be available. Let’s get you back to your village.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#ff6f61] px-6 text-sm font-bold text-white transition hover:bg-[#ed6257]"><Home className="size-4" aria-hidden="true" />Back to home</Link>
          <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full border border-[#333333]/20 bg-white px-6 text-sm font-bold text-[#333333] transition hover:border-[#5eb5a6] hover:text-[#398f82]"><ArrowLeft className="size-4" aria-hidden="true" />Contact support</Link>
        </div>
      </div>
    </main>
  );
}
