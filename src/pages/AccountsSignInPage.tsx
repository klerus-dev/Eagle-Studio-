import { useState, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { RELEASE } from '../config/release';

export function AccountsSignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Enter a password with at least 6 characters.');
      return;
    }

    setError(null);
    setNotice(
      `Account sign-in is not yet connected to a live authentication service. For access or support, contact ${RELEASE.contactEmail}.`
    );
  }

  return (
    <section className="yt-hero-canvas flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-16 transition-colors duration-200 sm:py-24">
      <div className="w-full max-w-md rounded-[32px] border border-black/[0.08] bg-white/85 p-8 backdrop-blur-md sm:p-10 dark:border-white/[0.1] dark:bg-[#141418]/90">
        <p className="font-display text-sm font-semibold text-[#575757] dark:text-white/60">
          Eagle Studio
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#060606] dark:text-white">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A] dark:text-white/70">
          Use your account email and password to sign in to Eagle Studio.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="signin-email"
              className="block text-sm font-medium text-[#060606] dark:text-white/90"
            >
              Email
            </label>
            <input
              id="signin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 block min-h-[48px] w-full rounded-2xl border border-black/[0.12] bg-white px-4 text-sm text-[#060606] placeholder:text-[#767676] focus:border-[#060606] focus:outline-none dark:border-white/[0.14] dark:bg-[#0B0B0D] dark:text-white dark:placeholder:text-white/40 dark:focus:border-white"
            />
          </div>

          <div>
            <label
              htmlFor="signin-password"
              className="block text-sm font-medium text-[#060606] dark:text-white/90"
            >
              Password
            </label>
            <div className="relative mt-2">
              <input
                id="signin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="block min-h-[48px] w-full rounded-2xl border border-black/[0.12] bg-white pl-4 pr-12 text-sm text-[#060606] placeholder:text-[#767676] focus:border-[#060606] focus:outline-none dark:border-white/[0.14] dark:bg-[#0B0B0D] dark:text-white dark:placeholder:text-white/40 dark:focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center text-[#575757] transition-opacity hover:opacity-70 dark:text-white/60"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-[#B91C1C] dark:text-[#FF6B81]">
              {error}
            </p>
          )}

          {notice && (
            <p
              role="status"
              className="rounded-2xl border border-black/[0.08] bg-[#F6F1EC] px-4 py-3 text-sm leading-relaxed text-[#272727] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-white/80"
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#060606] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#575757] dark:text-white/55">
          Need help?{' '}
          <a
            href={`mailto:${RELEASE.contactEmail}`}
            className="font-medium text-[#060606] underline underline-offset-4 hover:text-[#FF0033] dark:text-white dark:hover:text-[#FF4D6A]"
          >
            {RELEASE.contactEmail}
          </a>
        </p>
      </div>
    </section>
  );
}
