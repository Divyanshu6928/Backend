import React from "react";
import { Link, useLocation } from "react-router";

const CheckEmail = () => {
  const { state } = useLocation();
  const email = state?.email;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7f5] px-4 py-12 text-neutral-900">
      <section className="w-full max-w-md text-center">
        <Link to="/" aria-label="Cognara home" className="mb-8 flex justify-center">
          <img
            src="https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(1).png"
            alt="Cognara"
            className="h-16 w-auto object-contain"
          />
        </Link>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-violet-50 text-2xl text-violet-700">
            ✉
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            Check your email
          </h1>
          <p className="mt-3 text-sm leading-6 text-neutral-500">
            We sent you a verification link
            {email ? (
              <>
                {" "}to <span className="font-medium text-neutral-800">{email}</span>
              </>
            ) : null}
            . Open the email and click the link to verify your account.
          </p>

          <p className="mt-6 text-xs text-neutral-400">
            Didn’t receive it? Check your spam folder.
          </p>

          <Link
            to="/login"
            className="mt-8 inline-flex w-full justify-center rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            Back to sign in
          </Link>
        </div>
      </section>
    </main>
  );
};

export default CheckEmail;