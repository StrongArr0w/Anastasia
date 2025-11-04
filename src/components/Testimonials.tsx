const testimonials = [
  {
    name: "Anna Kowalska",
    role: "Stylistka paznokci, Warszawa",
    content: "Bot działa rewelacyjnie! Liczba 'no-show' spadła praktycznie do zera, a ja wreszcie mogę skupić się na klientce, a nie na telefonie.",
    avatar: "👩‍🦰",
  },
  {
    name: "Maria Nowak",
    role: "Salon Beauty Studio, Kraków",
    content: "Najlepsza inwestycja w tym roku. Klientki zapisują się same, a my mamy pełny przegląd terminów. Nie wyobrażam sobie teraz pracy bez tego.",
    avatar: "👱‍♀️",
  },
  {
    name: "Karolina Wiśniewska",
    role: "Manicure & Spa, Wrocław",
    content: "Wreszcie mam czas dla siebie! Bot pracuje w nocy, w weekend, zawsze. Zero stresu z umawianiem. Polecam każdej masterowi!",
    avatar: "👩",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Co mówią mistrzynie?
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12">
          Dołącz do grona zadowolonych masterów
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="text-5xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-accent"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
