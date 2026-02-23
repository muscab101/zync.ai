"use client"

import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-background font-sans">
      {/* Spotlight glow — top right */}
      <div
        className="pointer-events-none absolute -top-[20%] -right-[5%] z-0 h-[900px] w-[900px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 65%)",
          filter: "blur(100px)",
        }}
      />

      {/* Directional beam */}
      <div
        className="pointer-events-none absolute -top-[10%] right-[5%] z-0 h-[700px] w-[500px] -rotate-[30deg]"
        style={{
          background:
            "conic-gradient(from 180deg at 100% 0%, transparent 0deg, rgba(255,255,255,0.04) 150deg, transparent 200deg)",
          filter: "blur(70px)",
        }}
      />

      {/* Grid pattern — masked to top-right */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_55%_at_85%_15%,#000_50%,transparent_100%)]" />

      {/* Content */}
      <div className="container relative z-10 mx-auto flex flex-col items-center gap-12 px-6 md:flex-row md:justify-between md:px-16 lg:px-24">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex max-w-2xl flex-1 flex-col gap-7"
        >
          <h1 className="text-5xl font-medium leading-[1.08] tracking-tight text-foreground md:text-7xl lg:text-[5.2rem]">
            Email for{" "}
            <br />
            <span className="text-muted-foreground">developers</span>
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
            The best API to reach humans instead of spam folders. Build, test,
            and deliver transactional emails at scale.
          </p>

          <div className="flex items-center gap-6 pt-1">
            <Button
              size="lg"
              className="h-12 rounded-full bg-foreground px-9 font-medium text-background shadow-md transition-all hover:opacity-90 active:scale-95"
            >
              Get Started
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>

            <button className="group flex items-center gap-1.5 text-sm font-normal text-muted-foreground transition-colors hover:text-foreground">
              Documentation
              <ChevronRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </motion.div>

        {/* Right — cube image with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative flex flex-1 items-center justify-center"
        >
          {/* Surface light pulse behind cube */}
          <div className="absolute right-[8%] top-[8%] z-0 h-56 w-56 rounded-full bg-foreground/10 blur-[90px] animate-pulse" />

          <div className="relative z-10 flex w-full max-w-[520px] items-center justify-center">
            <motion.img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%2820%29-z5sC8XQQXx2UWSO89InAARg0j3ZVCB.png"
              alt="3D dark metallic cube"
              className="h-auto w-full object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.9)]"
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
