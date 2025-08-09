import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play, Star, Users, Award, TrendingUp, User } from 'lucide-react';
import CountUp from 'react-countup';

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-[#1E3D59] py-8">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3D59]/90 to-blue-900/90"></div>
        <div 
          ref={heroRef}
          className="absolute inset-0 opacity-30 transition-transform duration-1000 ease-out"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #FF6B35 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, #1E3D59 0%, transparent 50%)`,
          }}
        ></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 md:w-32 md:h-32 bg-[#FF6B35]/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-20 h-20 md:w-40 md:h-40 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 md:w-24 md:h-24 bg-white/10 rounded-full blur-lg animate-bounce"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8 order-2 lg:order-1">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-2 md:px-4 md:py-3 rounded-full text-white/90 text-xs md:text-sm font-medium">
                <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
                <span>Award-Winning Digital Agency</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                Build Your
                <span className="block bg-gradient-to-r from-[#FF6B35] to-yellow-400 bg-clip-text text-transparent">
                  DREAM'S
                </span>
                with Us
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Transform your business with cutting-edge digital solutions. We create stunning websites, 
                powerful brands, and marketing strategies that drive real results.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 md:gap-6 py-4 md:py-6">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">100%</div>
                  <div className="text-gray-400 text-xs sm:text-sm">Lead Generation</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">2+</div>
                  <div className="text-gray-400 text-xs sm:text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">80%</div>
                  <div className="text-gray-400 text-xs sm:text-sm">Conversion Rate</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4">
                <button 
                  onClick={() => scrollToSection('services')}
                  className="group bg-gradient-to-r from-[#FF6B35] to-orange-500 text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button 
                  onClick={() => scrollToSection('portfolio')}
                  className="group bg-white/10 backdrop-blur-md text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2 border border-white/20"
                >
                  <Play className="w-4 h-4 md:w-5 md:h-5" />
                  <span>View Portfolio</span>
                </button>
              </div>
            </div>

            {/* Right Side - Interactive Elements */}
            <div className="relative order-1 lg:order-2">
              <div className="relative z-10">
                {/* Main Card */}
                <div className="bg-white/10 backdrop-blur-lg p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-500">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                    <div className="bg-gradient-to-br from-sky-500 to-indigo-500 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Users className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4"/>
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">
                        Social Media Marketing
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Users className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4"/>
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">
                        Joint Ventures / RealEstate
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Users className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4"/>
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">
                        Website / App Development
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-fuchsia-500 to-pink-600 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Award className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4" />
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">Company Registrations</div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-cyan-500 to-sky-600 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Users className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4" />
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">Man Power</div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-violet-500 to-indigo-600 p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-white">
                      <Star className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4" />
                      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold animate-fade-in">Content Creation</div>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 bg-yellow-400 p-2 md:p-4 rounded-xl md:rounded-2xl animate-bounce delay-500">
                  <div className="text-lg md:text-2xl">🚀</div>
                </div>
                
                <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 bg-pink-500 p-2 md:p-4 rounded-xl md:rounded-2xl animate-bounce delay-1000">
                  <div className="text-lg md:text-2xl">💎</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-4 h-8 md:w-6 md:h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-0.5 h-2 md:w-1 md:h-3 bg-white/60 rounded-full mt-1 md:mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
