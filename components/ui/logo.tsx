import { cn } from "@/lib/utils"
import Image from "next/image"

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
}

export function Logo({ className, iconClassName, textClassName, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("relative flex items-center justify-center w-8 h-8 rounded-lg overflow-hidden shrink-0 shadow-sm border border-stone-200/50", iconClassName)}>
        <Image 
          src="/logo.png" 
          alt="Wavespace Logo" 
          fill
          priority
          sizes="32px"
          className="object-cover"
        />
      </div>
      {showText && (
        <span className={cn("font-extrabold text-xl tracking-tighter", textClassName)}>
          Wavespace
        </span>
      )}
    </div>
  )
}
