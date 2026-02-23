"use client"

import React from 'react'
import { Github, Twitter, Linkedin } from 'lucide-react'

const footerLinks = {
  Documentation: ["Getting Started", "API Reference", "Integrations", "Examples", "SDKs"],
  Resources: ["Changelog", "Pricing", "Status", "Webhooks"],
  Company: ["Blog", "Contact", "Customers", "Brand"],
  Legal: ["Privacy Policy", "Terms of Service"]
}

export default function Footer() {
  return (
    <footer className="bg-transparent pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Address and Socials */}
          <div className="col-span-2 lg:col-span-1 space-y-8">
            <div className="text-[13px] text-zinc-500 leading-relaxed">
              2261 Market Street #5039 <br />
              San Francisco, CA 94114
            </div>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 bg-zinc-900/50 border border-white/5 px-3 py-1 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium text-emerald-500/90 tracking-tight">All systems normal</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-zinc-500">
              <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Github size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Dynamic Links Grid */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-[13px] font-medium text-white">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[13px] text-zinc-500 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Line (Optional) */}
        <div className="pt-8 border-t border-white/5 flex justify-between items-center">
           <p className="text-[11px] text-zinc-600 uppercase tracking-widest font-bold">
             © 2026 Zync.ai — All Rights Reserved.
           </p>
        </div>
      </div>
    </footer>
  )
}