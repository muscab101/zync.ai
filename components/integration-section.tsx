"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Box, Database, Code, Copy, Check, ExternalLink, Cpu, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

// 1. Qalabka API-gaaga (Luuqadaha)
const languages = [
  { id: 'node', name: 'Node.js', icon: <Terminal size={18} /> },
  { id: 'next', name: 'Next.js', icon: <Box size={18} /> },
  { id: 'supabase', name: 'Supabase', icon: <Database size={18} /> },
  { id: 'ts', name: 'TypeScript', icon: <Code size={18} /> },
  { id: 'python', name: 'Python', icon: <Cpu size={18} /> },
]

// 2. Koodhka tusaalaha ah ee luuqad kasta
const codeSnippets = {
  node: `import { Zync } from 'zync-ai';

const zync = new Zync('zn_key_123456789');

(async function() {
  try {
    const data = await zync.messages.send({
      from: 'onboarding@zync.ai',
      to: 'user@example.com',
      subject: 'Hello World',
      html: '<strong>It works!</strong>'
    });

    console.log(data);
  } catch (error) {
    console.error(error);
  }
})();`,
  next: `// Next.js Server Action
import { Zync } from 'zync-ai';

export async function sendMessage() {
  const zync = new Zync(process.env.ZYNC_API_KEY);

  return await zync.messages.send({
    from: 'onboarding@zync.ai',
    to: 'user@example.com',
    subject: 'Next.js Integration',
    text: 'Seamlessly scale with Next.js'
  });
}`,
  supabase: `-- Supabase Edge Function Integration
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(URL, KEY)

const { data, error } = await supabase
  .from('api_logs')
  .insert({ 
    event: 'message_sent',
    provider: 'zync-ai',
    status: 'success' 
  })`,
  ts: `interface ZyncResponse {
  id: string;
  status: 'sent' | 'failed';
  timestamp: number;
}

const config: ZyncConfig = {
  apiKey: 'zn_prod_99',
  debug: true
};

const send = (id: string): ZyncResponse => {
  return { id, status: 'sent', timestamp: Date.now() };
};`,
  python: `import zync

client = zync.Client(api_key='zn_key_123')

try:
    response = client.messages.send(
        sender='onboarding@zync.ai',
        to='user@example.com',
        subject='Python Integration',
        body='Fast and reliable'
    )
    print(response['id'])
except Exception as e:
    print(f"Error: {e}")`
}

export function IntegrationSection() {
  const [activeTab, setActiveTab] = useState('node')
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab as keyof typeof codeSnippets])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="bg-background py-24 flex flex-col items-center overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center">
        
        {/* --- 1. Header Area --- */}
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-card border border-border rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(var(--primary-rgb),0.15)]"
          >
             <div className="relative">
                <Globe className="text-primary" size={32} />
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
             </div>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Integrate <span className="text-primary italic">tonight</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            A simple, elegant interface so you can start building in minutes. 
            It fits right into your code with SDKs for your favorite languages.
          </p>
        </div>

        {/* --- 2. Language Icons (The Carousel Style) --- */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
          {languages.map((lang) => (
            <button
              key={lang.id}
              onClick={() => setActiveTab(lang.id)}
              className={cn(
                "flex flex-col items-center gap-3 transition-all duration-300 group",
                activeTab === lang.id ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn(
                "w-12 h-12 md:w-14 md:h-14 rounded-2xl border flex items-center justify-center transition-all",
                activeTab === lang.id 
                  ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.2)]" 
                  : "bg-card border-border/50 group-hover:border-muted-foreground/50"
              )}>
                {lang.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{lang.name}</span>
            </button>
          ))}
        </div>

        {/* --- 3. Code Terminal Box --- */}
        <div className="w-full max-w-3xl relative group">
          {/* Outer Glow */}
          <div className="absolute -inset-px bg-gradient-to-b from-primary/20 to-transparent rounded-[21px] -z-10 blur-sm" />
          
          <div className="bg-card border border-border/60 rounded-[20px] overflow-hidden shadow-3xl">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-muted/20 border-b border-border/50">
              <div className="flex items-center gap-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/10" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/10" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/10" />
                </div>
                <div className="h-4 w-[1px] bg-border/50" />
                <span className="text-[11px] font-mono text-muted-foreground tracking-tighter uppercase">
                   {activeTab}.{activeTab === 'python' ? 'py' : activeTab === 'supabase' ? 'sql' : 'ts'}
                </span>
              </div>
              <button 
                onClick={handleCopy}
                className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-md hover:bg-primary/5"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-8 font-mono text-[13px] md:text-[14px] leading-relaxed overflow-x-auto min-h-[350px] bg-background/40">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <pre className="grid grid-cols-[30px_1fr] gap-6">
                    {/* Line Numbers */}
                    <div className="text-muted-foreground/20 text-right select-none pr-4 border-r border-border/10">
                      {codeSnippets[activeTab as keyof typeof codeSnippets].split('\n').map((_, i) => (
                        <div key={i}>{i + 1}</div>
                      ))}
                    </div>
                    {/* The Code Body */}
                    <code className="text-foreground/90 whitespace-pre">
                      {codeSnippets[activeTab as keyof typeof codeSnippets]}
                    </code>
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Terminal Footer */}
            <div className="px-6 py-4 bg-muted/5 border-t border-border/50 flex gap-8">
               <button className="flex items-center gap-2 text-[10px] text-muted-foreground hover:text-primary transition-all font-bold tracking-[0.2em]">
                  <ExternalLink size={14} /> GITHUB
               </button>
               <button className="flex items-center gap-2 text-[10px] text-muted-foreground hover:text-primary transition-all font-bold tracking-[0.2em]">
                  <Database size={14} /> DOCUMENTATION
               </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}