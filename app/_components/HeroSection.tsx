import { cn } from "@/lib/utils";
import { LogoCloud } from "@/components/ui/logo-cloud-3";

const logos = [
  { 
    src: "https://svgl.app/library/nvidia-wordmark-light.svg", 
    alt: "Nvidia",
    name: "Nvidia"
  },
  { 
    src: "https://svgl.app/library/supabase_wordmark_light.svg", 
    alt: "Supabase",
    name: "Supabase"
  },
  { 
    src: "https://svgl.app/library/openai_wordmark_light.svg", 
    alt: "OpenAI",
    name: "OpenAI"
  },
  { 
    src: "https://svgl.app/library/turso-wordmark-light.svg", 
    alt: "Turso",
    name: "Turso"
  },
  { 
    src: "https://svgl.app/library/vercel_wordmark.svg", 
    alt: "Vercel",
    name: "Vercel"
  },
  { 
    src: "https://svgl.app/library/github_wordmark_light.svg", 
    alt: "GitHub",
    name: "GitHub"
  },
  { 
    src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg", 
    alt: "Claude AI",
    name: "Claude"
  },
  { 
    src: "https://svgl.app/library/clerk-wordmark-light.svg", 
    alt: "Clerk",
    name: "Clerk"
  },
];

export default function HeroSection() {
  return (
    <div className="relative min-h-[50vh] w-full flex flex-col items-center justify-center bg-background overflow-hidden">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 -translate-x-1/2 pointer-events-none left-1/2 h-[80vmin] w-[80vmin] rounded-full",
          "bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.1),transparent_70%)]",
          "blur-[60px] -z-10"
        )}
      />

      <section className="relative mx-auto max-w-4xl px-6">
        <h2 className="mb-8 text-center font-medium text-foreground text-2xl tracking-tight md:text-4xl">
          <span className="text-muted-foreground">Trusted by the world's most</span>
          <br />
          <span className="font-bold">Innovative Companies.</span>
        </h2>
        
        <div className="mx-auto my-8 h-px max-w-md bg-border [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />

        <LogoCloud logos={logos} />

        <div className="mt-8 h-px bg-border [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
      </section>
    </div>
  );
}