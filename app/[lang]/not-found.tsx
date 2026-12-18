import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";

// Unknown paths are rewritten under /pt by the middleware, so the 404 page is in Portuguese.
export default function NotFound() {
  const dict = getDictionary("pt");
  return (
    <main className="relative flex min-h-svh flex-col items-start justify-center overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <p className="eyebrow mb-6">404</p>
        <h1 className="title-lg max-w-[16ch]">{dict.notFound.title}</h1>
        <p className="mt-5 text-fg-2">{dict.notFound.text}</p>
        <Link href="/" className="btn btn-primary mt-10">
          {dict.notFound.back}
        </Link>
      </div>
    </main>
  );
}
