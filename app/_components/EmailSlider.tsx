"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'

const emails = [
  { 
    name: "Brandon Strittmatter", 
    role: "Co-founder of Outerbase",
    message: "I've used Mailgun, Sendgrid, and Mandrill and they don't come close to providing the quality of developer experience you get with Resend.", 
    avatar: "https://github.com/evilrabbit.png" 
  },
  { 
    name: "Shariar Kabir", 
    role: "Founder at Ruby Card",
    message: "Resend is an amazing product. It was so easy to switch over. I feel confident knowing that our important emails are in good hands with Resend.", 
    avatar: "https://github.com/mohammad.png" 
  },
  { 
    name: "Giovanni Keppelen", 
    role: "CTO & Partner at VOA Hoteis",
    message: "All of our customers are located in South America, so having a solution that could send emails from the region closest to our users is very important.", 
    avatar: "https://github.com/musab101.png" 
  },
  { 
    name: "Sam Ducker", 
    role: "Co-founder of...",
    message: "The speed and ease of integration is incredible, but what really stands out is the knowledge of email and deliverability. Oh and we also ended up winning.", 
    avatar: "https://github.com/ali.png" 
  }
]

export default function EmailSlider() {
  return (
    <section className="py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. Heading Section (Sidii sawirkaaga) */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-foreground">
            Beyond expectations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-[15px] leading-relaxed">
            Resend is driving remarkable developer experiences that enable success <br className="hidden md:block"/>
            stories, empower businesses, and fuel growth across industries and individuals.
          </p>
        </div>

        {/* 2. Infinite Slider Container */}
        <div className="relative">
          <InfiniteSlider duration={50} gap={20} className="py-4">
            {emails.map((item, i) => (
              <div 
                key={i} 
                className="w-[420px] p-8 rounded-[24px] bg-card/30 border border-border/50 flex flex-col justify-between gap-6 hover:bg-card/50 transition-all backdrop-blur-md"
              >
                <p className="text-[15px] text-muted-foreground leading-[1.6] tracking-tight font-normal">
                  "{item.message}"
                </p>

                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9 border border-border/40">
                    <AvatarImage src={item.avatar} alt={item.name} />
                    <AvatarFallback className="bg-muted text-[10px]">{item.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-foreground">{item.name}</span>
                    <span className="text-[12px] text-muted-foreground font-medium">{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </InfiniteSlider>

          {/* Side Gradients si ay dacalada ugu libdhaan */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        </div>
        
      </div>
    </section>
  )
}