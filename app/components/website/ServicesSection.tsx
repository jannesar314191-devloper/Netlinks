"use client";
import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cloud,
  ShieldCheck,
  BarChart3,
  Smartphone,
  Headphones } from
'lucide-react';
const services = [
{
  icon: Code2,
  title: 'Custom Software Development',
  description:
  'Tailor-made software solutions designed to streamline your business processes and drive efficiency.',
  color: 'bg-purple-50',
  iconColor: 'text-[#3d1a8e]'
},
{
  icon: Cloud,
  title: 'Cloud Solutions',
  description:
  'Scalable cloud infrastructure and migration services to modernize your IT environment.',
  color: 'bg-orange-50',
  iconColor: 'text-[#f97316]'
},
{
  icon: ShieldCheck,
  title: 'Cybersecurity',
  description:
  'Comprehensive security audits, threat detection, and compliance management to protect your assets.',
  color: 'bg-purple-50',
  iconColor: 'text-[#3d1a8e]'
},
{
  icon: BarChart3,
  title: 'Data Analytics & BI',
  description:
  'Transform raw data into actionable insights with our advanced analytics and reporting platforms.',
  color: 'bg-orange-50',
  iconColor: 'text-[#f97316]'
},
{
  icon: Smartphone,
  title: 'Mobile App Development',
  description:
  'Native and cross-platform mobile applications that deliver seamless user experiences.',
  color: 'bg-purple-50',
  iconColor: 'text-[#3d1a8e]'
},
{
  icon: Headphones,
  title: 'IT Support & Consulting',
  description:
  '24/7 technical support and strategic IT consulting to keep your operations running smoothly.',
  color: 'bg-orange-50',
  iconColor: 'text-[#f97316]'
}];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#f97316] font-semibold uppercase tracking-widest text-sm mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#3d1a8e]">
            Our Core Services
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            End-to-end technology solutions crafted to help your business
            achieve efficiency, transparency, and sustainable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) =>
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
              delay: index * 0.08,
              duration: 0.5
            }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 group">

              <div
              className={`h-14 w-14 ${service.color} rounded-xl flex items-center justify-center mb-6`}>

                <service.icon
                className={`h-7 w-7 ${service.iconColor}`}
                strokeWidth={1.75} />

              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
              <div className="mt-6">
                <span className="text-[#3d1a8e] text-sm font-semibold group-hover:text-[#f97316] transition-colors cursor-pointer">
                  Learn More →
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}