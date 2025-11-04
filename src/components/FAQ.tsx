import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "A jeśli moi klienci nie radzą sobie z technologią?",
    answer: "Interfejs bota jest niezwykle prosty. To tylko wybór usługi i terminu z kalendarza. Prostsze niż rejestracja przez Booksy! Twoi klienci bez problemu sobie poradzą.",
  },
  {
    question: "Czy konfiguracja jest skomplikowana?",
    answer: "Wcale nie! Wyślij mi swoje dane (usługi, ceny, grafik), a ja wszystko skonfiguruję za Ciebie. Otrzymasz gotowy produkt, który od razu możesz zacząć używać.",
  },
  {
    question: "Nie mam wielu klientów. Czy to dla mnie?",
    answer: "Tak! Dla Ciebie jest pakiet START. Zapewni, że nie stracisz ani jednego, cennego klienta. Plus bot pomoże Ci wyglądać bardziej profesjonalnie.",
  },
  {
    question: "Co jeśli będę chciała zmienić grafik lub usługi?",
    answer: "Możesz to zrobić w każdej chwili! Wystarczy napisać do mnie, a ja zaktualizuję wszystko w ciągu kilku godzin. To jest Twój bot, więc masz pełną kontrolę.",
  },
  {
    question: "Czy mogę anulować subskrypcję?",
    answer: "Oczywiście! Nie ma żadnych umów długoterminowych. Możesz anulować w każdej chwili, wystarczy powiadomić mnie z miesięcznym wyprzedzeniem.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Często zadawane pytania
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-12">
          Masz pytania? Mamy odpowiedzi!
        </p>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card rounded-xl px-6 shadow-soft border-none"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
