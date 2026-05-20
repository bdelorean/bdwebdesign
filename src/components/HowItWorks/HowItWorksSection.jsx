import { useEffect } from "react";
import Title from "../Title";
import Step from "./Step";

function HowItWorksSection() {
  useEffect(() => {
    const elements = document.querySelectorAll(".how-it-works-mobile-reveal");

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative flex flex-col bg-primary/5 md:overflow-hidden md:p-24">
      <div className="how-it-works-mobile-reveal absolute inset-0 hidden bg-[url('/images/howitworks-bgsection.webp')] bg-cover bg-center bg-no-repeat md:block" />
      <div className="sticky top-0 h-screen overflow-hidden md:hidden">
        <img
          src="/images/howitworks-bgsection.webp"
          alt=""
          className="how-it-works-mobile-reveal h-full w-full object-cover object-right-top"
        />
      </div>
      <div className="shadow-2xl relative z-10 -mt-10 mx-5 rounded-t-[2rem] bg-gray-50/90 px-6 py-16 backdrop-blur-sm md:mt-0 md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-0 md:shadow-none">
        <Title title="Hoe het werkt?" />
        <section className="flex flex-col gap-8 md:gap-10">
          <Step
            number="01"
            title="Kennismaking"
            time="1 dag"
            text="We bespreken jouw business en wat je nodig hebt.
              Samen bepalen we hoe de website eruit gaat zien: welke pagina's nodig zijn,
              wat het doel is (bijvoorbeeld meer aanvragen krijgen of iets verkopen),
              wie jouw klanten zijn en welke stijl het beste bij je past:
              elegant, klassiek, modern of minimalistisch, met kleuren die bij jouw merk passen."
          />
          <Step
            number="02"
            title="Design en content"
            time="1-2 weken"
            text="Hier begint het creatieve deel. Ik doe research, werk de structuur uit en zet de content
              op een logische manier klaar. Daarna maak ik het design, zodat de website duidelijk
              en makkelijk te gebruiken is. In deze fase krijgt de website echt vorm."
          />
          <Step
            number="03"
            title="Feedback en verwerking"
            time="1 week"
            text="We spreken online of persoonlijk af en ik laat je het design zien.
              Jij geeft aan wat je mooi vindt en wat je graag anders wilt.
              Daarna pas ik alles aan tot het helemaal goed voelt."
          />
          <Step
            number="04"
            title="Realisatie"
            time="1-2 weken"
            text="Als het design is goedgekeurd, ga ik alles bouwen en klaarzetten voor de
              lancering. Ik check ook of alles goed werkt op desktop en mobiel.
              Daarna zetten we de website online en is hij klaar om bezoekers te ontvangen."
          />
        </section>
      </div>
    </div>
  );
}

export default HowItWorksSection;
