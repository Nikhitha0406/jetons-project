import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, Globe, Shield, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export const JetonFeatures = () => {
  const [visibleSection, setVisibleSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.feature-section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4) {
          setVisibleSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Move your money across Europe",
      description: "Send money anywhere in the EU, effortlessly.",
      detail: "Add or send in a few taps",
      subdesc: "Easily add or send money from your account."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "50+ payment methods across Europe",
      description: "Jeton is seamlessly connected with more than 25 countries, and 50 payment methods.",
      detail: "",
      subdesc: ""
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Fast and safe transactions",
      description: "Fast and safe transactions at your fingertips.",
      detail: "Simple, fast & safe",
      subdesc: ""
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main heading */}
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            All currencies
            <br />
            <span className="gradient-text">One App</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-section grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-jeton-pink/10 to-jeton-orange/10 rounded-xl text-primary">
                  {feature.icon}
                </div>
                
                <h3 className="text-3xl lg:text-4xl font-bold text-foreground">
                  {feature.title}
                </h3>
                
                <p className="text-xl text-muted-foreground max-w-md">
                  {feature.description}
                </p>

                {feature.detail && (
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-foreground">{feature.detail}</h4>
                    <p className="text-muted-foreground">{feature.subdesc}</p>
                  </div>
                )}
              </div>

              {/* Visual Element */}
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="relative h-96 rounded-2xl overflow-hidden">
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-jeton-pink/20 to-jeton-orange/20 animate-pulse" />
                  
                  {/* Feature Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 glass-effect rounded-full flex items-center justify-center border border-white/20">
                      <div className="w-32 h-32 bg-gradient-to-r from-jeton-pink to-jeton-orange rounded-full opacity-80 animate-pulse" />
                    </div>
                  </div>

                  {/* Floating Elements */}
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-4 h-4 bg-white/30 rounded-full animate-float"
                      style={{
                        top: `${20 + i * 25}%`,
                        left: `${15 + i * 30}%`,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="gradient-text">Simple</span>
              <br />
              fast & safe
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {['Account', 'Add', 'Method', 'Review', 'Done'].map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-jeton-pink to-jeton-orange rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  {index < 4 && (
                    <div className="hidden md:block absolute top-8 left-16 w-full h-0.5 bg-gradient-to-r from-jeton-pink/30 to-jeton-orange/30" />
                  )}
                </div>
                <h3 className="text-xl font-semibold">{step}</h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <button className="hover:text-primary transition-colors">Restart</button>
              <ArrowRight className="w-4 h-4" />
              <button className="hover:text-primary transition-colors">Restart</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};