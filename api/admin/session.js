import { createClient } from "@supabase/supabase-js";

function json(response, status, payload) {
  response.status(status);
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(payload));
}

export default async function handler(request, response) {
  if (request.method !== "GET") {
    json(response, 405, { authorized: false, error: "Method not allowed" });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  const adminEmail = (process.env.ADMIN_EMAIL || "mk8928644@gmail.com").trim().toLowerCase();

  if (!supabaseUrl || !supabaseAnonKey) {
    json(response, 503, { authorized: false, error: "Authentication is not configured" });
    return;
  }

  const authorization = request.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token) {
    json(response, 401, { authorized: false, error: "Missing session" });
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    json(response, 401, { authorized: false, error: "Invalid session" });
    return;
  }

  const email = (data.user.email || "").trim().toLowerCase();
  if (!email || email !== adminEmail) {
    json(response, 403, { authorized: false, error: "Unauthorized admin account" });
    return;
  }

  json(response, 200, { authorized: true, email });
}
