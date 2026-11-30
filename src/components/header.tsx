import { ScrambleText } from "@/components/scramble-text"
import { GlitchV } from "@/components/glitch-v"
import { MapPin, Building2 } from "lucide-react"

const NAME_ID = "site-name"

export function Header() {
  return (
    <header className="mb-16 grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-10 items-center">
      <div className="space-y-4">
        <h1
          id={NAME_ID}
          className="text-4xl font-bold mb-4 animate-fade-in text-white transition-[text-shadow] duration-[50ms]"
        >
          <span className="inline-block cursor-pointer">
            <ScrambleText text="Varun L" replayOnClick />
          </span>
        </h1>
        <div className="flex flex-col gap-2 text-gray-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Mumbai/Bengaluru, india
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Technical Lead at <a href="https://click.trade" className="hover:text-accent transition-colors duration-200" target="_blank" rel="noopener noreferrer">Click</a>
          </div>
        </div>
        <p className="leading-relaxed animate-fade-in-up">
          23 y/o CS grad, software engineer. I love building random things that serve the most niche usecases and
          solving problems. I enjoy competitive coding, logic puzzles and cybersecurity. if i&apos;m not coding, i&apos;m probably
          working on building a NAS or a PC, watching movies or playing poker.
        </p>
      </div>
      <GlitchV nameId={NAME_ID} />
    </header>
  )
}
