const stats = [
  "Custom Designs",
  "Happy Customers",
  "Creative Boards",
  "Islandwide Service",
];

const creations = [
  "Shop boards",
  "Name boards",
  "Birthday boards",
  "Wedding boards",
  "Business sign boards",
  "Room decor lights",
];

const About = () => {
  return (
    <div className="bg-background">
      <section className="section-padding bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="container-custom grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <p className="font-bold text-secondary">About us</p>
            <h1 className="mt-2 text-4xl font-extrabold text-textMain md:text-5xl">
              About Mali Creation
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-textMuted">
              Mali Creation is a custom light board and creative design
              business that helps customers create eye-catching LED boards for
              shops, events, rooms, gifts, and brands.
            </p>
          </div>

          <div className="rounded-[2rem] border border-yellow-100 bg-white p-6 shadow-soft">
            <div className="rounded-3xl bg-gradient-to-br from-yellow-100 via-white to-orange-100 px-6 py-14 text-center shadow-glow">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-secondary">
                Sri Lankan custom LED boards
              </p>
              <p className="mt-4 text-4xl font-extrabold text-primary text-glow">
                Creative lights for special moments
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-bold text-secondary">Our story</p>
            <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
              Built around personal ideas
            </h2>
          </div>
          <p className="leading-8 text-textMuted">
            Mali Creation started with a simple goal: make custom light boards
            feel beautiful, personal, and affordable. Customers bring a name,
            logo, phrase, color idea, or event theme, and we help shape it into
            a glowing board that suits the place and occasion. Every design is
            handled with care, from the first message to the final finish.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-yellow-100 bg-yellow-50/70 p-8 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
              Mission
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-textMain">
              To create beautiful, affordable, and high-quality light boards for
              every customer idea.
            </h2>
          </div>

          <div className="rounded-3xl border border-yellow-100 bg-orange-50/70 p-8 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
              Vision
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-textMain">
              To become a trusted creative light board brand in Sri Lanka.
            </h2>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat}
                className="rounded-3xl border border-yellow-100 bg-white p-6 text-center shadow-soft"
              >
                <p className="text-4xl font-extrabold text-primary">
                  {index === 3 ? "LK" : `${index + 1}+`}
                </p>
                <p className="mt-2 font-bold text-textMain">{stat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="font-bold text-secondary">What we create</p>
            <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
              Boards for shops, homes, events, and brands
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {creations.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-yellow-100 bg-yellow-50/60 p-5 font-bold text-textMain"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
