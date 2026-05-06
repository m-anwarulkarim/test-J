import { Button } from "@/components/ui/button";
import React from "react";

export default function SidebarWidget() {
  return (
    <div
      className="
        mx-auto mb-10 w-full max-w-[260px]
        rounded-2xl border border-gray-200
        bg-gradient-to-br from-white to-gray-50
        px-5 py-6 text-center
        shadow-sm
        dark:border-white/10 dark:bg-white/[0.03]
      "
    >
      {/* Title */}
      <h3 className="text-base font-semibold text-gray-800 dark:text-white">
        Power of Jovio 🚀
      </h3>

      {/* Description */}
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        Build smarter, faster, and scalable web solutions for your business.
      </p>

      {/* Button */}
      <Button
        rel="nofollow"
        className="
          mt-4 w-full
          flex items-center justify-center
          rounded-lg
          bg-brand-500 px-4 py-2.5
          text-sm font-medium text-white
          transition-all duration-200
          hover:bg-brand-600 hover:shadow-md
          active:scale-[0.98]
        "
      >
        Explore Now
      </Button>
    </div>
  );
}