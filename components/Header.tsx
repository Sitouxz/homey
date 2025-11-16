"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-primary">
              homey
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/listings"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Listings
            </Link>
            <Link
              href="/properties"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Properties
            </Link>
            <Link
              href="/pages"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Pages
            </Link>
          </div>

          {/* Right side - Auth & CTA */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link
              href="/login"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="text-textPrimary hover:text-primary transition-colors font-medium"
            >
              Register
            </Link>
            <Link
              href="/host"
              className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-dark transition-colors"
            >
              Become a Host
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-textPrimary hover:text-primary focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border">
            <Link
              href="/"
              className="block text-textPrimary hover:text-primary transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/listings"
              className="block text-textPrimary hover:text-primary transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Listings
            </Link>
            <Link
              href="/properties"
              className="block text-textPrimary hover:text-primary transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Properties
            </Link>
            <Link
              href="/pages"
              className="block text-textPrimary hover:text-primary transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pages
            </Link>
            <div className="pt-4 border-t border-border space-y-3">
              <Link
                href="/login"
                className="block text-textPrimary hover:text-primary transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="block text-textPrimary hover:text-primary transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Register
              </Link>
              <Link
                href="/host"
                className="block bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-dark transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Become a Host
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

