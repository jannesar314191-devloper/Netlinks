"use client";
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-[#1a0a4e] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <svg width="32" height="26" viewBox="0 0 40 32" fill="none">
                <path
                  d="M20 16C20 16 13 5 6 5C2.686 5 0 7.686 0 11C0 14.314 2.686 17 6 17C9 17 12 15 14 13.5L20 16Z"
                  fill="#f97316" />

                <path
                  d="M20 16C20 16 27 27 34 27C37.314 27 40 24.314 40 21C40 17.686 37.314 15 34 15C31 15 28 17 26 18.5L20 16Z"
                  fill="#f97316" />

                <path
                  d="M20 16C20 16 27 5 34 5C37.314 5 40 7.686 40 11C40 14.314 37.314 17 34 17C31 17 28 15 26 13.5L20 16Z"
                  fill="white"
                  opacity="0.4" />

                <path
                  d="M20 16C20 16 13 27 6 27C2.686 27 0 24.314 0 21C0 17.686 2.686 15 6 15C9 15 12 17 14 18.5L20 16Z"
                  fill="white"
                  opacity="0.4" />

              </svg>
              <span className="text-xl font-bold">
                <span className="text-[#f97316]">net</span>
                <span className="text-white">links</span>
              </span>
            </div>
            <p className="text-purple-200 text-sm leading-relaxed mb-6">
              Innovative software development and IT solutions that empower
              businesses to thrive in the digital age.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map(
                (Icon, i) =>
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 bg-white/10 rounded-lg flex items-center justify-center text-purple-200 hover:bg-[#f97316] hover:text-white transition-all">

                    <Icon className="h-4 w-4" />
                  </a>

              )}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3 text-purple-200 text-sm">
              {[
              'Custom Software Development',
              'Cloud Solutions',
              'Cybersecurity',
              'Mobile Development',
              'IT Consulting',
              'Data Analytics'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="hover:text-[#f97316] transition-colors">

                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3 text-purple-200 text-sm">
              {[
              'About Us',
              'Our Team',
              'Careers',
              'Blog',
              'Case Studies',
              'Contact'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="hover:text-[#f97316] transition-colors">

                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3 text-purple-200 text-sm">
              <p>
                123 Tech Boulevard, Suite 500
                <br />
                San Francisco, CA 94107
              </p>
              <p>+1 (555) 123-4567</p>
              <p>hello@netlinks.example.com</p>
            </div>
            <div className="mt-6">
              <p className="text-xs text-purple-300 mb-2 font-medium">
                Subscribe to our newsletter
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-purple-300 flex-1 focus:outline-none focus:ring-1 focus:ring-[#f97316]" />

                <button className="bg-[#f97316] hover:bg-[#e8621a] text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-purple-300">
          <p>
            &copy; {new Date().getFullYear()} NetLinks. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(
              (item) =>
              <a
                key={item}
                href="#"
                className="hover:text-white transition-colors">

                  {item}
                </a>

            )}
          </div>
        </div>
      </div>
    </footer>);

}