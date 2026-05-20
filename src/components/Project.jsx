import Badge from "./Badge";
import Title from "./Title";
import Text from "./Text";
import ServicesList from "./ServicesList";
import VisitWebsiteButton from "./VisitWebsiteButton";

function Project({
  image,
  imageAlt,
  badge,
  title,
  text,
  services,
  websiteUrl,
  className = "",
  imageClassName = "",
  contentClassName = "",
  reverse = false,
}) {
  return (
    <section
      className={`relative flex flex-col items-center gap-0 px-0 py-0 md:gap-24 md:p-24 ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      } ${className}`}
    >
      <div className="sticky top-0 h-screen w-full md:static md:h-auto md:w-1/2 flex justify-center">
        <div className="reveal-up h-full w-full cursor-pointer overflow-hidden md:h-auto md:rounded-2xl md:shadow-[-10px_-10px_0_#F1F5F9,0_4px_4px_rgba(0,0,0,0.25)]">
          <img
            src={image}
            alt={imageAlt}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.08] md:h-auto ${imageClassName}`}
          />
        </div>
      </div>

      <div
        className={`shadow-2xl relative z-10 -mt-10 mx-5 flex w-[calc(100%-2.5rem)] flex-col items-start gap-4 rounded-t-[2rem] bg-gray-50/90 px-6 py-16 backdrop-blur-sm md:mt-0 md:mx-0 md:w-1/2 md:gap-5 md:rounded-none md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-0 ${contentClassName}`}
      >
        <Badge text={badge} />
        <Title title={title} />
        <Text text={text} />
        <ServicesList services={services} />
        <VisitWebsiteButton href={websiteUrl} className="mt-2 md:mt-0" />
      </div>
    </section>
  );
}

export default Project;
