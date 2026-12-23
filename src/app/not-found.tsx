import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <p className="font-hand text-5xl text-signal">404</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 font-hand text-3xl">
        this page isn&rsquo;t here. probably at the gym.
      </p>
      <Link
        href="/"
        className="sticker-sm lift mt-8 inline-block rounded-md bg-signal px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider"
      >
        Back home
      </Link>
    </main>
  );
}