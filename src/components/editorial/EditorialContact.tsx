'use client';

import React, { useState, useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';

export default function EditorialContact() {
  const [copied, setCopied] = useState(false);
  const email = 'abhishek@lexacore.in';

  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const buttonGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from([line1Ref.current, line2Ref.current, line3Ref.current], {
        y: 22,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      if (buttonGroupRef.current) {
        gsap.from(buttonGroupRef.current.children, {
          y: 18,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: buttonGroupRef.current,
            start: 'top 92%',
            once: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: open mail client if clipboard API is unavailable
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full bg-[#F2F0EA] text-[#0B0B0B] py-28 sm:py-40 px-6 sm:px-10 lg:px-14 border-t border-[#0B0B0B]/15 overflow-hidden"
    >
      {/* 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-8 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold tracking-widest text-[#0B0B0B]">
              08
            </span>
            <span className="w-8 h-[1px] bg-[#0B0B0B]/30" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#52524C]">
              INITIATE CONTACT
            </span>
          </div>

          <div className="pt-8 border-t border-[#0B0B0B]/15 font-mono text-xs text-[#52524C] leading-relaxed flex flex-col gap-3">
            <span className="text-[#0B0B0B] font-semibold uppercase tracking-wider">
              ENGAGEMENT CRITERIA
            </span>
            <p className="text-[11px] leading-relaxed">
              Open to high-impact technical co-founding, sovereign AI advisory, and architectural
              engineering for ambitious teams.
            </p>
            <div className="pt-4 border-t border-[#0B0B0B]/10 text-[10px]">
              <span>RESPONSE SLA: &lt; 24 HOURS</span>
            </div>
          </div>
        </div>

        {/* Right Column (9 cols): Massive Visual Climax */}
        <div className="lg:col-span-9 flex flex-col gap-12 sm:gap-16">
          <h2 className="text-[clamp(48px,10.2vw,164px)] font-bold tracking-[-0.04em] uppercase leading-[0.88] text-[#0B0B0B]">
            <div ref={line1Ref}>LET&apos;S</div>
            <div ref={line2Ref}>BUILD</div>
            <div ref={line3Ref}>SOMETHING.</div>
          </h2>

          <div className="flex flex-col gap-8 pt-8 border-t border-[#0B0B0B]/15">
            <p className="type-body text-[#0B0B0B]/85 max-w-[60ch] font-normal leading-relaxed">
              Have an interesting problem, product or technical idea? Whether you are exploring a
              breakthrough AI workflow or building from the ground up, let&apos;s connect.
            </p>

            {/* Action Buttons */}
            <div
              ref={buttonGroupRef}
              className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs sm:text-sm tracking-wider uppercase font-semibold"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="copy"
                className="group px-6 py-4 bg-[#0B0B0B] text-[#F2F0EA] border border-[#0B0B0B] hover:bg-[#C8FF3D] hover:text-[#0B0B0B] hover:border-[#C8FF3D] transition-colors flex flex-wrap items-center gap-2 sm:gap-3 cursor-pointer"
              >
                <span>{copied ? 'COPIED TO CLIPBOARD ✓' : 'COPY EMAIL →'}</span>
                <span className="text-[11px] font-normal text-[#F2F0EA]/70 group-hover:text-[#0B0B0B] normal-case tracking-normal">
                  {email}
                </span>
              </button>

              <a
                href={`mailto:${email}`}
                className="px-6 py-4 bg-transparent text-[#0B0B0B] border border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#C8FF3D] transition-colors"
              >
                SEND MAIL ↗
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-jha-cse/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-transparent text-[#0B0B0B] border border-[#0B0B0B]/40 hover:border-[#0B0B0B] hover:bg-[#C8FF3D] transition-colors"
              >
                LINKEDIN →
              </a>

              <a
                href="https://github.com/ABHISHEK-DBZ"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-transparent text-[#0B0B0B] border border-[#0B0B0B]/40 hover:border-[#0B0B0B] hover:bg-[#C8FF3D] transition-colors"
              >
                GITHUB →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
