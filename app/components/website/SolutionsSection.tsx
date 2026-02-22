"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
const solutions = [
{
  tag: 'Enterprise',
  title: 'ERP & Business Management',
  description:
  'Fully integrated enterprise resource planning systems tailored to your industry and workflow.',
  gradient: 'from-[#3d1a8e] to-[#5b2fc9]'
},
{
  tag: 'Healthcare',
  title: 'Healthcare IT Solutions',
  description:
  'HIPAA-compliant software for hospitals, clinics, and healthcare providers to streamline patient care.',
  gradient: 'from-[#f97316] to-[#fb923c]'
},
{
  tag: 'Finance',
  title: 'Fintech & Banking Software',
  description:
  'Secure, scalable financial platforms with real-time processing and regulatory compliance built in.',
  gradient: 'from-[#1a0a4e] to-[#3d1a8e]'
}];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#f97316] font-semibold uppercase tracking-widest text-sm mb-3">
            Industry Solutions
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#3d1a8e]">
            Solutions Built for Your Industry
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We bring deep domain expertise to every engagement, delivering
            solutions that understand the nuances of your industry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((sol, index) =>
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
              delay: index * 0.12,
              duration: 0.5
            }}
            className={`bg-gradient-to-br ${sol.gradient} rounded-2xl p-8 text-white relative overflow-hidden group cursor-pointer`}>

              <div className="absolute top-0 right-0 h-32 w-32 bg-white/5 rounded-full -translate-y-8 translate-x-8"></div>
              <div className="absolute bottom-0 left-0 h-24 w-24 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-4">
                  {sol.tag}
                </span>
                <h3 className="text-xl font-bold mb-3">{sol.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  {sol.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
                  Explore Solution <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}