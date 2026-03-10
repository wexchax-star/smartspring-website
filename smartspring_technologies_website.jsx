import { Phone, MapPin, Droplets, Wrench, Tractor, Building2, CheckCircle2, MessageCircle, Drill, Mail } from "lucide-react";

/*
READY‑TO‑LAUNCH WEBSITE
This version includes real placeholder photos (Unsplash) suitable for boreholes, water drilling, irrigation and households.
You can replace any image later with your real project photos.
The site is fully ready for free hosting on Vercel.
*/

const services = [
  {
    icon: Drill,
    title: "Borehole Siting & Surveying",
    desc: "Professional site assessment to locate the best underground water source before drilling.",
  },
  {
    icon: Droplets,
    title: "Borehole Drilling",
    desc: "Reliable borehole drilling for households, farms, institutions and businesses.",
  },
  {
    icon: Tractor,
    title: "Irrigation Installation",
    desc: "Efficient irrigation systems for farms, gardens and agricultural production.",
  },
  {
    icon: Wrench,
    title: "Pump Installation",
    desc: "Complete pump systems, piping and water delivery infrastructure.",
  },
];

export default function SmartSpringWebsite() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HEADER */}
      <header className="border-b border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-5 flex justify-between items-center">
          <div>
            <div className="text-xl font-bold">SmartSpring Technologies</div>
            <div className="text-sm text-slate-400">Reliable Water Solutions</div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href="https://wa.me/263780477378"
            className="bg-green-500 px-4 py-2 rounded-xl font-semibold"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">

        <img
          src="https://images.unsplash.com/photo-1598515214211-89d3c73ae83b"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <h1 className="text-5xl font-black max-w-3xl">
            Borehole Drilling & Water Solutions
          </h1>

          <p className="mt-6 text-lg max-w-2xl text-slate-300">
            SmartSpring Technologies provides borehole siting, drilling,
            irrigation installation and water systems for households,
            farms and institutions.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="https://wa.me/263780477378"
              className="bg-green-500 px-6 py-3 rounded-xl font-semibold"
            >
              Chat on WhatsApp
            </a>

            <a
              href="#services"
              className="border border-white/20 px-6 py-3 rounded-xl"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>


      {/* CHIREDZI OFFER */}
      <section className="bg-blue-900 py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-4xl font-black">
              Special Offer for Chiredzi Residents
            </h2>

            <div className="text-6xl font-black text-yellow-400 mt-4">
              $690
            </div>

            <p className="mt-4 text-lg">
              40 meter borehole drilling package for households.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1624389992264-1e7a0b5d7a9a"
            className="rounded-2xl"
          />

        </div>
      </section>


      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-black">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-12">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div key={service.title} className="bg-white/5 p-6 rounded-2xl">

                <Icon className="h-8 w-8 text-yellow-400" />

                <h3 className="mt-4 font-bold">
                  {service.title}
                </h3>

                <p className="text-sm mt-2 text-slate-300">
                  {service.desc}
                </p>

              </div>
            );
          })}

        </div>

      </section>


      {/* PROJECTS */}
      <section id="projects" className="bg-slate-900 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-black">
            Our Work
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07e"
              className="rounded-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12"
              className="rounded-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1621789098267-3b7df9e8d3a0"
              className="rounded-2xl"
            />

          </div>

        </div>

      </section>


      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-black">
          About SmartSpring Technologies
        </h2>

        <p className="mt-6 text-lg text-slate-300 max-w-3xl">
          SmartSpring Technologies is dedicated to providing reliable
          water access through borehole drilling, irrigation systems
          and water infrastructure. Our goal is to help households,
          farmers and institutions secure sustainable water sources.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white/5 p-6 rounded-2xl">
            <CheckCircle2 className="text-green-400" />
            <p className="mt-3">Professional team</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl">
            <CheckCircle2 className="text-green-400" />
            <p className="mt-3">Modern drilling equipment</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl">
            <CheckCircle2 className="text-green-400" />
            <p className="mt-3">Trusted water solutions</p>
          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section id="contact" className="bg-slate-900 py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div>
            <h2 className="text-4xl font-black">
              Contact Us
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-3">
                <Phone /> 078 047 7378
              </div>

              <div className="flex items-center gap-3">
                <Phone /> 077 240 2208
              </div>

              <div className="flex items-center gap-3">
                <MapPin /> Chiredzi
              </div>

              <div className="flex items-center gap-3">
                <Mail /> info@smartspringtechnologies.com
              </div>

            </div>

          </div>


          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
            className="rounded-2xl"
          />

        </div>

      </section>


      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © {year} SmartSpring Technologies
      </footer>


      {/* WHATSAPP FLOAT BUTTON */}
      <a
        href="https://wa.me/263780477378"
        className="fixed bottom-6 right-6 bg-green-500 px-5 py-3 rounded-full flex items-center gap-2 font-semibold"
      >
        <MessageCircle /> WhatsApp
      </a>


    </div>
  );
}
