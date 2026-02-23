"use client"

import React from 'react'

export function SiteBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-black">
      {/* 1. Grid Pattern (Dhibco yaryar oo nadiif ah) */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* 2. Ambient Glow (Iftiin daciif ah oo xagga sare ah) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* 3. Content-kaaga halkan ayuu soo gelayaa */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}