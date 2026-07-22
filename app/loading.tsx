import { Logo } from "@/components/ui/logo"

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="absolute inset-0 w-full h-full opacity-60">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/23882-338327769.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 p-8 rounded-2xl bg-black/40 shadow-2xl border border-white/10 backdrop-blur-md">
        <div className="relative flex items-center justify-center">
          {/* Outer glowing spinning rings */}
          <div className="absolute inset-[-12px] rounded-full border-[3px] border-transparent border-t-[#FF3B30] border-r-[#FF3B30]/30 animate-spin" style={{ animationDuration: '1.5s' }} />
          <div className="absolute inset-[-20px] rounded-full border-[3px] border-transparent border-b-[#FF3B30]/20 border-l-[#FF3B30]/50 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
          
          {/* Pulsating Logo */}
          <div className="animate-pulse">
            <Logo showText={false} className="scale-125 shadow-lg shadow-[#FF3B30]/30 rounded-lg" />
          </div>
        </div>
        
        {/* Loading text with shimmer effect */}
        <div className="relative mt-2">
          <p className="text-sm font-semibold tracking-wider text-stone-500 uppercase">
            Loading Workspace
          </p>
          <p className="absolute top-0 left-0 text-sm font-semibold tracking-wider text-white uppercase animate-[shimmer_2s_infinite] bg-clip-text text-transparent bg-gradient-to-r from-white via-stone-400 to-white" style={{ backgroundSize: '200% 100%' }}>
            Loading Workspace
          </p>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `
      }} />
    </div>
  )
}
