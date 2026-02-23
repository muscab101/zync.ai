"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  Zap, 
  Layout, 
  Search, 
  Smartphone, 
  Lock, 
  Gauge, 
  Code2, 
  Globe 
} from 'lucide-react'

const webFeatures = [
  {
    title: "SEO Optimized Structure",
    description: "Built-in semantic HTML and metadata management to ensure your website ranks high on Google and other search engines.",
    icon: <Search size={20} />
  },
  {
    title: "Ultra-Fast Loading",
    description: "Zero-bundle size components and optimized assets deliver lightning-fast performance for your end users.",
    icon: <Zap size={20} />
  },
  {
    title: "Accessible by Design",
    description: "Every component follows ARIA standards and WCAG guidelines to ensure everyone can use your website.",
    icon: <ShieldCheck size={20} />
  },
  {
    title: "Fully Responsive UI",
    description: "Components that adapt perfectly to any screen size, from the smallest mobile phones to ultra-wide monitors.",
    icon: <Smartphone size={18} />
  },
  {
    title: "Enterprise-Grade Security",
    description: "Secure-by-default architecture that protects your site against common vulnerabilities like XSS and CSRF.",
    icon: <Lock size={20} />
  },
  {
    title: "High Performance Metrics",
    description: "Consistently hit 100/100 on Lighthouse scores. We prioritize Core Web Vitals to keep your users engaged.",
    icon: <Gauge size={20} />
  },
  {
    title: "Customizable Themes",
    description: "Easily adapt the look and feel to your brand with our powerful CSS variable-based theming system.",
    icon: <Layout size={20} />
  },
  {
    title: "Developer First API",
    description: "Clean, well-documented, and type-safe components that make building complex interfaces a breeze.",
    icon: <Code2 size={20} />
  },
  {
    title: "Edge-Ready Infrastructure",
    description: "Deploy globally with confidence. Our components are tested to work seamlessly across all edge providers.",
    icon: <Globe size={20} />
  }
]

export function WebFeaturesGrid() {
  return (
    <section className="bg-transparent py-24 px-6 border-t border-border/10">
      <div className="max-w-6xl mx-auto">
        
        {/* --- Header (Resend Style) --- */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-[48px] font-medium tracking-tight leading-[1.1] text-foreground">
            Reach users, <br />
            <span className="text-muted-foreground">not dead ends</span>
          </h2>
        </div>

        {/* --- Feature Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {webFeatures.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group space-y-4"
            >
              {/* Icon - Simple and clean */}
              <div className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-[17px] font-medium text-foreground tracking-tight">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[14px] leading-relaxed text-muted-foreground font-normal">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}