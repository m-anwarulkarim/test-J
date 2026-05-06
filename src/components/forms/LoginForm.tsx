"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  BadgeCheck,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

export default function LoginOrSignupForm() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: connect backend
    alert(isLogin ? "Login success" : "Account created");

    // পরে redirect করবে dashboard এ
    // router.push("/client");
  };

  return (
    <section className="relative overflow-hidden border-b bg-muted/30">
      {/* BG */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.08),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.06),transparent_30%)]" />

      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <BadgeCheck className="h-4 w-4 text-primary" />
              Client Portal
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              আপনার সব প্রজেক্ট
              <span className="text-primary"> এক জায়গায় দেখুন</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Login করার পর আপনি আপনার project status, admin update, message এবং
              feedback সব কিছু এক dashboard থেকে দেখতে পারবেন।
            </p>

            <div className="mt-8 space-y-3">
              {[
                "সব project এক dashboard এ",
                "Admin এর update ও message দেখুন",
                "Screenshot / file দিয়ে feedback দিন",
                "Secure account-based system",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT - LOGIN CARD */}
          <div className="rounded-[32px] border bg-background p-6 shadow-xl sm:p-8">
            <div className="rounded-[28px] border bg-card p-6 shadow-sm sm:p-8">
              <div className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                <LockKeyhole className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight">
                {isLogin ? "Client Login" : "Create Account"}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {isLogin
                  ? "আপনার account এ login করে project access করুন"
                  : "নতুন account তৈরি করে project manage করুন"}
              </p>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      placeholder="আপনার নাম"
                      className="h-12 rounded-2xl"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Input
                      type="email"
                      placeholder="you@email.com"
                      className="h-12 rounded-2xl pl-10"
                      required
                    />
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <div className="relative">
                      <Input
                        placeholder="01XXXXXXXXX"
                        className="h-12 rounded-2xl pl-10"
                        required
                      />
                      <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="h-12 rounded-2xl"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-2xl">
                  {isLogin ? "Login করুন" : "Account তৈরি করুন"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              {/* TOGGLE */}
              <div className="mt-6 text-center text-sm text-muted-foreground">
                {isLogin ? "Account নেই?" : "Already account আছে?"}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-2 font-semibold text-primary"
                >
                  {isLogin ? "Create account" : "Login করুন"}
                </button>
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                Login করার পর আপনি আপনার dashboard থেকে সব project track করতে
                পারবেন।
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
