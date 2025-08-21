'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Button from './Button';

interface HeroSectionProps {
  name?: string;
  tagline?: string;
  description?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ 
  name = "Sandesh Paudel",

  description = "Welcome to my portfolio."
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Title stagger animation
    const titleLines = titleRef.current?.children;
    if (titleLines) {
      gsap.fromTo(titleLines, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out", delay: 1.2 }
      );
    }

    // Subtitle and button animation
    const subtitle = heroRef.current?.querySelector('.hero-subtitle');
   
    
    gsap.fromTo([subtitle], 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out", delay: 2 }
    );

    // Moon gentle floating animation (no rotation)
    gsap.to(moonRef.current, {
      y: -15,
      duration: 6,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1
    });
  }, []);


  return (
    <section 
      ref={heroRef} 
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-8 overflow-hidden bg-[#1E1E1E]"
    >
      {/* Moon Image - positioned behind header */}
      <div 
        ref={moonRef}
        className="absolute right-[-100px] sm:right-[-50px] md:right-0 lg:right-[50px] xl:right-[100px] top-[-50px] sm:top-[-30px] md:top-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] opacity-90 pointer-events-none z-0"
      >
        <img 
          src="/moon.png" 
          alt="Moon" 
          className="w-full h-full object-fill"
          style={{ filter: 'drop-shadow(0 0 30px rgba(156, 163, 175, 0.2))' }}
        />
      </div>

      {/* Main Hero Content - Left aligned with margin */}
      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-8">
        <div className="max-w-3xl text-left">
        <div ref={titleRef} className="mb-8">
          {/* Split the tagline into lines for animation */}
          <h1 className="text-[32px] sm:text-[42px] md:text-[48px] lg:text-[52px] xl:text-[56px] font-bold leading-tight text-white">
            <div className="mb-2">FROM DARKNESS TO THE <br></br>
           DAWN, IDEAS TAKE FLIGHT.</div>
          </h1>
        </div>
        
        <div className="hero-subtitle">
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Hi, I am <span className="text-white font-semibold">{name}</span>. {description}
          </p>
        </div>

         <Button 
                variant="primary" 
                size="lg"
                className="text-base font-normal border sm:mt-40"
              >
                Download Resume
              </Button>
      </div>


      
    </div>
    </section>
  );
};

export default HeroSection;