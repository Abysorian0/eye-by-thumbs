
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

interface LandingProps {
  isSubscribed: boolean;
}

const LandingPage: React.FC<LandingProps> = ({ isSubscribed }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Animation
    // @ts-ignore
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });

    tl.to('.eye-reveal', {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      delay: 0.5
    });

    // Optional: ScrollTrigger for scroll animations
    // @ts-ignore
    gsap.from('.scroll-section', {
      scrollTrigger: {
        trigger: '.scroll-section',
        start: 'top 80%',
      },
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.3
    });
  }, []);

  return (
    <div ref={containerRef} className="relative pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
           <img 
            src="https://picsum.photos/id/10/1920/1080?grayscale" 
            alt="Background" 
            className="w-full h-full object-cover scale-110"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505]"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h1 ref={titleRef} className="eye-reveal text-8xl md:text-[12rem] font-bold tracking-tighter uppercase leading-none mb-4">
            eye
          </h1>
          <p ref={subtitleRef} className="eye-reveal text-xl md:text-2xl font-serif italic text-gray-400 mb-12">
            A New Way of Seeing the World through ThUMBS
          </p>
          <div ref={ctaRef} className="eye-reveal flex flex-col md:flex-row items-center justify-center gap-6">
            {!isSubscribed ? (
              <Link
                to="/subscribe"
                className="px-12 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-all transform hover:scale-105"
              >
                Join the Circle
              </Link>
            ) : (
              <Link
                to="/articles"
                className="px-12 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-all transform hover:scale-105"
              >
                Enter Archive
              </Link>
            )}
            <Link
              to="/articles"
              className="text-sm font-bold uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-colors"
            >
              Explore Preview
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="scroll-section py-32 px-6 border-t border-white/5 bg-[#080808]">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold uppercase tracking-tight mb-8">
                Visionary <br /> Insights
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                'eye' is not just a publication; it's a sensory experience. curated by the ThUMBS collective, we focus on the intersections of technology, humanity, and aesthetics.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our subscribers gain access to high-definition multimedia stories and direct lines to industry leaders for private consultations.
              </p>
            </div>
            <div className="relative aspect-square overflow-hidden border border-white/10">
              <img 
                src="https://picsum.photos/800/800?grayscale&sig=1" 
                alt="Vision" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="scroll-section py-32 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Deep Reads", desc: "Long-form articles that challenge the status quo." },
            { title: "Visuals", desc: "High-production video and photography galleries." },
            { title: "Mentorship", desc: "One-on-one sessions with visionary practitioners." }
          ].map((item, idx) => (
            <div key={idx} className="p-8 border border-white/5 hover:border-white/20 transition-colors group">
              <span className="text-xs text-gray-600 font-bold mb-4 block">0{idx + 1}</span>
              <h3 className="text-2xl font-bold uppercase mb-4 group-hover:text-white transition-colors">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
