"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Eye, 
  ShieldCheck, 
  Settings, 
  LayoutDashboard, 
  Globe, 
  Zap,
  MousePointerClick,
  TrendingUp
} from 'lucide-react'

export function WebsiteControlSection() {
  return (
    <section className="bg-transparent text-foreground py-32 relative overflow-hidden">
      {/* Background Glow daciif ah */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* --- Header Area --- */}
        <div className="text-center mb-20 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center mx-auto shadow-2xl relative group"
          >
             <Globe className="text-foreground group-hover:text-primary transition-colors duration-500" size={28} />
             <div className="absolute inset-0 bg-primary/5 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          
          <h2 className="text-[40px] md:text-[56px] font-medium tracking-tight leading-[1.1]">
            Everything in <span className="text-muted-foreground italic">your</span> control
          </h2>
          <p className="text-muted-foreground text-[16px] max-w-xl mx-auto leading-relaxed font-normal">
            All the features you need to manage your website performance, track user engagement, 
            and monitor site health — without the friction.
          </p>
        </div>

        {/* --- Top 3 Tab Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
           <ControlTab icon={<BarChart3 size={16}/>} label="Intuitive analytics" active />
           <ControlTab icon={<Eye size={16}/>} label="User Visibility" />
           <ControlTab icon={<ShieldCheck size={16}/>} label="Site Health Monitor" />
        </div>

        {/* --- Main Dashboard Window --- */}
        <div className="relative rounded-[20px] border border-white/5 bg-[#080808] shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row h-[550px]">
          
          {/* Sidebar */}
          <div className="w-52 border-r border-white/5 bg-zinc-900/20 flex flex-col py-6 px-3">
             <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-5 h-5 bg-white text-black rounded flex items-center justify-center text-[10px] font-bold">Z</div>
                <span className="text-[13px] font-medium tracking-tight">Zync Dashboard</span>
             </div>

             <nav className="space-y-0.5">
                <NavItem icon={<LayoutDashboard size={14}/>} label="Overview" active />
                <NavItem icon={<MousePointerClick size={14}/>} label="Clicks & Events" />
                <NavItem icon={<Globe size={14}/>} label="Traffic Sources" />
                <NavItem icon={<Zap size={14}/>} label="Performance" />
                <NavItem icon={<ShieldCheck size={14}/>} label="Security" />
                <NavItem icon={<Settings size={14}/>} label="Settings" />
             </nav>
          </div>

          {/* Main Panel */}
          <div className="flex-1 flex flex-col p-8 bg-gradient-to-br from-transparent to-zinc-900/10">
             <div className="flex justify-between items-end mb-12">
                <div>
                   <h3 className="text-zinc-500 text-[12px] font-medium mb-1 uppercase tracking-wider">Total Page Views</h3>
                   <div className="text-3xl font-medium tracking-tight text-white">124,582</div>
                </div>
                
                <div className="flex bg-zinc-900/50 border border-white/5 rounded-full p-1 text-[10px] font-medium">
                   {['1D', '7D', '30D', '1Y'].map(t => (
                      <div key={t} className={`px-3 py-1 rounded-full cursor-pointer transition-all ${t==='7D' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}>{t}</div>
                   ))}
                </div>
             </div>

             {/* Chart Visualization */}
             <div className="flex-1 flex items-end justify-between gap-2.5 pb-2">
                {[45, 65, 30, 85, 45, 90, 55, 75, 40, 60, 95, 50, 80, 45].map((h, i) => (
                   <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                      <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
                        className="w-full rounded-t-[3px] transition-all relative"
                        style={{ 
                          backgroundColor: i === 10 ? 'var(--color-primary, #ffffff)' : '#1a1a1a',
                          opacity: i === 10 ? 1 : 0.6
                        }}
                      >
                         {i === 10 && (
                           <div className="absolute inset-0 bg-primary blur-md opacity-20" />
                         )}
                      </motion.div>
                   </div>
                ))}
             </div>

             {/* Bottom Status Bar */}
             <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-[11px]">
                <div className="flex gap-6 text-zinc-500">
                   <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Success 99.9%</div>
                   <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-zinc-700" /> Latency 14ms</div>
                </div>
                <div className="text-zinc-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-medium">
                   View full report <TrendingUp size={12}/>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ControlTab({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
   return (
      <div className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${active ? 'bg-zinc-900/40 border-white/10 shadow-sm' : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'}`}>
         <div className={`${active ? 'text-white' : 'text-inherit'}`}>{icon}</div>
         <span className={`text-[13px] font-medium ${active ? 'text-white' : 'text-inherit'}`}>{label}</span>
      </div>
   )
}

function NavItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
   return (
      <div className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[12px] font-medium cursor-pointer transition-all ${active ? 'bg-white/5 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02]'}`}>
         <span className={active ? 'text-white' : 'text-zinc-600'}>{icon}</span>
         {label}
      </div>
   )
}