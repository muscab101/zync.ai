"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function CtaSection() {
  return (
    <section className="py-40 bg-transparent text-center relative overflow-hidden">
      
      {/* 1. Ambient Background Light (Wuxuu la jaanqaadayaa Primary Color-kaaga) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none opacity-50 dark:opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        
        {/* Qoraalka reimagined (Text-foreground wuxuu isku beddelayaa madow/caddaan) */}
        <div className="mb-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[42px] md:text-[72px] font-medium tracking-[-0.02em] leading-[1.1] text-foreground"
          >
            Email reimagined.
          </motion.h2>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[42px] md:text-[72px] font-medium tracking-[-0.02em] leading-[1.1] text-muted-foreground"
          >
            Available today.
          </motion.h2>
        </div>

        {/* Buttons (Wuxuu isticmaalayaa shadcn primary/secondary styles) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="bg-foreground text-background px-8 py-3 rounded-full font-medium hover:opacity-90 transition-all flex items-center gap-2 text-[15px] shadow-sm">
            Get Started <ChevronRight size={16} strokeWidth={3} />
          </button>

          <button className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 text-[15px] font-medium group">
            Contact Us 
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* --- MAGACA OO IFTIMAYA (Zync.ai Glow) --- */}
        <div className="mt-32 relative flex justify-center items-center select-none pointer-events-none">
          {/* Iftiinka ka dambeeya xarfaha - wuxuu isticmaalayaa primary color */}
          <motion.div 
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute w-[60%] h-[100px] bg-primary/30 blur-[80px] rounded-full"
          />

          <motion.h1 
            animate={{ 
              filter: [
                "drop-shadow(0 0 0px rgba(var(--primary),0))",
                "drop-shadow(0 0 20px rgba(var(--primary),0.2))",
                "drop-shadow(0 0 0px rgba(var(--primary),0))"
              ]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            /* Gradient-ka wuxuu hadda ka bilaabanayaa Foreground-kaaga */
            className="text-[14vw] font-bold tracking-tighter bg-gradient-to-b from-foreground via-foreground/80 to-transparent bg-clip-text text-transparent leading-none relative z-10"
          >
            Zync.ai
          </motion.h1>
        </div>
      </div>
    </section>
  )
}