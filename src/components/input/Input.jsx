import React, { useState, useId } from "react";
import "./Input.css";
import Button from "../button/Button.jsx";

/**
 * Input — reusable, accessible login/form component
 *
 * Props:
 *   emailLabel        — label text for email field (default: "Email")
 *   passwordLabel     — label text for password field (default: "Password")
 *   emailPlaceholder  — placeholder for email input
 *   passwordPlaceholder — placeholder for password input
 *   submitLabel       — button label (default: "Sign in")
 *   onSubmit          — callback(email, password) on successful submit
 *   heading           — optional form heading text
 */
export default function Input({
  emailLabel = "Email",
  passwordLabel = "Password",
  emailPlaceholder = "you@example.com",
  passwordPlaceholder = "••••••••",
  submitLabel = "Sign in",
  onSubmit,
  heading = "Welcome back",
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Stable, unique IDs for label/input association (accessibility)
  const uid = useId();
  const emailId = `${uid}-email`;
  const passwordId = `${uid}-password`;
  const emailErrorId = `${uid}-email-error`;
  const passwordErrorId = `${uid}-password-error`;

  const validate = () => {
    const next = { email: "", password: "" };
    if (!email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!password) {
      next.password = "Password is required.";
    } else if (password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (next.email || next.password) return;

    setIsLoading(true);
    try {
      await onSubmit?.(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="input-form__card" role="main">
      {heading && <h2 className="input-form__heading">{heading}</h2>}

      <form
        className="input-form"
        onSubmit={handleSubmit}
        noValidate
        aria-label={heading || "Login form"}
      >
        {/* Email */}
        <div className="input-form__field">
          <label className="input-form__label" htmlFor={emailId}>
            {emailLabel}
          </label>
          <input
            id={emailId}
            className={`input-form__input ${errors.email ? "input-form__input--error" : ""}`}
            type="email"
            placeholder={emailPlaceholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
            }}
            aria-describedby={errors.email ? emailErrorId : undefined}
            aria-invalid={!!errors.email}
            autoComplete="email"
            required
          />
          {errors.email && (
            <span
              id={emailErrorId}
              className="input-form__error"
              role="alert"
              aria-live="polite"
            >
              {errors.email}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="input-form__field">
          <label className="input-form__label" htmlFor={passwordId}>
            {passwordLabel}
          </label>
          <div className="input-form__password-wrapper">
            <input
              id={passwordId}
              className={`input-form__input input-form__input--password ${errors.password ? "input-form__input--error" : ""}`}
              type={showPassword ? "text" : "password"}
              placeholder={passwordPlaceholder}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
              }}
              aria-describedby={errors.password ? passwordErrorId : undefined}
              aria-invalid={!!errors.password}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="input-form__toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <span
              id={passwordErrorId}
              className="input-form__error"
              role="alert"
              aria-live="polite"
            >
              {errors.password}
            </span>
          )}
        </div>

        <Button
          type="submit"
          variant={isLoading ? "loading" : "primary"}
          className="input-form__submit"
        >
          {submitLabel}
        </Button>
      </form>
    </div>
  );
}