export const USP = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Dlaczego Asystent Telegram?
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground">
            <p className="leading-relaxed">
              Jesteś zmęczona ciągłym odbieraniem wiadomości i ustalaniem terminów? 
              Tracisz klientów, bo nie możesz odpowiedzieć na czas?
            </p>
            
            <p className="leading-relaxed text-foreground font-medium text-xl">
              Asystent Telegram to Twoja druga ja. Bot, który przyjmuje zapisy, gdy Ty jesteś zajęta, 
              a Ty otrzymujesz tylko jedno, przejrzyste powiadomienie.
            </p>
          </div>
          
          <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent/10 text-accent rounded-full font-semibold">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pracuje 24/7 dla Ciebie
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
