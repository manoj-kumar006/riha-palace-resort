import { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "../../config/supabaseClient";
import { PRIMARY_ADMIN_EMAIL } from "../../config/adminConfig";
import "./Admin.css";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      if (!supabaseConfigured) {
        if (active) {
          setError("Supabase environment variables are not configured.");
          setLoading(false);
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      const session = data.session;

      if (!session) {
        window.history.replaceState({}, "", "/admin/login");
        window.location.reload();
        return;
      }

      const response = await fetch("/api/admin/session", {
        headers: { Authorization: `Bearer ${session.access_token}` },
        cache: "no-store",
      });
      const result = await response.json().catch(() => ({ authorized: false }));

      if (!active) return;
      if (!response.ok || !result.authorized) {
        await supabase.auth.signOut();
        setError("Unauthorized admin account.");
        setLoading(false);
        window.history.replaceState({}, "", "/admin/login");
        window.location.reload();
        return;
      }

      setEmail(result.email);
      setLoading(false);
    };

    verifyAdmin();

    const { data: listener } = supabase?.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        window.history.replaceState({}, "", "/admin/login");
        window.location.reload();
      }
    }) || {};

    return () => {
      active = false;
      listener?.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    window.history.replaceState({}, "", "/admin/login");
    window.location.reload();
  };

  if (loading) return <main className="admin-page"><p className="admin-loading">Verifying admin session...</p></main>;

  if (error) return <main className="admin-page"><p className="admin-auth-error">{error}</p></main>;

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <p className="admin-brand">RIHA PALACE</p>
        <nav>
          <span className="active">Overview</span>
        </nav>
        <button type="button" onClick={handleLogout}>Logout</button>
      </aside>
      <section className="admin-dashboard">
        <header>
          <div>
            <p>Primary Admin</p>
            <h1>Dashboard</h1>
          </div>
          <span>{email || PRIMARY_ADMIN_EMAIL}</span>
        </header>
        <div className="admin-content-card">
          <h2>Administration</h2>
          <p>Authorized account: <strong>{email || PRIMARY_ADMIN_EMAIL}</strong></p>
        </div>
      </section>
    </main>
  );
}
