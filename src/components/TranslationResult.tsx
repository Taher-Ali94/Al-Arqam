import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Volume2 } from "lucide-react";
import { NumberTranslation, getNumberProperties } from "@/data/translations";

interface TranslationResultProps {
  input: string;
  translation: NumberTranslation | null;
}

const TranslationResult = ({ input, translation }: TranslationResultProps) => {
  if (!translation) {
    return null;
  }

  const numValue = parseInt(input);
  const properties = !isNaN(numValue) ? getNumberProperties(numValue) : null;

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Arabic Translation */}
        <Card className="p-6 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 border-2 border-accent-blue/20 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-accent-blue">Arabic</h3>
            <button
              onClick={() => handleSpeak(translation.arabicTransliteration)}
              className="p-2 rounded-full hover:bg-accent-blue/20 transition-colors"
              aria-label="Pronounce Arabic"
            >
              <Volume2 className="w-5 h-5 text-accent-blue" />
            </button>
          </div>
          <div className="text-center">
            <p className="font-arabic text-5xl mb-3 text-foreground" dir="rtl">
              {translation.arabic}
            </p>
            <p className="text-sm text-muted-foreground">
              {translation.arabicTransliteration}
            </p>
          </div>
        </Card>

        {/* Lisan Adwat Translation */}
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-primary">Lisan Adwat</h3>
            <button
              onClick={() => handleSpeak(translation.pronunciation)}
              className="p-2 rounded-full hover:bg-primary/20 transition-colors"
              aria-label="Pronounce Lisan Adwat"
            >
              <Volume2 className="w-5 h-5 text-primary" />
            </button>
          </div>
          <div className="text-center">
            <p className="font-lisan text-5xl mb-3 text-foreground" dir="rtl">
              {translation.lisan}
            </p>
            <p className="text-sm text-muted-foreground">
              {translation.pronunciation}
            </p>
          </div>
        </Card>
      </div>

      {/* Number Properties */}
      {properties && (
        <Card className="p-6 bg-gradient-to-br from-accent-yellow/10 to-accent-pink/10 border-2 border-accent-yellow/20">
          <h3 className="text-lg font-semibold mb-4 text-center">Number Properties</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {properties.isPrime && (
              <Badge variant="default" className="px-4 py-2 text-sm bg-accent-cyan text-white">
                Prime Number
              </Badge>
            )}
            {properties.isSquare && (
              <Badge variant="default" className="px-4 py-2 text-sm bg-accent-yellow text-white">
                Perfect Square
              </Badge>
            )}
            {properties.isRoot && (
              <Badge variant="default" className="px-4 py-2 text-sm bg-accent-pink text-white">
                Square Root
              </Badge>
            )}
            {!properties.isPrime && !properties.isSquare && (
              <Badge variant="outline" className="px-4 py-2 text-sm">
                Composite Number
              </Badge>
            )}
          </div>
        </Card>
      )}

      {/* Special Properties */}
      {translation.properties && (
        <Card className="p-6 mt-6 bg-gradient-to-br from-primary/5 to-accent-blue/5 border-2 border-primary/20">
          <h3 className="text-lg font-semibold mb-3 text-center text-primary">Special Properties</h3>
          <p className="text-sm text-muted-foreground text-center leading-relaxed">
            {translation.properties}
          </p>
        </Card>
      )}
    </div>
  );
};

export default TranslationResult;
