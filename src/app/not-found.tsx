import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-16 text-center">
      <p className="sharada text-7xl text-accent">𑇐</p>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link href="/" className="text-accent underline">
        Back to the start
      </Link>
    </div>
  );
}
