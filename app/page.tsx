export default function OctavixWebsite() { const services = [ { title: 'Audit & Diagnostic', description: 'Analyse complète des opérations, des pertes, des performances et des processus internes.', }, { title: 'Modernisation & Digitalisation', description: 'Mise en place de solutions numériques modernes pour automatiser et centraliser vos opérations.', }, { title: 'Gestion & Organisation', description: 'Structuration administrative, optimisation des procédures et amélioration de la productivité.', }, { title: 'Applications & Systèmes', description: 'Développement de systèmes intelligents et tableaux de bord adaptés à vos besoins.', }, { title: 'Accompagnement Stratégique', description: 'Conseil, suivi et amélioration continue pour développer durablement votre établissement.', }, { title: 'Contrôle & Performance', description: 'Mise en place de contrôles, indicateurs et outils de pilotage des performances.', }, ];

return ( <main className="min-h-screen bg-[#071120] text-white font-sans"> {/* HERO SECTION */} <section className="relative overflow-hidden border-b border-white/10"> <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] via-[#071120] to-black opacity-95"></div>

<div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-sm tracking-wider mb-6">
            OCTAVIX CONSULTING GROUP
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-wide">
            Optimiser.
            <br />
            Moderniser.
            <br />
            Développer.
          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-xl">
            Cabinet spécialisé en audit, modernisation, gestion, transformation digitale et systèmes intelligents pour hôtels, écoles, entreprises et institutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="https://wa.me/2250759873333"
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-2xl font-semibold transition duration-300"
            >
              Contact WhatsApp
            </a>

            <a
              href="#services"
              className="border border-white/20 hover:border-yellow-500 px-8 py-4 rounded-2xl transition duration-300"
            >
              Nos Services
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-[360px] h-[360px] rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center">
            <div className="text-7xl text-yellow-400 mb-6">◉</div>

            <div className="text-5xl font-bold tracking-[0.35em] text-white ml-6">
              OCTAVIX
            </div>

            <div className="mt-5 text-gray-400 tracking-[0.35em] text-sm">
              CONSULTING GROUP
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* SERVICES */}
  <section id="services" className="max-w-7xl mx-auto px-6 py-24">
    <div className="text-center mb-16">
      <h2 className="text-4xl lg:text-5xl font-bold">
        Nos Services
      </h2>

      <p className="mt-5 text-gray-400 text-lg max-w-2xl mx-auto">
        Des solutions modernes et intelligentes pour améliorer les performances de votre établissement.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <div
          key={index}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-500/40 transition duration-300"
        >
          <div className="w-16 h-16 rounded-2xl bg-yellow-500/15 text-yellow-400 flex items-center justify-center text-2xl mb-6">
            ✦
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            {service.title}
          </h3>

          <p className="text-gray-400 leading-relaxed">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  </section>

  {/* ABOUT */}
  <section className="bg-white/5 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl lg:text-5xl font-bold mb-8">
          Pourquoi OCTAVIX ?
        </h2>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            Nous accompagnons les entreprises, hôtels, établissements scolaires et organisations dans leur transformation et leur modernisation.
          </p>

          <p>
            Notre approche combine stratégie, technologie, audit et systèmes intelligents afin d’améliorer durablement les performances.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {[
          'Professionnalisme',
          'Innovation',
          'Performance',
          'Confidentialité',
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#0B1F3A] border border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="text-yellow-400 text-3xl mb-4">★</div>
            <div className="font-semibold text-lg">{item}</div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CONTACT */}
  <section className="max-w-7xl mx-auto px-6 py-24 text-center">
    <h2 className="text-4xl lg:text-5xl font-bold">
      Contact
    </h2>

    <p className="mt-5 text-gray-400 text-lg">
      Parlons de votre projet de modernisation.
    </p>

    <div className="grid md:grid-cols-3 gap-6 mt-14">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-4xl mb-4">📞</div>
        <div className="font-semibold text-xl">Téléphone</div>
        <div className="text-gray-400 mt-3">+225 0759873333</div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-4xl mb-4">✉️</div>
        <div className="font-semibold text-xl">E-mail</div>
        <div className="text-gray-400 mt-3 break-all">
          OctavixConsultingGroup@gmail.com
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-4xl mb-4">🟢</div>
        <div className="font-semibold text-xl">WhatsApp</div>
        <div className="text-gray-400 mt-3">
          Disponible 7j/7
        </div>
      </div>
    </div>
  </section>

  {/* FOOTER */}
  <footer className="border-t border-white/10 py-10 text-center text-gray-500 text-sm">
    Copyright © Octavi Gouet ® — OCTAVIX CONSULTING GROUP
  </footer>
</main>

); }