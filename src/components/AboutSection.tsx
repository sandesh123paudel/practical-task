'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// About Section Component
interface AboutSectionProps {
  name?: string;
  greeting?: string;
  bio?: string;
  className?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  name = "JOHN DOE",
  greeting = "NAMASTE 🙏",
  bio = "Tell about your intro and story",
  className = ""
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create timeline for sequential animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate greeting
    tl.fromTo(greetingRef.current,
      { y: 50, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
    );

    // Animate name with letter-by-letter effect
    const nameLetters = nameRef.current?.children;
    if (nameLetters) {
      tl.fromTo(nameLetters,
        { y: 30, opacity: 0, rotationX: -90 },
        { y: 0, opacity: 1, rotationX: 0, duration: 0.6, stagger: 0.05, ease: "power2.out" },
        "-=0.4"
      );
    }

    // Animate bio
    tl.fromTo(bioRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    );

    // Animate line
    tl.fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: "power2.inOut" },
      "-=0.3"
    );

    // Animate CTA
    tl.fromTo(ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );

  }, []);

  // Split name into individual letters for animation
  const nameLetters = name.split('').map((letter, index) => (
    <span key={index} className="inline-block">
      {letter === ' ' ? '\u00A0' : letter}
    </span>
  ));

  return (
    <section 
      ref={sectionRef} 
      id="about"
      className={`py-20 px-4 sm:px-8 bg-[#1E1E1E] relative overflow-hidden ${className}`}
    >
      <div ref={contentRef} className="max-w-4xl mx-auto text-left relative z-10">
        {/* Greeting */}
        <div ref={greetingRef} className="mb-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            {greeting}
          </h2>
        </div>

        {/* Name */}
        <div ref={nameRef} className="mb-8">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            I'M {nameLetters}
          </h3>
        </div>

        {/* Bio */}
        <p 
          ref={bioRef} 
          className="text-gray-400 text-lg sm:text-xl mb-8 max-w-2xl leading-relaxed"
        >
          {bio}
        </p>

        {/* Decorative Line */}
        <div 
          ref={lineRef} 
          className="w-full max-w-md h-px bg-gradient-to-r from-gray-600 via-gray-400 to-transparent mb-8 origin-left"
        ></div>

        {/* Call to Action */}
        <div ref={ctaRef}>
          <a 
            href="#contact" 
            className="group inline-flex items-center space-x-3 text-lg text-gray-300 hover:text-white transition-all duration-300 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="font-medium">Let's know more</span>
            <svg 
              className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;