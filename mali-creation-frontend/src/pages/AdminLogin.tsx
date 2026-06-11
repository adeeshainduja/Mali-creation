import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAdmin } from "../api/authApi";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginAdmin({ email, password });
      localStorage.setItem("mali_token", data.token);
      navigate("/admin/dashboard");
    } catch {
      setError("Login failed. Please check email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-yellow-50 via-white to-orange-50 py-16">
      <div className="container-custom grid min-h-[calc(100vh-160px)] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-bold text-secondary">Admin access</p>
          <h1 className="mt-2 text-4xl font-extrabold text-textMain md:text-5xl">
            Manage Mali Creation content
          </h1>
          <p className="mt-5 max-w-xl leading-8 text-textMuted">
            Login to upload gallery boards, organize categories, and keep the
            public website fresh with new custom LED work.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-xl border border-yellow-200 bg-white px-6 py-3 font-bold text-primary shadow-soft"
          >
            Back to website
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md rounded-3xl border border-yellow-100 bg-white p-8 shadow-soft">
          <h2 className="text-3xl font-extrabold text-textMain">
            Admin Login
          </h2>
          <p className="mt-2 text-textMuted">
            Enter your admin details to continue.
          </p>

          {error && (
            <div className="mt-6 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-secondary">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-textMain">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@email.com"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-textMain">
                Password
              </label>
              <input
                type="password"
                className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="********"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-primaryContainer py-4 font-bold text-primary transition hover:shadow-glow disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
