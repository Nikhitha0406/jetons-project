import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUpDown, TrendingUp } from "lucide-react";
import { useState } from "react";

export const JetonExchange = () => {
  const [fromAmount, setFromAmount] = useState("1000");
  const [toAmount, setToAmount] = useState("1086.50");

  return (
    <section className="py-24 bg-gradient-to-br from-surface to-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-jeton-pink/10 to-jeton-orange/10 rounded-full px-4 py-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Exchange</span>
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold">
                Convert fiat cash easily.
              </h2>
            </div>

            <p className="text-sm text-muted-foreground">
              *The displayed conversion rates and fees may vary during the currency exchange process, 
              and the rates shown were last updated at 19:59 on 03.09.2025.
            </p>
          </div>

          {/* Right Content - Exchange Widget */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-8 border border-white/20">
              {/* From Currency */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">From</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      €
                    </div>
                    <span className="font-medium">EUR</span>
                  </div>
                </div>
                <Input
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="text-2xl font-bold border-0 bg-transparent p-0 focus:ring-0"
                  placeholder="0.00"
                />
              </div>

              {/* Exchange Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-jeton-pink to-jeton-orange rounded-full flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform">
                  <ArrowUpDown className="w-5 h-5" />
                </div>
              </div>

              {/* To Currency */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">To</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      $
                    </div>
                    <span className="font-medium">USD</span>
                  </div>
                </div>
                <Input
                  value={toAmount}
                  onChange={(e) => setToAmount(e.target.value)}
                  className="text-2xl font-bold border-0 bg-transparent p-0 focus:ring-0"
                  placeholder="0.00"
                />
              </div>

              {/* Exchange Rate Info */}
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Exchange rate</span>
                  <span>1 EUR = 1.0865 USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Fee</span>
                  <span>€0.00</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-semibold text-foreground">
                  <span>Total to convert</span>
                  <span>${toAmount}</span>
                </div>
              </div>

              {/* Exchange Button */}
              <Button 
                variant="gradient" 
                size="lg" 
                className="w-full mt-6"
                onClick={() => console.log('Exchange Now clicked')}
              >
                Exchange Now
              </Button>
            </div>

            {/* Floating Rate Cards */}
            <div className="absolute -top-4 -left-4 glass-effect rounded-lg p-3 border border-white/20">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-4 h-4 bg-red-500 rounded-full" />
                <span className="font-medium">GBP</span>
                <span className="text-green-500">+0.12%</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 glass-effect rounded-lg p-3 border border-white/20">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-4 h-4 bg-yellow-500 rounded-full" />
                <span className="font-medium">JPY</span>
                <span className="text-red-500">-0.08%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};