import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

import { loginUser } from "../api/auth";
import { setAuthToken } from "../api/axios";

import LoginBrandPanel from "../components/auth/LoginBrandPanel";
import LoginForm from "../components/auth/LoginForm";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: localStorage.getItem("nexcart-remembered-email") || "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(
    Boolean(localStorage.getItem("nexcart-remembered-email")),
  );

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  // Handle real API authentication.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Authenticate against the backend.
      const response = await loginUser({
        email,
        password,
      });

      const token = response?.token;
      const user = response?.user;

      if (!token || !user) {
        throw new Error("The server returned an incomplete login response.");
      }

      // Only administrators can access the dashboard.
      if (user.role?.toLowerCase() !== "admin") {
        throw new Error(
          "Access denied. This account does not have administrator permissions.",
        );
      }

      // Store the real JWT.
      setAuthToken(token);

      // Remember email only when requested.
      if (rememberMe) {
        localStorage.setItem("nexcart-remembered-email", email);
      } else {
        localStorage.removeItem("nexcart-remembered-email");
      }

      // Store authenticated user for the current session.
      const loggedInUser = {
        id: user._id ?? user.id,
        username: user.username ?? user.name ?? "",
        email: user.email ?? email,
        role: user.role,
      };

      sessionStorage.setItem("nexcart-auth-user", JSON.stringify(loggedInUser));

      // Compatibility with components using adminName.
      sessionStorage.setItem(
        "adminName",
        loggedInUser.username || loggedInUser.email,
      );

      toast.success(`Welcome back, ${loggedInUser.username || "Admin"}!`);

      // Redirect to the originally requested page or dashboard.
      const redirectTo = location.state?.from?.pathname || "/dashboard";

      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error("Login failed:", err);

      // Clear authentication state after a failed login.
      setAuthToken(null);
      sessionStorage.removeItem("nexcart-auth-user");
      sessionStorage.removeItem("adminName");

      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Unable to sign in. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="nc-login-page relative flex min-h-screen items-center justify-center overflow-hidden p-3 sm:p-5 lg:p-8">
      {/* Ambient background lighting */}
      <div className="nc-login-glow nc-login-glow-one" />
      <div className="nc-login-glow nc-login-glow-two" />
      <div className="nc-login-grid" />

      {/* Main authentication card */}
      <section className="nc-login-card relative z-10 grid w-full max-w-[1320px] grid-cols-1 overflow-hidden rounded-[28px] lg:grid-cols-[0.95fr_1px_1.05fr]">
        <LoginBrandPanel />

        {/* Vertical separator */}
        <div className="nc-login-panel-divider hidden lg:block" />

        <LoginForm
          formData={formData}
          rememberMe={rememberMe}
          showPassword={showPassword}
          error={error}
          isSubmitting={isSubmitting}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onRememberChange={setRememberMe}
          onTogglePassword={() => setShowPassword((previous) => !previous)}
        />
      </section>

      {/* Copyright */}
      <div className="nc-login-copyright">NEXCART ADMINISTRATION PLATFORM</div>
    </main>
  );
}

export default Login;
