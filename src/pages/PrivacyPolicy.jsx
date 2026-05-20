import HeroInner from "../components/HeroInner";
import Heading from "../components/Heading";
import Subheading from "../components/Subheading";
import Title from "../components/Title";

const sections = [
  {
    title: "Welke gegevens we verwerken",
    content:
      "Wanneer je contact met ons opneemt via het contactformulier, e-mail of WhatsApp, kunnen we gegevens verwerken zoals je naam, e-mailadres, telefoonnummer, bedrijfsnaam en de inhoud van je bericht.",
  },
  {
    title: "Waarom we deze gegevens gebruiken",
    content:
      "We gebruiken deze gegevens om contact met je op te nemen, vragen te beantwoorden, offertes of samenwerkingen voor te bereiden en onze dienstverlening uit te voeren.",
  },
  {
    title: "Google Analytics",
    content:
      "Deze website gebruikt Google Analytics 4 om inzicht te krijgen in het gebruik van de website. Analytics wordt alleen geactiveerd nadat je toestemming hebt gegeven voor statistische cookies via de cookiebanner.",
  },
  {
    title: "Bewaartermijn",
    content:
      "We bewaren persoonsgegevens niet langer dan nodig is voor het doel waarvoor ze zijn verzameld, tenzij een wettelijke verplichting ons verplicht om gegevens langer te bewaren.",
  },
  {
    title: "Delen met derden",
    content:
      "We delen persoonsgegevens alleen met derde partijen wanneer dit nodig is voor onze dienstverlening, bijvoorbeeld voor websiteformulieren, analytics of hosting, en alleen wanneer daar een geldige grondslag voor is.",
  },
  {
    title: "Jouw rechten",
    content:
      "Je hebt het recht om je persoonsgegevens in te zien, te corrigeren of te laten verwijderen. Ook kun je bezwaar maken tegen verwerking of eerder gegeven toestemming intrekken.",
  },
  {
    title: "Contact",
    content:
      "Voor vragen over privacy of verzoeken rondom persoonsgegevens kun je contact opnemen via info@bdwebdesignstudio.nl.",
  },
];

function PrivacyPolicy() {
  return (
    <main>
      <HeroInner>
        <div className="flex max-w-3xl flex-col gap-8">
          <Heading
            text={
              <>
                Privacy <span>Policy</span>
              </>
            }
          />
          <Subheading
            subheading={
              <>
                Op deze pagina lees je welke persoonsgegevens BD Webdesign
                verwerkt, waarom we dat doen en welke rechten je hebt.
              </>
            }
            className="max-w-3xl"
          />
        </div>
      </HeroInner>

      <section className="px-6 py-16 md:px-24 md:py-20">
        <div className="mx-auto flex max-w-4xl flex-col gap-10">
          <div className="bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] md:p-10">
            <div className="flex flex-col gap-8">
              {sections.map((section) => (
                <div key={section.title} className="flex flex-col gap-3">
                  <Title title={section.title} className="text-2xl md:text-3xl" />
                  <p className="leading-8 text-slate-600">{section.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PrivacyPolicy;
