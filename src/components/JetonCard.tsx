import { Button } from "@/components/ui/button";
import { CreditCard, Shield, Settings, Pause } from "lucide-react";

export const JetonCard = () => {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-jeton-pink/10 to-jeton-orange/10 rounded-full px-4 py-2">
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Jeton Card</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold">
                Contactless payments? Sure. Spending limits? Check. Card freezing? Also check.
              </h2>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">
                Jeton Card: Your Go-To for Every Purchase
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-surface border border-border">
                  <div className="w-10 h-10 bg-gradient-to-r from-jeton-pink/20 to-jeton-orange/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">Secure</span>
                </div>

                <div className="flex items-center space-x-3 p-4 rounded-lg bg-surface border border-border">
                  <div className="w-10 h-10 bg-gradient-to-r from-jeton-pink/20 to-jeton-orange/20 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">Control</span>
                </div>

                <div className="flex items-center space-x-3 p-4 rounded-lg bg-surface border border-border">
                  <div className="w-10 h-10 bg-gradient-to-r from-jeton-pink/20 to-jeton-orange/20 rounded-lg flex items-center justify-center">
                    <Pause className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">Freeze</span>
                </div>
              </div>
            </div>

            <Button 
              variant="gradient" 
              size="lg"
              onClick={() => console.log('Learn more clicked')}
            >
              Learn more
            </Button>
          </div>

          {/* Right Content - Card Visualization */}
          <div className="relative flex justify-center items-center">
            <div className="relative">
              {/* Main Card */}
              <div className="card-3d w-80 h-48 bg-gradient-to-br from-jeton-pink to-jeton-orange rounded-2xl shadow-2xl p-6 text-white">
                <div className="flex justify-between items-start mb-8">
                  <div className="space-y-1">
                    <div className="text-sm opacity-80">Balance</div>
                    <div className="text-2xl font-bold">€2,459.00</div>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="text-sm opacity-80">Card Number</div>
                    <div className="font-mono">•••• •••• •••• 1234</div>
                  </div>
                  <div className="text-xl font-bold">Jeton</div>
                </div>
              </div>

              {/* Secondary Card (Behind) */}
              <div className="absolute -top-4 -right-4 w-80 h-48 bg-gradient-to-br from-jeton-orange to-jeton-coral rounded-2xl shadow-xl opacity-60 -z-10" />

              {/* Floating Payment Icons */}
              <div className="absolute -top-8 -left-8 w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center float-animation">
                <span className="text-2xl">💳</span>
              </div>
              
              <div className="absolute -bottom-8 -right-8 w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center float-animation" style={{ animationDelay: '1s' }}>
                <span className="text-xl">📱</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};