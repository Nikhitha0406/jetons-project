import { Button } from "@/components/ui/button";
import { Apple, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";

export const JetonHero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen hero-gradient overflow-hidden">
      {/* Animated 3D Elements */}
      <div className="absolute inset-0">
        {/* Floating 3D Discs */}
        <div 
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full opacity-20 float-animation"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
            backdropFilter: 'blur(20px)',
          }}
        />
        <div 
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full opacity-15 float-animation"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
            transform: `translate(${mousePosition.x * -0.01}px, ${mousePosition.y * -0.01}px)`,
            backdropFilter: 'blur(15px)',
            animationDelay: '2s',
          }}
        />
        <div 
          className="absolute top-3/4 right-1/5 w-32 h-32 rounded-full opacity-25 float-animation"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.1) 100%)',
            transform: `translate(${mousePosition.x * 0.015}px, ${mousePosition.y * 0.015}px)`,
            backdropFilter: 'blur(10px)',
            animationDelay: '4s',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-4 glass-effect rounded-full px-6 py-3 text-sm text-white border border-white/20">
              <span className="flex items-center space-x-2">
                <span className="font-medium">Add</span>
              </span>
              <span className="w-px h-4 bg-white/30" />
              <span className="flex items-center space-x-2">
                <span className="font-medium">Send</span>
              </span>
              <span className="w-px h-4 bg-white/30" />
              <span className="flex items-center space-x-2">
                <span className="font-medium">Exchange</span>
              </span>
            </div>

            {/* Scroll indicator */}
            <div className="flex items-center space-x-2 text-white/60 text-sm">
              <span>Scroll</span>
              <div className="w-6 h-px bg-white/30" />
            </div>

            {/* Main Headlines */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                One app
                <br />
                <span className="gradient-text">for all needs</span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-xl text-white/80 max-w-md">
              Single account for all your payments.
            </p>

            {/* App Store Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <Button 
                variant="hero" 
                size="lg" 
                className="flex items-center space-x-2"
                onClick={() => console.log('App Store download clicked')}
              >
                <Apple className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs text-white/70">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Button>
              
              <Button 
                variant="hero" 
                size="lg" 
                className="flex items-center space-x-2"
                onClick={() => console.log('Google Play download clicked')}
              >
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs text-white/70">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Button>
            </div>
          </div>

          {/* Right Content - 3D Phone/App Mockup */}
          <div className="relative lg:flex justify-center items-center hidden">
            <div className="relative">
              {/* Main 3D Phone Container */}
              <div 
                className="card-3d w-80 h-[600px] bg-gradient-to-br from-white/20 to-white/5 rounded-[3rem] border border-white/20 backdrop-blur-xl shadow-2xl"
                style={{
                  transform: `perspective(1000px) rotateY(${mousePosition.x * 0.02 - 5}deg) rotateX(${mousePosition.y * 0.01 - 2}deg)`,
                }}
              >
                {/* Phone Screen */}
                <div className="absolute inset-4 bg-black/80 rounded-[2.5rem] overflow-hidden">
                  {/* App Interface Mockup */}
                  <div className="p-6 space-y-6 text-white">
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-semibold">Jeton</div>
                      <div className="text-sm text-white/70">9:41</div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="h-16 bg-gradient-to-r from-jeton-pink/30 to-jeton-orange/30 rounded-xl border border-white/10" />
                      <div className="h-32 bg-white/5 rounded-xl border border-white/10" />
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-20 bg-white/5 rounded-lg border border-white/10" />
                        <div className="h-20 bg-white/5 rounded-lg border border-white/10" />
                        <div className="h-20 bg-white/5 rounded-lg border border-white/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements around Phone */}
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/10 rounded-full backdrop-blur-md float-animation" />
              <div className="absolute -bottom-10 -right-10 w-16 h-16 bg-white/15 rounded-full backdrop-blur-md float-animation" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};