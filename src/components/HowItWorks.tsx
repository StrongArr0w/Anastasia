const steps = [
  {
    number: "01",
    title: "Skontaktuj się ze mną",
    description: "Napisz do mnie i wybierz pakiet, który najbardziej Ci odpowiada.",
  },
  {
    number: "02",
    title: "Prześlij dane",
    description: "Wyślij listę swoich usług, ceny i grafik pracy.",
  },
  {
    number: "03",
    title: "Otrzymaj link",
    description: "Dostaniesz unikalny link do swojego bota rejestracyjnego.",
  },
  {
    number: "04",
    title: "Dodaj do bio",
    description: "Wklej link do bio na Instagramie i ciesz się wolnym czasem!",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Jak to działa? To proste!
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12">
          Zacznij w 4 prostych krokach
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-accent to-accent/30" />
              )}
              
              <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-br from-accent to-accent/60 bg-clip-text text-transparent mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-block bg-secondary rounded-2xl p-8 max-w-3xl">
            <p className="text-lg leading-relaxed">
              💡 <span className="font-semibold">Bonus:</span> Po uruchomieniu otrzymasz krótką instrukcję wideo, 
              jak najlepiej wykorzystać swojego bota i promować go wśród klientów.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
