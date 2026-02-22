"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
const testimonials = [
{
  quote:
  "NetLinks delivered our enterprise platform on time and within budget. Their team's technical depth and communication were exceptional throughout the project.",
  author: 'Ahmed Al-Rashid',
  role: 'CTO, Gulf Financial Group',
  initials: 'AA',
  rating: 5
},
{
  quote:
  "We've partnered with NetLinks for over 5 years. Their proactive approach to technology and genuine care for our success sets them apart from any other vendor.",
  author: 'Sarah Thompson',
  role: 'Director of Operations, MedCare Solutions',
  initials: 'ST',
  rating: 5
},
{
  quote:
  'The custom ERP system they built for us transformed our operations. What used to take days now takes hours. Truly a game-changer for our business.',
  author: 'Michael Chen',
  role: 'CEO, BuildSmart International',
  initials: 'MC',
  rating: 5
}];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#f97316] font-semibold uppercase tracking-widest text-sm mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#3d1a8e]">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Trusted by hundreds of businesses across the globe to deliver
            technology that works.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 24
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1,
              duration: 0.5
            }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col">

              <Quote className="h-8 w-8 text-[#f97316]/30 mb-4" />
              <div className="flex gap-1 mb-5">
                {[...Array(item.rating)].map((_, i) =>
              <Star
                key={i}
                className="h-4 w-4 text-[#f97316] fill-current" />

              )}
              </div>
              <p className="text-gray-600 leading-relaxed flex-1 mb-6 text-sm">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-100">
                <div className="h-10 w-10 rounded-full bg-[#3d1a8e] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {item.initials}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">
                    {item.author}
                  </p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}