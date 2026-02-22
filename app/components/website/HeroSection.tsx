"use client";
import React from 'react';
import { motion } from 'framer-motion';
export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen bg-white flex items-center pt-16 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-4rem)] py-16">
          {/* Left: Text Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.7
            }}
            className="max-w-xl">

            <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold text-[#3d1a8e] leading-tight mb-6">
              17+ years of proven, innovative, reliable and effective software
              development services
            </h1>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              We Make Technology Work to Empower You, Help You Achieve
              Efficiency, Transparency, Effectiveness, and Growth
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }}
                className="px-8 py-3.5 text-base font-semibold text-[#3d1a8e] border-2 border-[#3d1a8e] rounded-full hover:bg-[#3d1a8e] hover:text-white transition-all duration-200 text-center">

                Contact us for a Free Demo
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({
                    behavior: 'smooth'
                  });
                }}
                className="px-8 py-3.5 text-base font-semibold text-white bg-[#3d1a8e] rounded-full hover:bg-[#2d1269] transition-all duration-200 text-center shadow-lg shadow-purple-200">

                How Can We Help You?
              </a>
            </div>
          </motion.div>

          {/* Right: Illustrated SVG Graphic */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.15
            }}
            className="relative flex items-center justify-center">

            {/* Background blob */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[480px] h-[480px] rounded-full bg-gray-100/80"></div>
            </div>

            {/* Decorative lines */}
            <div className="absolute top-12 right-8 flex flex-col gap-2 opacity-80">
              <div className="h-1.5 w-16 bg-[#f97316] rounded-full"></div>
              <div className="h-1.5 w-10 bg-[#3d1a8e] rounded-full ml-4"></div>
              <div className="h-1.5 w-8 bg-[#f97316] rounded-full ml-2"></div>
            </div>
            <div className="absolute bottom-16 left-8 flex flex-col gap-2 opacity-80">
              <div className="h-1.5 w-20 bg-[#3d1a8e] rounded-full"></div>
              <div className="h-1.5 w-12 bg-[#f97316] rounded-full ml-3"></div>
            </div>

            {/* Main SVG Illustration - City/Architecture line art */}
            <motion.div
              animate={{
                y: [0, -8, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: 'easeInOut'
              }}
              className="relative z-10">

              <svg
                width="460"
                height="380"
                viewBox="0 0 460 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">

                {/* Ground line */}
                <line
                  x1="40"
                  y1="320"
                  x2="420"
                  y2="320"
                  stroke="#3d1a8e"
                  strokeWidth="2" />

                <line
                  x1="20"
                  y1="320"
                  x2="440"
                  y2="320"
                  stroke="#f97316"
                  strokeWidth="1.5"
                  strokeDasharray="4 4" />


                {/* Left building - tall tower/minaret */}
                <rect
                  x="80"
                  y="160"
                  width="60"
                  height="160"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                {/* Tower windows */}
                <rect
                  x="92"
                  y="175"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="112"
                  y="175"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="92"
                  y="205"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="112"
                  y="205"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="92"
                  y="235"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="112"
                  y="235"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="92"
                  y="265"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="112"
                  y="265"
                  width="12"
                  height="16"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                {/* Tower top */}
                <polygon
                  points="110,100 80,160 140,160"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                <line
                  x1="110"
                  y1="60"
                  x2="110"
                  y2="100"
                  stroke="#3d1a8e"
                  strokeWidth="2" />

                <circle cx="110" cy="58" r="4" fill="#f97316" />

                {/* Center building - grand structure */}
                <rect
                  x="160"
                  y="180"
                  width="140"
                  height="140"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                {/* Center dome */}
                <path
                  d="M200 180 Q230 140 260 180"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                <ellipse
                  cx="230"
                  cy="180"
                  rx="30"
                  ry="8"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1" />

                {/* Center windows */}
                <rect
                  x="175"
                  y="200"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="205"
                  y="200"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="265"
                  y="200"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="175"
                  y="240"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="205"
                  y="240"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="265"
                  y="240"
                  width="18"
                  height="22"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                {/* Center door */}
                <rect
                  x="218"
                  y="278"
                  width="24"
                  height="42"
                  rx="12"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                {/* Side columns */}
                <line
                  x1="168"
                  y1="180"
                  x2="168"
                  y2="320"
                  stroke="#3d1a8e"
                  strokeWidth="1" />

                <line
                  x1="292"
                  y1="180"
                  x2="292"
                  y2="320"
                  stroke="#3d1a8e"
                  strokeWidth="1" />

                {/* Pillars */}
                <line
                  x1="185"
                  y1="180"
                  x2="185"
                  y2="320"
                  stroke="#3d1a8e"
                  strokeWidth="0.75" />

                <line
                  x1="275"
                  y1="180"
                  x2="275"
                  y2="320"
                  stroke="#3d1a8e"
                  strokeWidth="0.75" />


                {/* Right arch structure */}
                <path
                  d="M320 320 L320 230 Q350 200 380 230 L380 320"
                  fill="none"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                <rect
                  x="328"
                  y="260"
                  width="16"
                  height="20"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                <rect
                  x="356"
                  y="260"
                  width="16"
                  height="20"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1" />

                {/* Flag on right */}
                <line
                  x1="350"
                  y1="200"
                  x2="350"
                  y2="170"
                  stroke="#3d1a8e"
                  strokeWidth="1.5" />

                <polygon points="350,170 370,178 350,186" fill="#f97316" />

                {/* Clouds */}
                <ellipse
                  cx="340"
                  cy="100"
                  rx="30"
                  ry="16"
                  fill="none"
                  stroke="#c4b5d4"
                  strokeWidth="1" />

                <ellipse
                  cx="360"
                  cy="95"
                  rx="22"
                  ry="14"
                  fill="none"
                  stroke="#c4b5d4"
                  strokeWidth="1" />

                <ellipse
                  cx="320"
                  cy="105"
                  rx="18"
                  ry="12"
                  fill="none"
                  stroke="#c4b5d4"
                  strokeWidth="1" />


                <ellipse
                  cx="80"
                  cy="130"
                  rx="22"
                  ry="12"
                  fill="none"
                  stroke="#c4b5d4"
                  strokeWidth="1" />

                <ellipse
                  cx="98"
                  cy="125"
                  rx="16"
                  ry="10"
                  fill="none"
                  stroke="#c4b5d4"
                  strokeWidth="1" />


                {/* Decorative diagonal lines */}
                <line
                  x1="30"
                  y1="300"
                  x2="70"
                  y2="260"
                  stroke="#f97316"
                  strokeWidth="1.5"
                  strokeLinecap="round" />

                <line
                  x1="390"
                  y1="300"
                  x2="430"
                  y2="260"
                  stroke="#3d1a8e"
                  strokeWidth="1.5"
                  strokeLinecap="round" />

                <line
                  x1="400"
                  y1="310"
                  x2="440"
                  y2="270"
                  stroke="#f97316"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.5" />

              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>);

}