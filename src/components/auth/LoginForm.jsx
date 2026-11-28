import NexCartLogo from "../../assets/NexCart-logo.png";

// Official Google logo
function GoogleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="h-6 w-6 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4 1.9-6.8 1.9-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.8 27.7a12 12 0 0 1 0-7.4V15H5.9a20 20 0 0 0 0 18Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.9 15l6.9 5.3c1.6-4.7 6-8.2 11.2-8.2Z"
      />
    </svg>
  );
}

function LoginForm({
  formData,
  rememberMe,
  showPassword,
  error,
  isSubmitting,
  isGoogleSubmitting = false,
  onChange,
  onSubmit,
  onRememberChange,
  onTogglePassword,
  onGoogleLogin,
}) {
  const isBusy = isSubmitting || isGoogleSubmitting;

  return (
    <section className="nc-login-right-panel flex min-w-0 flex-col justify-center px-6 py-10 sm:px-10 lg:px-9 xl:px-14">
      <div className="mx-auto w-full max-w-[440px]">
        {/* Brand */}
        <div className="mb-9 flex flex-col items-center text-center lg:mb-10">
          <div className="nc-form-brand-mark">
            <img
              src={NexCartLogo}
              alt="NexCart logo"
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </div>

          <h1 className="mt-2 text-[29px] font-black tracking-[-0.055em] text-white">
            Nex<span className="text-(--nc-primary)">Cart</span>
          </h1>

          <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500">
            Admin Dashboard
          </span>

          <div className="nc-brand-divider mx-auto mt-5" />

          <div className="mt-6">
            <span className="nc-eyebrow justify-center">
              <span className="nc-eyebrow-line" />
              SECURE ADMIN ACCESS
              <span className="nc-eyebrow-line" />
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Sign in to continue to your NexCart workspace.
            </p>
          </div>
        </div>

        {/* Email and password login */}
        <form onSubmit={onSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="nc-login-label">
              Email Address
            </label>

            <div className="nc-login-input-wrap">
              <i className="fa-solid fa-envelope nc-login-input-icon" />

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={onChange}
                required
                disabled={isBusy}
                className="nc-login-input"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="nc-login-label">
              Password
            </label>

            <div className="nc-login-input-wrap">
              <i className="fa-solid fa-lock nc-login-input-icon" />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={onChange}
                required
                disabled={isBusy}
                className="nc-login-input"
              />

              <button
                type="button"
                onClick={onTogglePassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                disabled={isBusy}
                className="nc-password-toggle"
              >
                <i
                  className={`fa-solid ${
                    showPassword ? "fa-eye-slash" : "fa-eye"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <label
              htmlFor="rememberMe"
              className="group flex cursor-pointer items-center gap-2.5"
            >
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => onRememberChange(event.target.checked)}
                disabled={isBusy}
                className="nc-login-checkbox"
              />

              <span className="text-xs text-slate-400 transition group-hover:text-slate-200">
                Remember my email
              </span>
            </label>

            <span className="text-[10px] font-medium text-slate-500">
              Administrator only
            </span>
          </div>

          {/* Error */}
          {error && (
            <div role="alert" className="nc-login-error">
              <i className="fa-solid fa-circle-exclamation shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Email sign in */}
          <button
            type="submit"
            disabled={isBusy}
            className="nc-login-submit group"
          >
            <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>

            {isSubmitting ? (
              <i className="fa-solid fa-circle-notch animate-spin" />
            ) : (
              <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" />
            )}
          </button>
        </form>

        {/* Alternative authentication divider */}
        <div className="nc-login-method-divider">
          <span />
          <p>OR CONTINUE WITH</p>
          <span />
        </div>

        {/* Google sign in */}
        <button
          type="button"
          onClick={onGoogleLogin}
          disabled={isBusy || !onGoogleLogin}
          className="nc-google-login group"
        >
          <span className="nc-google-icon">
            {isGoogleSubmitting ? (
              <i className="fa-solid fa-circle-notch animate-spin text-lg" />
            ) : (
              <GoogleIcon />
            )}
          </span>

          <span className="flex flex-1 flex-col items-start">
            <span className="text-sm font-bold">
              {isGoogleSubmitting
                ? "Connecting to Google..."
                : "Continue with Google"}
            </span>

            <span className="mt-0.5 text-[10px] font-normal text-slate-500">
              Secure administrator authentication
            </span>
          </span>

          {!isGoogleSubmitting && (
            <i className="fa-solid fa-arrow-up-right-from-square nc-google-arrow" />
          )}
        </button>

        {/* Security note */}
        <div className="nc-login-security">
          <i className="fa-solid fa-shield-halved" />

          <span>Protected access for authorized administrators.</span>
        </div>

        {/* Bottom brand detail */}
        <p className="mt-8 text-center text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          NexCart Admin · Secure workspace
        </p>
      </div>
    </section>
  );
}

export default LoginForm;
  
