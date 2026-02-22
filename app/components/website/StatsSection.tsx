"use client";
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Briefcase, Award, Clock } from 'lucide-react';
interface StatItem {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
}
const stats: StatItem[] = [
{
  icon: Users,
  value: 200,
  suffix: '+',
  label: 'Active Customers'
},
{
  icon: Briefcase,
  value: 500,
  suffix: '+',
  label: 'Projects'
},
{
  icon: Award,
  value: 17,
  suffix: '+',
  label: 'Years of Experience'
},
{
  icon: Clock,
  value: 98,
  suffix: '%',
  label: 'Client Retention'
}];

function AnimatedCounter({
  value,
  suffix,
  isInView




}: {value: number;suffix: string;isInView: boolean;}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);
  return (
    <span className="text-4xl font-extrabold text-[#3d1a8e]">
      {count}
      {suffix}
    </span>);

}
export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px'
  });
  return (
    <section className="py-20 bg-white border-t border-gray-100" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Stats Grid */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) =>
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={
              isInView ?
              {
                opacity: 1,
                y: 0
              } :
              {}
              }
              transition={{
                delay: index * 0.1,
                duration: 0.5
              }}
              className="flex items-start gap-4">

                <div className="flex-shrink-0 mt-1">
                  <stat.icon
                  className="h-9 w-9 text-[#f97316]"
                  strokeWidth={1.5} />

                </div>
                <div>
                  <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  isInView={isInView} />

                  <p className="text-gray-600 text-sm mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: About Blurb */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={
            isInView ?
            {
              opacity: 1,
              x: 0
            } :
            {}
            }
            transition={{
              delay: 0.3,
              duration: 0.6
            }}>

            <h2 className="text-3xl font-extrabold text-[#3d1a8e] mb-4">
              Learn More About Us!
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              NETLINKS consists of a team of software developers and IT
              professionals aiming to harness the power of innovative technology
              in helping the community thrive on positive change.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We are committed to delivering solutions that are not just
              technically excellent, but that genuinely transform how our
              clients operate and compete in their industries.
            </p>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#about')?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
              className="inline-flex items-center gap-2 text-[#f97316] font-semibold hover:text-[#e8621a] transition-colors">

              Read More About Us →
            </a>
          </motion.div>
        </div>
      </div>
    </section>);

}