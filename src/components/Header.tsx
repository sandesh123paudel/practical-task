'use client';

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Button from './Button';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Header entrance animation
    gsap.fromTo(headerRef.current, 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 }
    );
  }, []);

  useEffect(() => {
    // Mobile menu animation
    if (isMobileMenuOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [isMobileMenuOpen]);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#play', label: 'Play' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    // Smooth scroll to section
    document.querySelector(href)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap');
        * {
          font-family: 'Quicksand', sans-serif;
        }
        body {
          background-color: #1E1E1E;
        }
      `}</style>
      
      <header 
        ref={headerRef}
        className={`fixed top-0 w-full z-50 px-4 sm:px-8 py-4 ${className}`}
      >
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center lg:justify-end justify-between bg-white rounded-full shadow-lg">
            {/* Mobile Navigation Button - Left side on mobile */}
            <div className="md:hidden pl-6">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle mobile menu"
              >
                <svg 
                  className={`w-6 h-6 transform transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-45' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop Navigation Links - Centered with separate padding */}
            <div className="hidden md:flex items-center space-x-8 px-8 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-md font-medium text-black hover:text-gray-900 transition-colors duration-200 cursor-pointer relative group"
                >
                  {item.label}
                  {/* Triangle hover indicator */}
                  <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                </a>
              ))}
            </div>

            {/* Follow Button - Larger with separate padding */}
            <div className="py-0.5 px-1">
              <Button 
                variant="primary" 
                size="lg"
                className="text-base font-semibold shadow-md hover:shadow-lg"
              >
                Follow me
              </Button>
            </div>
          </nav>
        </div>

        {/* Enhanced Mobile Menu */}
        {isMobileMenuOpen && (
          <div 
            ref={mobileMenuRef}
            className="md:hidden mt-4 mx-4"
          >
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-700 p-6 shadow-2xl backdrop-blur-md">
              <nav className="flex flex-col space-y-2">
                {navItems.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="text-lg font-medium text-white hover:text-gray-300 transition-all duration-300 cursor-pointer py-3 px-6 rounded-xl hover:bg-white/10 hover:backdrop-blur-sm hover:shadow-lg hover:transform hover:scale-105 relative overflow-hidden group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Animated background effect */}
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 rounded-xl"></span>
                    <span className="relative z-10">{item.label}</span>
                  </a>
                ))}
                
                
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Enhanced Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;