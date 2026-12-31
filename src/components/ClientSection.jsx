
"use client";

const stats = [
  { value: "Ex-Servicemen Led", label: "Management & Training Team", icon: "🛡️" },
  { value: "24×7 Operations", label: "On-Duty Security Monitoring", icon: "⏱️" },
  { value: "Verified Personnel", label: "Multi-Level Background Checks", icon: "✓" },
  { value: "Residential & Commercial", label: "Security Coverage Areas", icon: "🏢" },
  { value: "Jaipur Based Team", label: "Local Rapid Response Support", icon: "📍" },
];

// Actual client identities are intentionally not guessed. Confirm names before adding named alt text.
const clients = [
  { name: "Client 01", image: "/images/client%20logo/client01.png" },
  { name: "Client 02", image: "/images/client%20logo/client02.png" },
  { name: "Client 03", image: "/images/client%20logo/client03.png" },
  { name: "Client 04", image: "/images/client%20logo/client04.png" },
  { name: "Client 05", image: "/images/client%20logo/client05.png" },
  { name: "Client 06", image: "/images/client%20logo/client06.png" },
  { name: "Client 07", image: "/images/client%20logo/client07.png" },
  { name: "Client 08", image: "/images/client%20logo/client08.png" },
  { name: "Client 09", image: "/images/client%20logo/client09.png" },
  { name: "Client 10", image: "/images/client%20logo/client10.png" },
];

export default function ClientSection() {
  return (
    <section className="bg-gray-100">

      {/* DARK INTRO SECTION */}
      <div className="relative overflow-hidden bg-[#1c1c1c] py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">

          <p className="text-yellow-400 text-sm font-bold tracking-[3px] uppercase">
            THE RAKSHAK STANDARD
          </p>

          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold uppercase text-white">
            Trusted Security Partner
          </h2>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-yellow-400 rounded-full" />

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">
            Rakshak Command Security Services follows disciplined processes
            and professional standards to deliver reliable security solutions.
          </p>

        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="py-16 md:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-5">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

            {stats.map((stat, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md border border-gray-200 px-5 py-8 text-center hover:border-yellow-400 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-[#222222] text-yellow-400 flex items-center justify-center text-2xl group-hover:bg-yellow-400 group-hover:text-black group-hover:scale-110 transition-all duration-300">
                  {stat.icon}
                </div>

                <div className="min-h-[55px] flex items-center justify-center">
                  <h3 className="text-lg font-bold text-gray-900 leading-snug">
                    {stat.value}
                  </h3>
                </div>

                <div className="w-10 h-[3px] bg-yellow-400 mx-auto my-4 rounded-full" />

                <p className="text-sm text-gray-600 leading-relaxed">
                  {stat.label}
                </p>

              </div>
            ))}

          </div>
        </div>
      </div>

      {/* TRUSTED CLIENTS SECTION */}
      <section className="bg-white">

        {/* BLACK HEADING STRIP */}
        <div className="bg-[#202020] py-12 md:py-14 px-5">

          <div className="max-w-6xl mx-auto text-center">

            <p className="text-yellow-400 text-sm font-bold tracking-[3px] uppercase">
              OUR NETWORK
            </p>

            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-white">
              Our Trusted Clients
            </h2>

            <div className="mx-auto mt-5 h-[3px] w-20 bg-yellow-400 rounded-full" />

            <p className="mt-5 text-gray-300 text-base">
              Building strong partnerships through trust and reliability.
            </p>

          </div>
        </div>

        {/* WHITE CLIENT SLIDER - ONLY LOGOS */}
        <div className="relative overflow-hidden bg-white py-16 md:py-20">

          <div className="max-w-6xl mx-auto px-5">

            <div className="client-slider overflow-hidden w-full">

              <div className="client-track flex w-max">

                {[0, 1].map((group) => (
                  <div
                    key={group}
                    className="flex shrink-0 items-center gap-6 md:gap-8 pr-6 md:pr-8"
                    aria-hidden={group === 1}
                  >

                    {clients.map((client, index) => (
                      <div
                        key={client.name}
                        className="client-logo flex items-center justify-center min-w-[190px] md:min-w-[220px] h-[110px] px-5 py-5"
                      >

                        <img
                          src={client.image}
                          alt={group === 0 ? "RCSS client logo " + (index + 1) : ""}
                          className="max-w-full max-h-[75px] w-auto h-auto object-contain"
                          loading="lazy"
                          decoding="async"
                        />

                      </div>
                    ))}

                  </div>
                ))}

              </div>
            </div>

            

          </div>
        </div>

      </section>

      {/* SLIDER ANIMATION CSS */}
      <style jsx>{`
        .client-track {
          animation: clientMarquee 25s linear infinite;
          will-change: transform;
        }

        .client-slider:hover .client-track {
          animation-play-state: paused;
        }

        .client-logo {
          position: relative;
          cursor: pointer;
          transition: transform 0.35s ease;
        }

        .client-logo:hover {
          transform: scale(1.12);
          z-index: 5;
        }

        @keyframes clientMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-track {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
}
