"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-gradient-to-b from-white to-blue-50/40 text-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-5">
          {/* Logo + Description */}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-xl font-bold text-blue-600">Jovio</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A modern platform to connect clients with skilled professionals.
              Build, hire, and grow your projects with confidence.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services/creative-design">Creative & Design</Link>
              </li>
              <li>
                <Link href="/services/marketing">Marketing</Link>
              </li>
              <li>
                <Link href="/services/development">Development</Link>
              </li>
              <li>
                <Link href="/services/data-ai">Data & AI</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Support</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/help">Help Center</Link>
              </li>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Stay Updated
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Get latest updates and offers.
            </p>

            <div className="mt-4 flex overflow-hidden rounded-full border border-blue-200 bg-white shadow-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-4 py-2 text-sm outline-none"
              />
              <button className="bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-6 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Jovio. All rights reserved.
          </p>

          {/* Social */}
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="rounded-full border border-blue-100 bg-white p-2 text-muted-foreground shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
            >
              <FaFacebookF size={14} />
            </Link>

            <Link
              href="#"
              className="rounded-full border border-blue-100 bg-white p-2 text-muted-foreground shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
            >
              <FaTwitter size={14} />
            </Link>

            <Link
              href="#"
              className="rounded-full border border-blue-100 bg-white p-2 text-muted-foreground shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
            >
              <FaLinkedinIn size={14} />
            </Link>

            <Link
              href="#"
              className="rounded-full border border-blue-100 bg-white p-2 text-muted-foreground shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
            >
              <FaInstagram size={14} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
