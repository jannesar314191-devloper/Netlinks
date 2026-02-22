"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';
const values = [
{
  icon: Target,
  title: 'Mission',
  text: 'To empower businesses through innovative technology solutions that drive real, measurable results.'
},
{
  icon: Eye,
  title: 'Vision',
  text: 'To be the most trusted technology partner for businesses across the globe.'
},
{
  icon: Heart,
  title: 'Values',
  text: 'Integrity, innovation, and client-first thinking in everything we do.'
}];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Image/Graphic */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}
            className="relative">

            <div className="relative bg-gradient-to-br from-[#3d1a8e] to-[#5b2fc9] rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              {/* Dot grid pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
                  backgroundSize: '18px 18px'
                }}>
              </div>
              {/* Decorative shapes */}
              <div className="absolute top-8 right-8 h-24 w-24 border-2 border-white/20 rounded-full"></div>
              <div className="absolute bottom-8 left-8 h-16 w-16 border-2 border-[#f97316]/40 rounded-lg rotate-12"></div>
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
                <div className="h-20 w-20 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                  <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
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
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">NetLinks</h3>
                <p className="text-purple-200 text-sm">
                  17+ Years of Excellence
                </p>
                <div className="mt-6 flex gap-4">
                  {['ISO', 'CMMI', 'AWS'].map((cert) =>
                  <div
                    key={cert}
                    className="px-3 py-1.5 bg-white/10 rounded-lg border border-white/20 text-white text-xs font-bold">

                      {cert}
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-xl shadow-xl p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-[#f97316]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Client Satisfaction</p>
                  <p className="text-lg font-extrabold text-[#3d1a8e]">98%</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6
            }}>

            <p className="text-[#f97316] font-semibold uppercase tracking-widest text-sm mb-3">
              About Us
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#3d1a8e] mb-6">
              Empowering Businesses Through Innovative Technology
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              NETLINKS consists of a team of software developers and IT
              professionals aiming to harness the power of innovative technology
              in helping the community thrive on positive change.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Since our founding, we have delivered hundreds of successful
              projects across diverse industries — from healthcare and finance
              to retail and government. Our approach combines deep technical
              expertise with a genuine understanding of business needs.
            </p>

            <div className="space-y-3 mb-8">
              {[
              'Certified Software Engineers & Architects',
              'Agile Development Methodology',
              'Dedicated Project Management',
              'Post-Deployment Support & Maintenance'].
              map((item, i) =>
              <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#f97316] flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              )}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
              className="inline-flex items-center px-7 py-3 bg-[#3d1a8e] text-white font-semibold rounded-full hover:bg-[#2d1269] transition-colors shadow-lg shadow-purple-200">

              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Values Row */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((val, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.1
            }}
            className="text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">

              <div className="h-14 w-14 bg-[#3d1a8e]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <val.icon className="h-7 w-7 text-[#3d1a8e]" />
              </div>
              <h3 className="text-lg font-bold text-[#3d1a8e] mb-2">
                {val.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {val.text}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}