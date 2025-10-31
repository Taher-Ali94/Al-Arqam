import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { numberTranslations } from "@/data/translations";
import Footer from "@/components/Footer";

const Reference = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-gradient-to-br from-primary/5 via-background to-accent-blue/5">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Translator
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent-blue to-accent-cyan bg-clip-text text-transparent">
                Complete Reference Table
              </h1>
              <p className="text-muted-foreground mt-1">
                Numbers 1-100 with translations and mathematical properties
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Table */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="rounded-lg border border-border/40 bg-card overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary/5 hover:bg-primary/5">
                  <TableHead className="w-16 text-center font-bold">No.</TableHead>
                  <TableHead className="font-bold">Lisan Adwat</TableHead>
                  <TableHead className="font-bold">Pronunciation</TableHead>
                  <TableHead className="font-bold">Arabic</TableHead>
                  <TableHead className="font-bold">Transliteration</TableHead>
                  <TableHead className="font-bold min-w-[250px]">Special Properties</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {numberTranslations.map((item, index) => (
                  <TableRow 
                    key={item.number}
                    className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}
                  >
                    <TableCell className="text-center font-semibold text-primary">
                      {item.number}
                    </TableCell>
                    <TableCell className="font-lisan text-lg" dir="rtl">
                      {item.lisan}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.pronunciation}
                    </TableCell>
                    <TableCell className="font-arabic text-lg" dir="rtl">
                      {item.arabic}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.arabicTransliteration}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.properties || "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Reference;
