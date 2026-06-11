import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-orange-50 -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-300/30 blur-3xl rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-200/30 blur-3xl rounded-full" />

      <div className="container-custom grid md:grid-cols-2 gap-12 items-center py-20">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-textMain">
            Custom Light Boards That Make Your{" "}
            <span className="text-primary text-glow">Brand Shine</span>
          </h1>

          <p className="mt-6 text-lg text-textMuted leading-8 max-w-xl">
            We design beautiful LED name boards, shop boards, birthday boards,
            wedding boards, and personalized glowing boards for every special
            moment.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/gallery"
              className="bg-gradient-to-r from-primaryContainer to-secondaryContainer text-primary px-8 py-4 rounded-xl font-bold hover:shadow-glow transition"
            >
              View Gallery
            </Link>

            <Link
              to="/contact"
              className="bg-white border-2 border-primaryContainer text-primary px-8 py-4 rounded-xl font-bold hover:bg-yellow-50 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-yellow-300/30 blur-3xl rounded-3xl" />
          <div className="relative glass-card rounded-3xl p-5 shadow-soft">
            <div className="h-[360px] rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-4xl font-extrabold text-primary text-glow">
                  Mali Creation
                </h2>
                <p className="mt-3 text-textMuted">Custom LED Light Board</p>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 bg-white/90 p-4 rounded-xl shadow-soft">
              <p className="text-sm text-primary font-semibold">
                Featured Work
              </p>
              <p className="font-bold text-textMain">Custom LED Board</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;