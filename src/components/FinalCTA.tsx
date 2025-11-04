import { Button } from "@/components/ui/button";

export const FinalCTA = () => {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="bg-card rounded-3xl p-12 shadow-card">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Zacznij oszczędzać swój czas już dziś!
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Wybierz pakiet, a ja skontaktuję się z Tobą w ciągu 24 godzin, aby omówić szczegóły.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={scrollToPricing}
              className="text-lg"
            >
              Wybierz pakiet i zamów!
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.location.href = "mailto:kontakt@example.com"}
            >
              Skontaktuj się ze mną
            </Button>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Bez zobowiązań • Anuluj w każdej chwili
          </div>
        </div>
      </div>
    </section>
  );
};
