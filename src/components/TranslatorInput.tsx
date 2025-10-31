import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface TranslatorInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const TranslatorInput = ({ value, onChange, placeholder }: TranslatorInputProps) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "Enter text or numbers..."}
          className="w-full h-16 pl-12 pr-4 text-lg rounded-2xl border-2 border-border focus:border-primary transition-all duration-300 bg-card shadow-lg"
        />
      </div>
    </div>
  );
};

export default TranslatorInput;
