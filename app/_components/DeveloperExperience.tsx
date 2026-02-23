"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Beaker, BellRing, ArrowRight, MousePointer2, Send } from 'lucide-react'

export function DeveloperExperience() {
  return (
    <section className="bg-background text-foreground py-24">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Area */}
        <div className="mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            First-class <br /> 
            <span className="text-muted-foreground">developer experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            We are a team of engineers who love building tools for other engineers. <br />
            Our goal is to create the platform we've always wished we had — one that <span className="italic">just works</span>.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* --- Card 1: Test Mode --- */}
          <div className="group relative rounded-[24px] bg-card border border-border/50 overflow-hidden flex flex-col h-[450px]">
            <div className="p-8 pb-0">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Beaker className="text-primary" size={20} />
              </div>
              <h3 className="text-xl font-bold mb-3">Test Mode</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Simulate events and experiment with our API without the risk of accidentally sending real messages to real people.
              </p>
              <button className="text-xs font-bold tracking-widest text-primary flex items-center gap-2 group-hover:gap-3 transition-all">
                LEARN MORE <ArrowRight size={14} />
              </button>
            </div>

            {/* Visual: Terminal Interface */}
            <div className="mt-auto mx-6 mb-0 rounded-t-xl border-x border-t border-border/40 bg-background/50 p-4 font-mono text-[11px] space-y-3">
               <div className="flex items-center justify-between bg-muted/20 p-2 rounded-md border border-border/20">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-500 text-[9px]">DELIVERED</span>
                    <span className="text-muted-foreground">delivered@zync.ai</span>
                  </div>
                  <Send size={12} className="text-muted-foreground" />
               </div>
               <div className="space-y-1.5 opacity-60">
                  <div className="flex gap-4"><span className="text-primary">HTTP 200:</span> <span className="text-muted-foreground">{"{ \"id\": \"13359f77-466e-436d\" }"}</span></div>
                  <div className="flex gap-4"><span className="text-primary">HTTP 200:</span> <span className="text-muted-foreground">{"{ \"id\": \"c3be1838-b80e-457a\" }"}</span></div>
                  <div className="flex gap-4"><span className="text-primary">HTTP 200:</span> <span className="text-muted-foreground">{"{ \"id\": \"a08045a6-122a-4e16\" }"}</span></div>
               </div>
            </div>
          </div>

          {/* --- Card 2: Modular Webhooks --- */}
          <div className="group relative rounded-[24px] bg-card border border-border/50 overflow-hidden flex flex-col h-[450px]">
            <div className="p-8 pb-0">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <BellRing className="text-primary" size={20} />
              </div>
              <h3 className="text-xl font-bold mb-3">Modular Webhooks</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Receive real-time notifications directly to your server. Every time a message is delivered, opened, or clicked.
              </p>
              <button className="text-xs font-bold tracking-widest text-primary flex items-center gap-2 group-hover:gap-3 transition-all">
                LEARN MORE <ArrowRight size={14} />
              </button>
            </div>

            {/* Visual: Webhook Timeline */}
            <div className="mt-auto mx-6 mb-0 p-6 flex flex-col gap-4">
               {/* Webhook Item 1 */}
               <div className="relative pl-8 border-l border-primary/30 py-1">
                  <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded text-[10px] font-bold">Complained</span>
                    <span className="text-muted-foreground text-[10px]">Jun 21, 09:29:01</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground flex flex-wrap gap-2 italic">
                     to <span className="text-foreground bg-muted px-1 rounded not-italic">charlotte@figma.com</span> with feedback <span className="bg-muted px-1 rounded not-italic">Spam</span>
                  </div>
               </div>

               {/* Webhook Item 2 */}
               <div className="relative pl-8 border-l border-primary/30 py-1">
                  <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-muted border border-border" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-green-500/10 text-green-500 px-2 py-0.5 rounded text-[10px] font-bold">Clicked</span>
                    <span className="text-muted-foreground text-[10px]">Jun 21, 09:28:00</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground flex flex-wrap gap-2 italic">
                     from <span className="text-foreground bg-muted px-1 rounded not-italic">sophia@apple.com</span> on <span className="bg-muted px-1 rounded not-italic">Get Started</span>
                  </div>
                  {/* Floating Cursor Effect */}
                  <motion.div 
                    animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute right-4 bottom-0 text-primary opacity-50"
                  >
                    <MousePointer2 size={16} fill="currentColor" />
                  </motion.div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}