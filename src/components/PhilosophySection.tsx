'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PhilosophySectionProps {
  leftText?: string;
  rightText?: string;
  className?: string;
}

const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  leftText = "LESS DOUBT",
  rightText = "MORE OUTPUT",
  className = ""
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const moonImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Moon image floating animation
    gsap.to(moonImageRef.current, {
      y: -20,
      duration: 5,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1
    });

    // Text animations on scroll
    gsap.fromTo(leftTextRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(rightTextRef.current,
      { x: 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Moon image animation
    gsap.fromTo(moonImageRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 0.6,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.6,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Text hover effects
    const addHoverEffect = (element: HTMLElement | null) => {
      if (!element) return;

      const handleMouseEnter = () => {
        gsap.to(element, {
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(element, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    };

    const cleanupLeft = addHoverEffect(leftTextRef.current);
    const cleanupRight = addHoverEffect(rightTextRef.current);

    return () => {
      cleanupLeft?.();
      cleanupRight?.();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className={`py-20 px-4 sm:px-8 bg-[#1E1E1E] relative overflow-hidden ${className}`}
    >
      {/* Background Moon Image */}
      <div 
        ref={moonImageRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] pointer-events-none z-0"
      >
        <img 
          src="/moon.png" 
          alt="Moon" 
          className="w-full h-full object-contain opacity-30"
          style={{ filter: 'drop-shadow(0 0 40px rgba(156, 163, 175, 0.1))' }}
        />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh]">
          {/* Left Text */}
          <div 
            ref={leftTextRef}
            className="text-left cursor-default"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight text-white select-none">
              {leftText.split(' ').map((word, index) => (
                <div key={index} className="block">
                  {word}
                </div>
              ))}
            </h2>
            
            {/* Decorative line */}
            <div className="w-32 h-1 bg-gradient-to-r from-white to-gray-500 mt-8 rounded-full"></div>
          </div>

          {/* Right Text */}
          <div 
            ref={rightTextRef}
            className="text-right cursor-default"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight text-white select-none">
              {rightText.split(' ').map((word, index) => (
                <div key={index} className="block">
                  {word}
                </div>
              ))}
            </h2>
            
            {/* Decorative line */}
            <div className="w-32 h-1 bg-gradient-to-l from-white to-gray-500 mt-8 rounded-full ml-auto"></div>
          </div>
        </div>

        {/* Philosophy Description */}
        <div className="text-center mt-20 max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-400 leading-relaxed mb-8">
            My approach to development is simple: minimize uncertainty and maximize productivity. 
            Clear communication, efficient processes, and focused execution drive exceptional results.
          </p>
          
          {/* Call to action */}
          <div>
            <button className="group border border-gray-400 hover:border-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:scale-105 active:scale-95 text-white">
              <span className="flex items-center space-x-3">
                <span>Learn My Process</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle background elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
    </section>
  );
};

export default PhilosophySection;