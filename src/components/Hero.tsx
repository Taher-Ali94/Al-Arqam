import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import backgroundText from "@/assets/background-text.jpeg";

const Hero = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-primary/5 py-12 px-4">
      {/* Background text image */}
      <div 
        className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-[0.03]"
        style={{ backgroundImage: `url(${backgroundText})` }}
      ></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary-light))_0%,transparent_50%)] opacity-20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--secondary))_0%,transparent_50%)] opacity-20"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-block">
            <h1 className="text-5xl md:text-6xl font-bold mb-2 gradient-text">
              Al-Arqam
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Letter & Number Translator
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto mt-6">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Welcome to Al-Arqam — where numbers speak more than one language!
              Here, learners discover counting not just in English, but also in
              <span className="font-lisan text-primary font-semibold"> Lisan Adwat</span> and
              <span className="font-arabic text-accent-blue font-semibold"> Arabic</span> —
              reminding us that learning numbers connects us to our language and heritage.
            </p>
          </div>

          <div className="mt-8">
            <Link to="/reference">
              <Button 
                size="lg" 
                variant="default"
                className="gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <BookOpen className="w-5 h-5" />
                View Complete Reference Table
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-accent-blue/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent-pink/20 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-accent-yellow/20 rounded-full blur-xl"></div>
    </header>
  );
};

export default Hero;
