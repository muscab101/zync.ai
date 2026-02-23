"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  ChevronRight, Monitor, Smartphone, Moon, Sun, 
  Copy, FileCode, Layout, Sparkles, Check 
} from 'lucide-react'

export function WebsitePreviewDesign() {
  return (
    <section className="bg-transparent text-foreground py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* --- 1. Header Area --- */}
        <div className="text-center mb-20 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="w-14 h-14 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center mx-auto relative group"
          >
            <Layout className="text-primary group-hover:text-primary transition-colors" size={24} />
            <div className="absolute inset-0 bg-primary/5 blur-xl rounded-full" />
          </motion.div>
          
          <h2 className="text-[40px] md:text-[56px] font-medium tracking-tight leading-[1.1]">
            Build websites using <span className="text-muted-foreground italic">Zync UI</span>
          </h2>
          <p className="text-muted-foreground text-[16px] max-w-xl mx-auto leading-relaxed font-normal">
            Create stunning interfaces using pre-built professional components. 
            Engineered for speed, beauty, and a first-class developer experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <button className="bg-foreground text-background px-7 py-2.5 rounded-full font-medium text-[14px] hover:opacity-90 transition-all flex items-center gap-2">
              Get Started <Sparkles size={14} />
            </button>
            <button className="text-muted-foreground hover:text-foreground font-medium text-[14px] flex items-center gap-1 group transition-colors">
              View Documentation <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* --- 2. The Main IDE Interface --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[20px] border border-white/5 bg-[#080808] shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[580px]"
        >
          
          {/* A. Sidebar (Project Files) */}
          <div className="w-full lg:w-56 border-b lg:border-b-0 lg:border-r border-white/5 bg-zinc-900/20 flex flex-col py-6">
            <div className="px-6 mb-8 flex gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>
            
            <div className="px-3 space-y-0.5">
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-white/5 text-white text-[12px] font-medium">
                <FileCode size={14} className="text-primary" /> hero-section.tsx
              </div>
              {['navbar.tsx', 'pricing-card.tsx', 'footer-main.tsx'].map((file) => (
                <div key={file} className="flex items-center gap-2.5 px-3 py-2 text-zinc-500 text-[12px] hover:text-zinc-300 transition-colors cursor-pointer group">
                  <FileCode size={14} className="group-hover:text-zinc-400" /> {file}
                </div>
              ))}
            </div>
          </div>

          {/* B. Code Content (React Web UI) */}
          <div className="flex-1 p-8 font-mono text-[13px] leading-[1.8] text-zinc-400 overflow-hidden relative bg-black/20">
            <div className="absolute top-6 right-6 text-zinc-600 hover:text-white transition-colors cursor-pointer bg-zinc-900/50 p-1.5 rounded-md">
              <Copy size={14} />
            </div>
            <pre className="select-none">
              <code>
                <span className="text-zinc-600">1</span>  <span className="text-primary/80">import</span> {'{ Hero, Badge }'} <span className="text-primary/80">from</span> <span className="text-emerald-500/80">'@zync-ui/core'</span>;<br />
                <span className="text-zinc-600">2</span>  <span className="text-primary/80">import</span> React <span className="text-primary/80">from</span> <span className="text-emerald-500/80">'react'</span>;<br />
                <span className="text-zinc-600">3</span><br />
                <span className="text-zinc-600">4</span>  <span className="text-primary/80">export default function</span> HeroSection() {'{'}<br />
                <span className="text-zinc-600">5</span>    <span className="text-primary/80">return</span> (<br />
                <span className="text-zinc-600">6</span>      {'<Hero className="bg-black">'}<br />
                <span className="text-zinc-600">7</span>        {'<Badge variant="glow">New</Badge>'}<br />
                <span className="text-zinc-600">8</span>        {'<Heading>'}<br />
                <span className="text-zinc-600">9</span>          Build faster than ever.<br />
                <span className="text-zinc-600">10</span>       {'</Heading>'}<br />
                <span className="text-zinc-600">11</span>     {'</Hero>'}<br />
                <span className="text-zinc-600">12</span>   );<br />
                <span className="text-zinc-600">13</span> {'}'};
              </code>
            </pre>
          </div>

          {/* C. Live Preview (Modern Web View) */}
          <div className="flex-1 bg-zinc-900/10 border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col">
            {/* Preview Toolbar */}
            <div className="h-12 border-b border-white/5 flex items-center justify-between px-6">
              <div className="flex items-center gap-4 text-zinc-500">
                <Monitor size={14} className="text-white" />
                <Smartphone size={14} />
              </div>
              <div className="flex items-center gap-3 text-zinc-600">
                <div className="w-20 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-primary/40 rounded-full" />
                </div>
              </div>
            </div>

            {/* Website Preview Area */}
            <div className="flex-1 p-8 flex items-center justify-center relative group">
              {/* Subtle background glow for the preview card */}
              <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="w-full max-w-[280px] bg-black border border-white/10 rounded-2xl p-6 shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]">
                {/* Navbar mock */}
                <div className="flex items-center justify-between mb-8">
                   <div className="w-5 h-5 bg-white rounded flex items-center justify-center text-[8px] font-black text-black">Z</div>
                   <div className="flex gap-1.5">
                      <div className="w-3 h-0.5 bg-zinc-700 rounded-full" />
                      <div className="w-3 h-0.5 bg-zinc-700 rounded-full" />
                   </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-[9px] font-semibold mb-4 uppercase tracking-tight">
                   <Sparkles size={8} /> AI Powered
                </div>
                
                <h3 className="text-white text-xl font-medium mb-2 tracking-tight leading-tight">
                   Modern UI
                </h3>
                <p className="text-zinc-500 text-[11px] leading-relaxed mb-6 font-normal">
                   Build world-class websites using the most advanced toolkit.
                </p>
                
                <div className="space-y-2 mb-6 opacity-40">
                   <div className="h-1.5 w-full bg-zinc-800 rounded-full" />
                   <div className="h-1.5 w-3/4 bg-zinc-800 rounded-full" />
                </div>

                <div className="w-full bg-white text-black text-center py-2.5 rounded-lg font-bold text-[11px] hover:bg-zinc-200 cursor-pointer transition-all shadow-lg">
                  Get Started
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}