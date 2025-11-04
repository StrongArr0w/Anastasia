const benefits = [
  {
    icon: "📱",
    title: "Pracuje w znanym Telegramie",
    description: "Nie musisz uczyć się nowych aplikacji. Wszystko dzieje się w miejscu, które znasz.",
  },
  {
    icon: "⏰",
    title: "Rejestracja 24/7",
    description: "Klienci zapisują się samodzielnie, nawet w nocy lub w święta. Nie tracisz żadnej prośby o rezerwację.",
  },
  {
    icon: "💰",
    title: "Zero prowizji",
    description: "Żadnych ukrytych opłat ani procenta od każdej rezerwacji. Tania, miesięczna abonament.",
  },
  {
    icon: "😌",
    title: "Mniej \"no-show\"",
    description: "Automatyczne przypomnienia dla klientów zmniejszają liczbę zapominalskich.",
  },
];

export const Benefits = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Zyskaj swój czas i spokój z Asystentem Telegram
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
          Wszystko czego potrzebujesz, aby zarządzać rezerwacjami bez wysiłku
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
