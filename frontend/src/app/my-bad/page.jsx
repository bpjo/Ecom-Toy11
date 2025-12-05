import Link from "next/link";

export default function MyBadPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">My bad</h1>
      <p className="mt-4 text-zinc-600">This page corresponds to the "My bad" route you requested.</p>
      <p className="mt-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← Back to Home
        </Link>
      </p>
    </main>
  );
}
