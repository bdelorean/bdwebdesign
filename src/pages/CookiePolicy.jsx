import HeroInner from "../components/HeroInner";
import Heading from "../components/Heading";
import Subheading from "../components/Subheading";
import Title from "../components/Title";

const sections = [
  {
    title: "Wat zijn cookies",
    content:
      "Cookies zijn kleine tekstbestanden die op je apparaat worden geplaatst om de website goed te laten werken, voorkeuren te onthouden en inzicht te geven in het gebruik van de website.",
  },
  {
    title: "Welke cookies we gebruiken",
    content:
      "BD Webdesign gebruikt noodzakelijke cookies voor de werking van de website en, na toestemming, statistische cookies via Google Analytics 4.",
  },
  {
    title: "Toestemming beheren",
    content:
      "Via de cookiebanner kun je cookies accepteren of weigeren. Op deze pagina kun je je toestemming ook later opnieuw bekijken of intrekken.",
  },
];

function CookiePolicy() {
  return (
    <main>
      <HeroInner>
        <div className="flex max-w-3xl flex-col gap-8">
          <Heading
            text={
              <>
                Cookie <span>Policy</span>
              </>
            }
          />
          <Subheading
            subheading={
              <>
                Hier lees je welke cookies op deze website gebruikt worden en
                hoe je jouw toestemming kunt beheren.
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

              <div className="flex flex-col gap-3">
                <Title title="Cookieverklaring" className="text-2xl md:text-3xl" />
                <p className="leading-8 text-slate-600">
                  Op dit moment gebruikt deze website geen actieve cookiebanner
                  of extern consentplatform. Als er later analytische of andere
                  niet-noodzakelijke cookies worden toegevoegd, wordt deze
                  pagina daarop aangepast.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CookiePolicy;
