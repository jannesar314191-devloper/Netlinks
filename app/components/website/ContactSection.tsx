"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { Input } from '../ui/Input';
export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#f97316] font-semibold uppercase tracking-widest text-sm mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#3d1a8e]">
            Contact Us
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Ready to start your next project? Reach out and we'll get back to
            you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20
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

            <div className="space-y-8 mb-12">
              {[
              {
                icon: MapPin,
                title: 'Our Office',
                lines: [
                '123 Tech Boulevard, Suite 500',
                'San Francisco, CA 94107']

              },
              {
                icon: Phone,
                title: 'Phone',
                lines: ['+1 (555) 123-4567', 'Mon–Fri, 8am – 6pm']
              },
              {
                icon: Mail,
                title: 'Email',
                lines: [
                'hello@netlinks.example.com',
                'We reply within 24 hours']

              }].
              map((item, i) =>
              <div key={i} className="flex items-start gap-5">
                  <div
                  className="h-12 w-12 bg-[#3d1a8e]/8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: 'rgba(61,26,142,0.08)'
                  }}>

                    <item.icon className="h-6 w-6 text-[#f97316]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#3d1a8e] mb-1">
                      {item.title}
                    </h4>
                    {item.lines.map((line, j) =>
                  <p
                    key={j}
                    className={
                    j === 0 ? 'text-gray-700' : 'text-sm text-gray-500'
                    }>

                        {line}
                      </p>
                  )}
                  </div>
                </div>
              )}
            </div>

            {/* Map placeholder */}
            <div className="bg-gray-100 rounded-2xl h-48 flex items-center justify-center border border-gray-200">
              <div className="text-center text-gray-400">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-[#3d1a8e]/30" />
                <p className="text-sm">Map Placeholder</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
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
            className="bg-gray-50 rounded-2xl p-8 border border-gray-100">

            {submitted ?
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-9 w-9 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-[#3d1a8e] mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-600">
                  Thank you for reaching out. We'll get back to you within 24
                  hours.
                </p>
              </div> :

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value
                  })
                  }
                  required />

                  <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@company.com"
                  value={form.email}
                  onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value
                  })
                  }
                  required />

                </div>
                <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={form.phone}
                onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value
                })
                } />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                  className="flex min-h-[130px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm resize-none"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value
                  })
                  }
                  required />

                </div>
                <button
                type="submit"
                className="w-full h-12 flex items-center justify-center gap-2 bg-[#3d1a8e] hover:bg-[#2d1269] text-white font-semibold rounded-xl transition-colors shadow-lg shadow-purple-200 text-base">

                  Send Message
                  <Send className="h-4 w-4" />
                </button>
              </form>
            }
          </motion.div>
        </div>
      </div>
    </section>);

}