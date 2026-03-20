import "./Button.css";

export default function Button({
  variant = "primary",
  disabled = false,
  children,
  onClick,
  type = "button",
  className = "",
  ...rest
}) {
  const isLoading  = variant === "loading";
  const isDisabled = disabled || isLoading;

  if (process.env.NODE_ENV === 'development') {
    if (!children && !rest['aria-label']) {
      console.warn('Button: must have either children or an aria-label prop.');
    }
  }

  return (
    <button
      type={type}
      className={`btn btn--${variant} ${className}`.trim()}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={isLoading}
      {...rest}
    >
      {isLoading ? (
        <span className="btn__loading-text" aria-live="polite">
          Loading…
        </span>
      ) : (
        <span className="btn__label">{children}</span>
      )}
    </button>
  );
}