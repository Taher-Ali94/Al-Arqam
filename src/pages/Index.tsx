import { useState } from "react";
import Hero from "@/components/Hero";
import TranslatorInput from "@/components/TranslatorInput";
import TranslationResult from "@/components/TranslationResult";
import Footer from "@/components/Footer";
import { numberTranslations, NumberTranslation } from "@/data/translations";

const Index = () => {
  const [input, setInput] = useState("");
  const [translation, setTranslation] = useState<NumberTranslation | null>(null);

  const handleInputChange = (value: string) => {
    setInput(value);
    
    // Find translation - supports English number input
    const trimmedValue = value.trim();
    let found = numberTranslations.find(t => t.number === trimmedValue);
    
    // If not found by number, try finding by Arabic or Lisan text (reverse translation)
    if (!found && trimmedValue) {
      found = numberTranslations.find(t => 
        t.arabic === trimmedValue || 
        t.lisan === trimmedValue ||
        t.pronunciation.toLowerCase() === trimmedValue.toLowerCase() ||
        t.arabicTransliteration.toLowerCase() === trimmedValue.toLowerCase()
      );
    }
    
    setTranslation(found || null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Hero />
      
      <main className="flex-1 container mx-auto max-w-6xl px-4 py-12">
        <section className="mb-12">
          <TranslatorInput
            value={input}
            onChange={handleInputChange}
            placeholder="Type a number (1-100) or Arabic/Lisan text..."
          />
        </section>

        <section>
          <TranslationResult input={input} translation={translation} />
        </section>

        {!translation && input && (
          <div className="text-center mt-8 animate-fade-in">
            <p className="text-muted-foreground">
              Enter any number from 1 to 100 to see the translation!
            </p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
