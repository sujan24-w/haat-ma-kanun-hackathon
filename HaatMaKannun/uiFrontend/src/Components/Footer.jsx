import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-slate-900 text-white">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="sm:col-span-2 lg:col-span-1 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div className="h-12 w-12 bg-amber-500 rounded-lg flex items-center justify-center text-slate-900 font-bold text-xl">
                  HA
                </div>
                <span className="text-2xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors duration-200 font-serif">
                  Hamro Adhikar
                </span>
              </Link>
              <p className="text-slate-300 leading-relaxed max-w-sm">
                Your trusted legal companion. We provide clear answers and connect you to expert advice for all your legal
                needs.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-amber-400 tracking-wide">Quick Links</h3>
              <nav className="space-y-3">
                <Link
                  to="/"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Home
                </Link>
                <Link
                  to="/lawyers"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Get Expert Advice
                </Link>
                <Link
                  to="/resources"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Resources
                </Link>
                <Link
                  to="/community"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Community
                </Link>
                <Link
                  to="/faqs"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  FAQs
                </Link>
                <Link
                  to="/aboutus"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  About Us
                </Link>
              </nav>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-amber-400 tracking-wide">Contact Us</h3>
              <div className="space-y-3 text-slate-300">
                <div className="flex items-start gap-2">
                  <svg
                    className="h-5 w-5 text-amber-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>Butwal, Nepal</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-amber-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a href="mailto:contact@hamroadhikar.com" className="hover:text-white transition-colors">
                    contact@hamroadhikar.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-amber-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a href="tel:+977-980-000-0000" className="hover:text-white transition-colors">
                    +977-980-000-0000
                  </a>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="flex gap-4 pt-2">
                <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors duration-200 group">
                  <span className="sr-only">Instagram</span>
                  <svg
                    className="h-6 w-6 group-hover:scale-110 transition-transform duration-200"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.226 0 3.635.012 4.903.07a8.653 8.653 0 012.783.513 5.435 5.435 0 013.141 3.14 8.653 8.653 0 01.513 2.782c.058 1.268.07 1.677.07 4.903s-.012 3.635-.07 4.903a8.653 8.653 0 01-.513 2.783 5.435 5.435 0 01-3.14 3.14 8.653 8.653 0 01-2.782.513c-1.268.058-1.677.07-4.903.07s-3.635-.012-4.903-.07a8.653 8.653 0 01-2.783-.513 5.435 5.435 0 01-3.14-3.14 8.653 8.653 0 01-.513-2.782c-.058-1.268-.07-1.677-.07-4.903s.012-3.635.07-4.903a8.653 8.653 0 01.513-2.783 5.435 5.435 0 013.14-3.14 8.653 8.653 0 012.782-.513c1.268-.058 1.677-.07 4.903-.07zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 7a2.5 2.5 0 110-5 2.5 2.5 0 010 5zM17.65 6.35a.8.8 0 10.002 1.6.8.8 0 00-.002-1.6z" />
                  </svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors duration-200 group">
                  <span className="sr-only">Twitter</span>
                  <svg
                    className="h-6 w-6 group-hover:scale-110 transition-transform duration-200"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.46 6.03c-.63.28-1.3.47-2.01.56.72-.43 1.27-1.11 1.53-1.91-.68.4-1.42.69-2.22.85-.64-.69-1.55-1.12-2.56-1.12-1.93 0-3.5 1.57-3.5 3.5 0 .27.03.53.08.79-2.91-.15-5.48-1.54-7.2-3.65C4.24 7.56 4 8.07 4 8.65c0 1.22.62 2.3 1.56 2.92C5.36 11.53 4.79 11.36 4.26 11.07c0 0 0 .02 0 .03 0 1.7 1.21 3.12 2.8 3.44-.29.08-.6.12-.92.12-.23 0-.46-.02-.68-.07.45 1.39 1.74 2.4 3.27 2.43C8.61 18.23 6.3 19 3.86 19c-.44 0-.87-.03-1.29-.08 2.21 1.42 4.84 2.25 7.66 2.25 9.2 0 14.2-7.6 14.2-14.2 0-.22 0-.44-.02-.66.97-.7 1.8-1.57 2.46-2.57z" />
                  </svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors duration-200 group">
                  <span className="sr-only">LinkedIn</span>
                  <svg
                    className="h-6 w-6 group-hover:scale-110 transition-transform duration-200"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.766s.784-1.766 1.75-1.766 1.75.79 1.75 1.766-.783 1.766-1.75 1.766zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.484v6.751z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Legal and Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-amber-400 tracking-wide">Legal</h3>
              <nav className="space-y-3">
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="block text-slate-300 hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  Disclaimer
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 text-sm">&copy; {currentYear} Hamro Adhikar. All rights reserved.</p>
              <p className="text-slate-500 text-xs">Made with ❤ for justice and legal accessibility</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}