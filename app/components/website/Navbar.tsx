"use client";
import React, { useEffect, useState, useRef } from 'react';
import { Menu, X, ChevronDown, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
interface NavbarProps {
  onNavigateToAdmin: () => void;
}
interface DropdownItem {
  label: string;
  href: string;
}
interface NavItem {
  name: string;
  href?: string;
  dropdown?: DropdownItem[];
}
const navItems: NavItem[] = [
{
  name: 'About',
  dropdown: [
  {
    label: 'Our Story',
    href: '#about'
  },
  {
    label: 'Team',
    href: '#about'
  },
  {
    label: 'Mission & Vision',
    href: '#about'
  }]

},
{
  name: 'Solutions',
  dropdown: [
  {
    label: 'Enterprise Software',
    href: '#services'
  },
  {
    label: 'Cloud Solutions',
    href: '#services'
  },
  {
    label: 'Digital Transformation',
    href: '#services'
  }]

},
{
  name: 'Services',
  dropdown: [
  {
    label: 'Custom Development',
    href: '#services'
  },
  {
    label: 'IT Consulting',
    href: '#services'
  },
  {
    label: 'Managed Services',
    href: '#services'
  }]

},
{
  name: 'Media Center',
  dropdown: [
  {
    label: 'Blog',
    href: '#'
  },
  {
    label: 'Case Studies',
    href: '#'
  },
  {
    label: 'News',
    href: '#'
  }]

},
{
  name: 'Careers',
  href: '#'
}];

function DropdownMenu({ items }: {items: DropdownItem[];}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 8
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        y: 8
      }}
      transition={{
        duration: 0.15
      }}
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">

      {items.map((item) =>
      <a
        key={item.label}
        href={item.href}
        onClick={(e) => {
          e.preventDefault();
          const el = document.querySelector(item.href) as HTMLElement;
          if (el) {
            el.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }}
        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#3d1a8e] transition-colors">

          {item.label}
        </a>
      )}
    </motion.div>);

}
export function Navbar({ onNavigateToAdmin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(name);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 150);
  };
  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white',
        isScrolled ? 'shadow-md' : 'border-b border-gray-100'
      )}>

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#home')?.scrollIntoView({
              behavior: 'smooth'
            });
          }}
          className="flex items-center gap-1.5 flex-shrink-0">

          {/* Infinity/swirl logo mark */}
          <svg
            width="36"
            height="28"
            viewBox="0 0 36 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">

            <path
              d="M18 14C18 14 12 4 6 4C2.686 4 0 6.686 0 10C0 13.314 2.686 16 6 16C9 16 11.5 14.5 13 13L18 14Z"
              fill="#f97316" />

            <path
              d="M18 14C18 14 24 24 30 24C33.314 24 36 21.314 36 18C36 14.686 33.314 12 30 12C27 12 24.5 13.5 23 15L18 14Z"
              fill="#f97316" />

            <path
              d="M18 14C18 14 24 4 30 4C33.314 4 36 6.686 36 10C36 13.314 33.314 16 30 16C27 16 24.5 14.5 23 13L18 14Z"
              fill="#e8621a"
              opacity="0.7" />

            <path
              d="M18 14C18 14 12 24 6 24C2.686 24 0 21.314 0 18C0 14.686 2.686 12 6 12C9 12 11.5 13.5 13 15L18 14Z"
              fill="#e8621a"
              opacity="0.7" />

          </svg>
          <span className="text-xl font-bold">
            <span className="text-[#f97316]">net</span>
            <span className="text-[#3d1a8e]">links</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
          <div
            key={item.name}
            className="relative"
            onMouseEnter={() => item.dropdown && handleMouseEnter(item.name)}
            onMouseLeave={handleMouseLeave}>

              <a
              href={item.href || '#'}
              onClick={(e) => {
                if (item.href && item.href !== '#') {
                  e.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }
              }}
              className={cn(
                'flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#3d1a8e] rounded-lg transition-colors',
                openDropdown === item.name && 'text-[#3d1a8e]'
              )}>

                {item.name}
                {item.dropdown &&
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform',
                  openDropdown === item.name && 'rotate-180'
                )} />

              }
              </a>
              <AnimatePresence>
                {item.dropdown && openDropdown === item.name &&
              <DropdownMenu items={item.dropdown} />
              }
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onNavigateToAdmin}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#3d1a8e] transition-colors px-2 py-1">

            <Lock className="h-3.5 w-3.5" />
            Admin
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({
                behavior: 'smooth'
              });
            }}
            className="px-5 py-2 text-sm font-semibold text-[#3d1a8e] border-2 border-[#3d1a8e] rounded-full hover:bg-[#3d1a8e] hover:text-white transition-all duration-200">

            Contact Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

          {isMobileMenuOpen ?
          <X className="h-5 w-5" /> :

          <Menu className="h-5 w-5" />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="lg:hidden bg-white border-t border-gray-100 overflow-hidden">

            <div className="flex flex-col p-6 space-y-1">
              {navItems.map((item) =>
            <a
              key={item.name}
              href={item.href || '#'}
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                if (item.href)
                document.querySelector(item.href)?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
              className="py-3 px-2 text-gray-700 font-medium border-b border-gray-50 hover:text-[#3d1a8e]">

                  {item.name}
                </a>
            )}
              <div className="pt-4 flex flex-col gap-3">
                <button
                onClick={onNavigateToAdmin}
                className="text-left text-sm text-gray-500 hover:text-[#3d1a8e] flex items-center gap-2">

                  <Lock className="h-4 w-4" /> Admin Panel
                </button>
                <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  document.querySelector('#contact')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }}
                className="text-center py-2.5 text-sm font-semibold text-[#3d1a8e] border-2 border-[#3d1a8e] rounded-full hover:bg-[#3d1a8e] hover:text-white transition-all">

                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}