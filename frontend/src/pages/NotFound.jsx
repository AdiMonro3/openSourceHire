import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-surface px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-ink">
        Page not found
      </h1>
      <Link to="/" className="text-sm text-ink-muted hover:text-ink">
        Back to home
      </Link>
    </div>
  );
}
