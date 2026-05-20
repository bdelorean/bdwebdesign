import HeroInner from "../components/HeroInner";
import Heading from "../components/Heading";
import Subheading from "../components/Subheading";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";

function NotFound() {
  return (
    <main>
      <HeroInner>
        <div className="flex max-w-3xl flex-col gap-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary/60">
            404 pagina niet gevonden
          </p>
          <Heading
            text={
              <>
                Deze pagina bestaat <span>niet</span>
              </>
            }
          />
          <Subheading
            subheading={
              <>
                De pagina die je zoekt is mogelijk verplaatst, verwijderd of de
                link klopt niet helemaal.
              </>
            }
            className="max-w-2xl"
          />
          <div className="flex flex-col gap-5 md:flex-row">
            <PrimaryButton to="/" text="Terug naar home" />
            <SecondaryButton to="/contact" text="Neem contact op" />
          </div>
        </div>
      </HeroInner>
    </main>
  );
}

export default NotFound;
