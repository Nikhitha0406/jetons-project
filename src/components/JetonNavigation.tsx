import { Button } from "@/components/ui/button";
import { ChevronDown, Globe } from "lucide-react";

export const JetonNavigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-white">Jeton</h1>
        </div>

        {/* Center Navigation - Hidden on mobile */}
        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex items-center space-x-6 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
            <button 
              className="flex items-center space-x-1 text-white hover:text-white/80 transition-colors cursor-pointer"
              onClick={() => console.log('Personal clicked')}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Personal</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <button 
              className="text-white/70 hover:text-white transition-colors text-sm font-medium cursor-pointer"
              onClick={() => console.log('Business clicked')}
            >
              Business
            </button>
            <button 
              className="text-white/70 hover:text-white transition-colors text-sm font-medium cursor-pointer"
              onClick={() => console.log('Company clicked')}
            >
              Company
            </button>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          <button 
            className="hidden md:flex items-center space-x-2 text-white hover:text-white/80 transition-colors cursor-pointer"
            onClick={() => console.log('Language selector clicked')}
          >
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium">EN</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10"
              onClick={() => console.log('Log in clicked')}
            >
              Log in
            </Button>
            <Button 
              variant="hero" 
              size="sm"
              onClick={() => console.log('Sign up clicked')}
            >
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};