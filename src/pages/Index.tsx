import { useEffect } from "react";
import { JetonNavigation } from "@/components/JetonNavigation";
import { JetonHero } from "@/components/JetonHero";
import { JetonFeatures } from "@/components/JetonFeatures";
import { JetonCard } from "@/components/JetonCard";
import { JetonExchange } from "@/components/JetonExchange";
import { JetonCTA } from "@/components/JetonCTA";

const Index = () => {
  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    }, observerOptions);

    // Observe all scroll-reveal elements
    const scrollElements = document.querySelectorAll(".scroll-reveal");
    scrollElements.forEach((el) => observer.observe(el));

    // Cleanup
    return () => {
      scrollElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <JetonNavigation />
      <JetonHero />
      <JetonFeatures />
      <JetonCard />
      <JetonExchange />
      <JetonCTA />
    </div>
  );
};

export default Index;
