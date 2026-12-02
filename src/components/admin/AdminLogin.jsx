import { useState } from "react";
import { supabase, supabaseConfigured } from "../../config/supabaseClient";
import { PRIMARY_ADMIN_EMAIL } from "../../config/adminConfig";
import "./Admin.css";

export default function AdminLogin() {
  const [email, setEmail] = useState(PRIMARY_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!supabaseConfigured) {
      setError("Supabase environment variables are not configured.");
      return;
    }

    if (email.trim().toLowerCase() !== PRIMARY_ADMIN_EMAIL) {
      setError("This email is not authorized for admin access.");
      return;
    }

    setLoading(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    if (data.user?.email?.toLowerCase() !== PRIMARY_ADMIN_EMAIL) {
      await supabase.auth.signOut();
      setError("This account is not authorized for admin access.");
      return;
    }

    window.history.replaceState({}, "", "/admin");
    window.location.reload();
  };

  return (
    <main className="admin-auth-page">
      <form className="admin-auth-card" onSubmit={handleSubmit}>
        <p className="admin-auth-eyebrow">RIHA PALACE</p>
        <h1>Admin Login</h1>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p className="admin-auth-error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
