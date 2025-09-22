import { Button } from "@/components/ui/button";
import { Apple, Smartphone, ArrowRight } from "lucide-react";

export const JetonCTA = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-surface to-surface-variant">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold">
            All your finances, in one app.
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Join 1M+ happy users today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="gradient" 
              size="lg" 
              className="flex items-center space-x-2"
              onClick={() => console.log('Get Started clicked')}
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button 
              variant="outline" 
              size="lg" 
              className="flex items-center space-x-3"
              onClick={() => console.log('App Store clicked')}
            >
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="flex items-center space-x-3"
              onClick={() => console.log('Google Play clicked')}
            >
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">Get it on</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};