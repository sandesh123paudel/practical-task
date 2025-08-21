'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  link?: string;
  techStack?: string[];
  bgColor: string;
}

interface PortfolioSectionProps {
  projects?: Project[];
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ 
  projects = [
    {
      id: '1',
      title: 'Site design for IT company',
      image:'',
      description: 'Modern corporate website with clean design and user-friendly interface',
      category: 'Web Design',
      bgColor: 'from-blue-400 to-blue-600',
      techStack: ['React', 'TypeScript', 'Tailwind']
    },
    {
      id: '2', 
      title: 'Travel app design',
      description: 'Mobile-first travel planning application with booking features',
      category: 'App Design',
      image:'',
      bgColor: 'from-orange-400 to-orange-600',
      techStack: ['React Native', 'Node.js', 'MongoDB']
    }
  ]
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Header animation on scroll
    gsap.fromTo(headerRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Cards stagger animation
    const cards = cardsRef.current?.children;
    if (cards) {
      gsap.fromTo(cards,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

const ProjectCard = ({ project, index }) => {
 const cardRef = useRef(null);

 useEffect(() => {
   const card = cardRef.current;
   if (!card) return;

   gsap.fromTo(card,
     { scale: 1 },
     {
       scale: 1.02,
       duration: 0.3,
       ease: "power2.out",
       paused: true,
       scrollTrigger: {
         trigger: card,
         start: "top 80%",
         end: "bottom 20%",
         toggleActions: "play none none reverse"
       }
     }
   );

   return () => {
     gsap.killTweensOf(card);
   };
 }, []);

 return (
   <div
     ref={cardRef}
     className="bg-[#282727] rounded-xl overflow-hidden cursor-pointer group border border-[#494949] hover:border-gray-600/50 transition-all duration-300"
   >
     {/* Project Image */}
     <div className="relative overflow-hidden h-64">
       <img
         src={project?.image || '/api/placeholder/400/300'}
         alt={project?.title || 'Project image'}
         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
       />
     </div>

     {/* Project Info */}
     <div className="p-6 space-y-3">
       <span className="px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-300 font-medium">
         {project?.category || 'App Design'}
       </span>
       
       <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
         {project?.title || 'Travel app design'}
       </h3>

       <div className="flex items-center text-gray-400 text-sm group-hover:text-orange-400 transition-colors">
         <span>view detail</span>
         <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
         </svg>
       </div>
     </div>
   </div>
 );
};

  return (
    <section ref={sectionRef} id="work" className="py-20 px-4 sm:px-8 bg-[#1E1E1E]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
       <div ref={headerRef} className="flex flex-col sm:flex-row sm:items-start justify-between mb-16 space-y-6 sm:space-y-0">
  <div className="relative">
    {/* Shape */}
    <div className="absolute top-0 left-15 w-40 h-13 bg-white rounded-tr-full z-0"></div>
    
    {/* Text */}
    <div className="relative z-10">
      <h2 className="text-3xl sm:text-3xl font-bold text-white leading-tight">
        THE <span className='text-black'>SIMPLE</span>
      </h2>
     <div className="relative">
  <h2 className="text-2xl sm:text-3xl ml-10 font-bold leading-tight relative">
    {/* Black text behind */}
  
      <span className="absolute  text-[#1e1e1e]">
      EASY WORK
    </span>
     <span className="mt-10 text-white">
      EASY WORK
    </span>
  </h2>
</div>



    </div>
  </div>
  
  <a 
    href="#portfolio" 
    className="text-lg text-gray-400 hover:text-white transition-colors flex items-center space-x-2 group self-start sm:self-center"
  >
    <span>See the Portfolio</span>
    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </a>
</div>

<div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ))}
  </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
