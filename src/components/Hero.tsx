import { Button } from "@/components/ui/button";
import heroImage from "@/assets/photo_2026-01-06 18.28.11.jpeg";

export const Hero = () => {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Twój asystent w Telegramie.{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Zapisuje klientów, gdy Ty śpisz.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Osobisty bot do rejestracji online. Działa 24/7, zero prowizji od rezerwacji.
              Oszczędza godziny każdego tygodnia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="hero"
                size="lg"
                asChild
                className="text-lg"
              >
                <a
                  href="https://t.me/umow_sie_anastazja_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Przetestuj za darmo
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                Jak to działa?
              </Button>
            </div>
          </div>

          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl rounded-full" />
            <img
              src={heroImage}
              alt="Telegram bot dla salonów piękności"
              className="relative rounded-2xl shadow-card w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
