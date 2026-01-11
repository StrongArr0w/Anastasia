import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const plans = [
  {
    name: "START",
    price: "490 zł",
    monthly: "29 zł/mc",
    description: "Idealny na start",
    included: [
      "3 stałe usługi",
      "Stały grafik pracy",
      "Powiadomienie o nowych zapisach",
      "Anulowanie wizyty",
    ],
    excluded: [
      "Przypomnienia dla klientów",
      "Integracja z kalendarzem",
      "Lista oczekujących",
      "Przedpłata",
      "Wybór języka",
      "Wsparcie techniczne",
    ],
    highlighted: false,
  },
  {
    name: "PRO",
    price: "990 zł",
    monthly: "69 zł/mc",
    description: "Najpopularniejszy",
    included: [
      "Nielimitowana liczba usług",
      "Grafik pracy",
      "Powiadomienie o nowych zapisach",
      "Subskrypcja wolnych okienek",
      "Przypomnienia dla klientów",
      "Integracja z kalendarzem",
      "Wybór języka",
    ],
    excluded: [
      "Przedpłata",
      "Dodanie stylisty",
      "Analityka",
      "Wsparcie techniczne",
      "Branding",
    ],
    highlighted: true,
  },
  {
    name: "SALON",
    price: "1490 zł",
    monthly: "149 zł/mc",
    description: "Dla salonu",
    included: [
      "Do 5 stylistów w jednym bocie",
      "Nielimitowana liczba usług",
      "Personalny grafik pracy",
      "Powiadomienie o nowych zapisach",
      "Anulowanie wizyty",
      "Subskrypcja wolnych okienek",
      "Przypomnienia dla klientów",
      "Integracja z kalendarzem",
      "Wybór języka",
      "Przedpłata",
      "Analityka",
      "Wsparcie techniczne",
      "Branding",
    ],
    excluded: [],
    highlighted: false,
  },
];

export const Pricing = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const openOrderForm = (planName: string) => {
    setSelectedPlan(planName);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Zamówienie: ${selectedPlan ?? "Pakiet"}`);
    const body = encodeURIComponent(`Imię i nazwisko: ${fullName}\nTelefon: ${phone}\nEmail: ${email}\nPakiet: ${selectedPlan ?? ""}`);
    window.location.href = `mailto:nastysikoko@gmail.com?subject=${subject}&body=${body}`;
  };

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

              <ul className="space-y-3 mb-6">
                {plan.included.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.excluded.length > 0 && (
                <div className="mb-8">
                  <div className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Niedostępne w tym pakiecie</div>
                  <ul className="space-y-3">
                    {plan.excluded.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                        <span className="mt-1 w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                variant={plan.highlighted ? "accent" : "outline"}
                className="w-full"
                size="lg"
                onClick={() => openOrderForm(plan.name)}
              >
                Zamów
              </Button>
            </div>
          ))}
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Zostaw zgłoszenie {selectedPlan ? `— ${selectedPlan}` : ""}</DialogTitle>
            </DialogHeader>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="fullName">Imię i nazwisko</Label>
                <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Jan Kowalski" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Numer telefonu</Label>
                <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+48 600 000 000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="jan.kowalski@example.com" />
              </div>
              <DialogFooter>
                <Button type="submit" variant="accent">Wyślij zgłoszenie</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
