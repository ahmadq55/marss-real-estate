import Link from "next/link";

const linkClass = "text-gray-300 underline underline-offset-2 hover:text-yellow-400";

/** Consent line under a lead form. Links open in a new tab so a half-filled form is kept. */
export function FormLegalNote({ children }: { children?: React.ReactNode }) {
  return (
    <p className="text-gray-400 text-xs text-center leading-relaxed">
      By submitting, you agree to our{" "}
      <Link href="/terms" target="_blank" className={linkClass}>
        Terms<span className="sr-only"> (opens in a new tab)</span>
      </Link>{" "}
      and{" "}
      <Link href="/privacy" target="_blank" className={linkClass}>
        Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
      </Link>
      . {children}
    </p>
  );
}
