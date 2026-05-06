"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-team.jpg"
        alt="Team background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Submit Your Tasks,
              <span className="block text-blue-400">
                We&apos;ll Handle the Rest Professionally
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/80">
              Clients can easily submit projects, admins manage everything, and
              our team ensures smooth execution from start to finish.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-blue-600 px-6 text-white font-medium hover:bg-blue-700 transition"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href="/client"
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-white px-6 text-white font-medium hover:bg-white hover:text-black transition"
              >
                Track Project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}