"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Github, Twitter, MessageSquare, X, ExternalLink } from "lucide-react"
import { GlitchText } from "@/components/glitch-text"
import { HoverGlowButton } from "@/components/hover-glow-button"
import { MobileNav } from "@/components/mobile-nav"

const fund = {
  summary: [
    "One fund for projects that question established systems and put cypherpunk values into practice on Kusama: decentralization, privacy, freedom, ownership and personal sovereignty.",
    "It backs early experiments and established teams alike, as long as the work clearly benefits Kusama. Open to individuals, groups, DAOs and companies, and paid against milestones.",
  ],
  priorities: [
    {
      title: "EXPERIMENTS AND USER ACQUISITION",
      text: "Solve specific problems, test useful ideas and bring new users.",
    },
    {
      title: "CULTURE ON KUSAMA",
      text: "Art, technology and social experiments that shape Kusama's identity.",
    },
    {
      title: "KSM, CORETIME AND FUTURE JAM UTILITY",
      text: "Practical uses for KSM, coretime and other network resources.",
    },
    {
      title: "POLKADOT PARTNERSHIPS AND ADOPTION",
      text: "Projects that benefit both Kusama and Polkadot.",
    },
  ],
  status: "APPLICATIONS OPEN IN EARLY 2027",
  referendumLink: "https://kusama.subsquare.io/referenda/680",
}

export default function VisionPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isMenuOpen])

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <header className="border-b border-[#ff0066]/20 backdrop-blur-sm bg-black/50 fixed w-full z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/kusama-logo-canary-white.png"
              alt="Kusama"
              width={60}
              height={15}
              className="opacity-50 hover:opacity-100 transition-opacity duration-300"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-mono tracking-wider">
            <Link href="/smart-contracts" className="text-white/80 hover:text-[#ff0066] transition-colors">
              CONTRACTS
            </Link>
            <Link href="/vision" className="text-[#ff0066] transition-colors">
              BOUNTIES
            </Link>
            <Link href="https://docs.polkadot.com/" className="text-white/80 hover:text-[#ff0066] transition-colors">
              DEVELOPMENT DOCS
            </Link>
            <Link href="https://wiki.polkadot.network/kusama/kusama-getting-started/" className="text-white/80 hover:text-[#ff0066] transition-colors">
              KUSAMA GUIDE
            </Link>

            <div className="flex items-center space-x-4 ml-4">
              <Link href="https://x.com/kusamanetwork" className="text-white/70 hover:text-[#ff0066]">
                <Twitter size={18} />
              </Link>
              <Link href="https://forum.polkadot.network/tag/kusama" className="text-white/70 hover:text-[#ff0066]">
                <MessageSquare size={18} />
              </Link>
              <Link href="https://github.com/paritytech/polkadot-sdk" className="text-white/70 hover:text-[#ff0066]">
                <Github size={18} />
              </Link>
            </div>
          </nav>

          <HoverGlowButton href="https://kusama.subsquare.io/referenda/498" className="hidden md:flex">
            THE NEW VISION
          </HoverGlowButton>

          <button
            className="md:hidden text-white z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={24} />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </header>

      <MobileNav isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative py-24 px-4 overflow-hidden">
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,0,102,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,0,102,0.3) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          {/* Radial gradient overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-[#ff0066]/5 via-transparent to-transparent" />

          <div className="container mx-auto max-w-4xl text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff0066]/10 border border-[#ff0066]/30 text-[#ff0066] text-xs font-mono tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-[#ff0066] animate-pulse" />
              KUSAMA VISION PROGRAM
            </div>

            <GlitchText
              text="A CALL TO THE BOLD"
              className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-wider mb-8"
            />

            <p className="text-white/60 text-lg md:text-xl font-mono leading-relaxed max-w-3xl mx-auto mb-6">
              To the builders, dreamers, and restless minds of the decentralized frontier
            </p>

            <div className="max-w-2xl mx-auto space-y-6 text-white/70 font-mono text-sm md:text-base leading-relaxed">
              <p>
                Kusama enters its second age of radical experimentation. A new age enabled by cutting edge tech,
                encryption-first technologies, and the will to protect decentralization, privacy and freedom —
                which are not granted.
              </p>
              <p>
                The Kusama Vision program funds the tools of a movement that believes
                that <span className="text-[#ff0066]">resistance is built in code</span> and that{" "}
                <span className="text-[#00ffff]">freedom must be engineered, not requested</span>.
              </p>
              <p className="text-[#9900ff]">
                This is a call to build in the open and stay beyond control.
              </p>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="container mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#ff0066]/50 to-transparent" />
        </div>

        {/* Fund Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-black via-[#0a0008] to-black">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-mono font-bold tracking-wider mb-8">
              <span className="text-[#ff0066]">CYPHERPUNK</span> VISION FUND
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] gap-10 lg:items-start">
              <div className="space-y-4 text-white/70 font-mono text-sm md:text-base leading-relaxed">
                {fund.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ol className="space-y-4 font-mono">
                {fund.priorities.map((priority, index) => (
                  <li key={priority.title} className="flex gap-3">
                    <span className="text-sm tracking-wider text-[#ff0066]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm tracking-wider text-white/90">{priority.title}</h3>
                      <p className="text-xs leading-relaxed text-white/50 mt-1">{priority.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex flex-col items-start lg:items-end gap-4 lg:self-center">
                <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-white/70">
                  <span className="w-2 h-2 rounded-full bg-[#ff0066] animate-pulse" />
                  {fund.status}
                </p>
                <Link
                  href={fund.referendumLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#ff0066] text-white font-mono text-sm font-medium tracking-wider transition-all duration-200 hover:scale-105"
                >
                  REFERENDUM #680
                  <ExternalLink size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="container mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-[#ff0066]/50 to-transparent" />
        </div>

        {/* Call to Action */}
        <section className="py-24 px-4 relative overflow-hidden">
          {/* Animated scanline effect */}
          <div className="absolute inset-0 scanline opacity-30" />

          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <div className="space-y-4 font-mono">
              <p className="text-2xl md:text-3xl text-white/90 tracking-wider">
                Gather your peers.
              </p>
              <p className="text-2xl md:text-3xl text-[#00ffff] tracking-wider">
                Encrypt your intent.
              </p>
              <p className="text-2xl md:text-3xl text-[#ff0066] tracking-wider glitch-text" data-text="Write the next chapter of the cypherpunk movement.">
                Write the next chapter of the cypherpunk movement.
              </p>
            </div>

            <div className="mt-12">
              <HoverGlowButton href="https://kusama.subsquare.io/referenda/498" size="lg">
                READ THE VISION
              </HoverGlowButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ff0066]/20 py-8 bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Image
                src="/images/kusama-logo-canary-white.png"
                alt="Kusama"
                width={100}
                height={25}
                className="opacity-70"
              />
            </div>
            <div className="flex space-x-8 text-xs font-mono text-white/50">
              <Link href="/terms" className="hover:text-[#ff0066]">
                LEGAL DISCLOSURES
              </Link>
              <Link href="/privacy" className="hover:text-[#ff0066]">
                PRIVACY POLICY
              </Link>
              <Link href="/disclaimer" className="hover:text-[#ff0066]">
                DISCLAIMER
              </Link>
              <span>© {new Date().getFullYear()} KUSAMA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
