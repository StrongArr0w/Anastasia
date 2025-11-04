import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "START",
    price: "247 zł",
    monthly: "29 zł/mc",
    description: "Idealny na start",
    features: [
      "1 usługa",
      "Podstawowy grafik",
      "Powiadomienia w Telegram",
      "Wsparcie email",
    ],
    highlighted: false,
  },
  {
    name: "PRO",
    price: "497 zł",
    monthly: "69 zł/mc",
    description: "Najpopularniejszy",
    features: [
      "Nielimitowane usługi",
      "Elastyczny grafik",
      "Przypomnienia",
      "Lista oczekujących",
      "Płatność zaliczkowa",
      "Priorytetowe wsparcie",
    ],
    highlighted: true,
  },
  {
    name: "SALON",
    price: "997 zł",
    monthly: "149 zł/mc",
    description: "Dla salonu",
    features: [
      "Dla 5 masterów",
      "Wspólny kalendarz",
      "Branding salonu",
      "Zaawansowana analityka",
      "Priorytetowe wsparcie",
      "Dedykowany manager",
    ],
    highlighted: false,
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Wybierz pakiet dla siebie
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12">
          Bez ukrytych kosztów. Anuluj w każdej chwili.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-3xl p-8 shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-2 ${
                plan.highlighted ? "ring-2 ring-accent scale-105" : ""
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-1 rounded-full text-sm font-semibold">
                  Najlepszy wybór
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                </div>
                <div className="text-lg font-semibold text-accent">{plan.monthly}</div>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.highlighted ? "accent" : "outline"}
                className="w-full"
                size="lg"
              >
                Zamów
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
