import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useSelector } from "react-redux";
import Loader from "../../shared/components/Loader";



const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const user = useSelector((state)=> state.auth.user)
  const error = useSelector((state) => state.auth.error);
  const loading = useSelector((state) => state.auth.loading);

  const navigate = useNavigate();
  const { handleLogin } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();

    const result = await handleLogin({ identifier, password });

    if (result) {
      navigate("/");
    }
  }

   if(!loading && user){
        return <Navigate to="/" replace />
    }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f5] px-4 py-12 text-neutral-900">
      <section className="w-full max-w-md">
        <Link to="/" aria-label="Cognara home" className="mb-8 flex justify-center">
          <img
            src="https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(1).png"
            alt="Cognara"
            className="h-16 w-auto object-contain"
          />
        </Link>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-10">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Sign in to continue to your account.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div>
              <label htmlFor="identifier" className="mb-2 block text-sm font-medium">
                Email or username
              </label>
              <input
                id="identifier"
                type="text"
                placeholder="Enter email or username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 focus:outline-none focus:ring-4 focus:ring-neutral-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Sign in
            </button>

            <p className="text-center text-sm text-neutral-500">
              Don’t have an account?{" "}
              <Link to="/register" className="cursor-pointer font-medium text-violet-700 hover:text-violet-800">
                Register here
              </Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Login;