import React from "react";

const Loader = () => {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f7f7f5]"
      role="status"
      aria-label="Loading"
    >
      <img
        src="https://ik.imagekit.io/ozdackfq4/Cognara%20Purple%20Ribbon%20Logo%20(1).png"
        alt="Cognara"
        className="h-12 w-auto object-contain"
      />

      <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />

      <span className="text-sm text-neutral-500">Loading…</span>
    </div>
  );
};

export default Loader;