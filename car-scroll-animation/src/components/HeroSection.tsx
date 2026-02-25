'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const greenOverlayRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const road = roadRef.current;
    const greenOverlay = greenOverlayRef.current;
    const car = carRef.current;
    const letters = lettersRef.current;
    const cards = cardsRef.current;
    
    if (!section || !track || !road || !greenOverlay || !car) return;

    const roadWidth = road.offsetWidth;
    const carWidth = 150;

    // Initial Load Animations
    const tl = gsap.timeline();
    
    // Animate headline letters with stagger
    tl.from('.letter', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    })
    // Animate stats cards one by one
    .from('.stat-card', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.2,
      ease: 'power2.out'
    }, '-=0.4');

    // Scroll-based animation system
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: track,
        onUpdate: function(self) {
          const progress = self.progress;
          
          // Update green overlay width (0% to 100%)
          gsap.set(greenOverlay, { width: `${progress * 100}%` });
          
          // Update car position (aligned with green overlay edge)
          const carX = progress * (roadWidth - carWidth);
          gsap.set(car, { x: carX });
          
          // Sequential card reveal logic
          // Initially: all cards hidden (opacity: 0)
          
          // W letter (progress 0.0 - 0.25): Reveal card 0 (58%)
          if (progress > 0 && progress <= 0.25) {
            const cardProgress = progress / 0.25; // Normalize to 0-1
            updateCard(0, cardProgress); // Gradually show card 0
            updateCard(1, 0); // Hide others
            updateCard(2, 0);
            updateCard(3, 0);
          }
          // E letter (progress 0.25 - 0.5): Complete card 0, Reveal card 1 (23%)
          else if (progress > 0.25 && progress <= 0.5) {
            updateCard(0, 1); // Keep card 0 fully visible
            const cardProgress = (progress - 0.25) / 0.25; // Normalize to 0-1
            updateCard(1, cardProgress); // Gradually show card 1
            updateCard(2, 0); // Hide others
            updateCard(3, 0);
          }
          // L letter (progress 0.5 - 0.75): Complete cards 0,1, Reveal card 2 (27%)
          else if (progress > 0.5 && progress <= 0.75) {
            updateCard(0, 1); // Keep card 0 fully visible
            updateCard(1, 1); // Keep card 1 fully visible
            const cardProgress = (progress - 0.5) / 0.25; // Normalize to 0-1
            updateCard(2, cardProgress); // Gradually show card 2
            updateCard(3, 0); // Hide card 3
          }
          // C letter (progress 0.75 - 1.0): Complete cards 0,1,2, Reveal card 3 (40%)
          else if (progress > 0.75 && progress <= 1.0) {
            updateCard(0, 1); // Keep card 0 fully visible
            updateCard(1, 1); // Keep card 1 fully visible
            updateCard(2, 1); // Keep card 2 fully visible
            const cardProgress = (progress - 0.75) / 0.25; // Normalize to 0-1
            updateCard(3, cardProgress); // Gradually show card 3
          }
          // Initial state: no cards visible
          else {
            updateCard(0, 0);
            updateCard(1, 0);
            updateCard(2, 0);
            updateCard(3, 0);
          }
        }
      }
    });

    function updateCard(index: number, progress: number) {
      const card = cards[index];
      if (card) {
        // progress: 0 (hidden) to 1 (fully visible)
        gsap.to(card, {
          opacity: progress,
          scale: 0.8 + (progress * 0.25), // Scale from 0.8 to 1.05
          duration: 0.1,
          ease: "power2.out"
        });
      }
    }

    // Initialize all cards as completely hidden
    cards.forEach((card, index) => {
      if (card) {
        gsap.set(card, { opacity: 0, scale: 0.8 });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="section" ref={sectionRef}>
      <div className="track" ref={trackRef}>
        <div className="road" ref={roadRef}>
          {/* Green overlay that expands from 0% to 100% */}
          <div 
            className="green-overlay" 
            ref={greenOverlayRef}
            style={{ width: "0%" }}
          ></div>
          
          {/* Car positioned at left edge initially */}
          <img
            src="https://paraschaturvedi.github.io/car-scroll-animation/McLaren%20720S%202022%20top%20view.png"
            alt="car"
            className="car"
            ref={carRef}
          />
          
          {/* WELCOME IT FIZZ letters - fixed position */}
          <div className="welcome-text">
            {'WELCOME IT FIZZ'.split('').map((letter, index) => (
              <span 
                key={index} 
                className="letter"
                ref={el => { lettersRef.current[index] = el; }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </div>
        </div>
        
        {/* Stat Cards - positioned in two rows */}
        <div className="cards-container">
          {/* Top row */}
          <div 
            className="stat-card card-yellow" 
            ref={el => { cardsRef.current[0] = el; }}
            style={{ top: "5%", right: "30%" }}
          >
            <span className="num-box">58%</span>
            <span className="card-text">Increase in pick up point use</span>
          </div>
          
          <div 
            className="stat-card card-dark" 
            ref={el => { cardsRef.current[2] = el; }}
            style={{ top: "5%", right: "10%" }}
          >
            <span className="num-box">27%</span>
            <span className="card-text">Increase in pick up point use</span>
          </div>
          
          {/* Bottom row */}
          <div 
            className="stat-card card-blue" 
            ref={el => { cardsRef.current[1] = el; }}
            style={{ bottom: "5%", right: "35%" }}
          >
            <span className="num-box">23%</span>
            <span className="card-text">Decreased in customer phone calls</span>
          </div>
          
          <div 
            className="stat-card card-orange" 
            ref={el => { cardsRef.current[3] = el; }}
            style={{ bottom: "5%", right: "12.5%" }}
          >
            <span className="num-box">40%</span>
            <span className="card-text">Decreased in customer phone calls</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
