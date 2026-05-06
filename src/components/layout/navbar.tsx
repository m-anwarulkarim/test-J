"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, Menu, X, ChevronDown, MessageSquareText } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { useAuth } from "@/hooks/useAuth";
import { NotificationBell } from "@/components/notifications/notification-bell"; // ✅ add

const categories = [
  { name: "All", slug: "services" },

  { name: "Wordpress", slug: "wordpress" },
  { name: "Development", slug: "development" },
  { name: "Creative & Design", slug: "creative-design" },
  { name: "Digital Marketing", slug: "digital-marketing" },
  { name: "SEO", slug: "seo" },
  // { name: "Marketing", slug: "marketing" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, loading } = useAuth();

  const userName = user?.name || "User";
  const userImage = user?.image || "";
  const userInitial = userName.charAt(0).toUpperCase();
  const profileHref =
    user?.role === "ADMIN"
      ? "/admin"
      : user?.role === "EMPLOYEE"
        ? "/employee"
        : "/client";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-blue-100/80 bg-background/90 text-foreground backdrop-blur-2xl supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* LEFT */}
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <Link href="/" className="shrink-0 rounded-full">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.jpg"
                alt="Jovio Logo"
                width={120}
                height={32}
                className="h-10 w-auto object-contain"
                priority
              />
            </div>
          </Link>

          <div className="hidden lg:block">
            <div className="group flex h-11 w-[460px] items-center overflow-hidden rounded-2xl border border-blue-100 bg-background shadow-sm transition-all duration-300 hover:shadow-md focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100/60">
              <Input
                type="text"
                placeholder="Search for any service..."
                className="h-full w-full bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button className="flex h-full w-12 items-center justify-center border-l border-blue-100 text-blue-600 transition hover:bg-blue-50 hover:text-blue-700">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Message */}
          <Link
            href="/client/messages"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-background text-blue-600 shadow-sm transition hover:bg-blue-50 hover:shadow-md"
          >
            <MessageSquareText className="h-4 w-4" />
          </Link>

          {/* 🔥 Notification Bell (style preserved) */}
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-background text-blue-600 shadow-sm transition hover:bg-blue-50 hover:shadow-md">
            <NotificationBell />
          </div>

          {/* Profile */}
          {!loading && (
            <Link
              href={profileHref}
              className="flex items-center gap-2 rounded-full border border-blue-100 bg-background px-2 py-1.5 shadow-sm transition hover:bg-blue-50 hover:shadow-md"
            >
              {userImage ? (
                <Image
                  src={userImage}
                  alt={userName}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-sm font-semibold text-white">
                  {userInitial}
                </div>
              )}

              <span className="max-w-[90px] truncate text-sm font-medium text-foreground">
                {userName}
              </span>

              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-background text-blue-600 shadow-sm transition hover:bg-blue-50 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Categories */}
      <div className="hidden border-t border-blue-100/80 md:block">
        <div className="mx-auto flex h-12 max-w-[1400px] items-center gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 [scrollbar-width:none]">
          {categories.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="relative whitespace-nowrap py-2 text-sm font-medium text-blue-700/80 transition hover:text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
