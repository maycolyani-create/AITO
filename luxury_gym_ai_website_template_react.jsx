import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const features = [
  {
    title: "Coaching Premium",
    text: "Personal trainer qualificati e programmi personalizzati.",
  },
  {
    title: "Attrezzature Top",
    text: "Macchinari professionali di ultima generazione.",
  },
  {
    title: "Ambiente Elegante",
    text: "Design moderno, pulizia impeccabile e atmosfera esclusiva.",
  },
];

const services = [
  { name: "Personal Training", detail: "Schede su misura e check mensili" },
  { name: "Functional Training", detail: "Forza, mobilità e performance" },
  { name: "Area Cardio", detail: "Macchine premium e tracking dati" },
  { name: "Recovery & Stretching", detail: "Recupero muscolare guidato" },
];

const reviews = [
  "Ambiente incredibile e trainer super preparati.",
  "Finalmente una palestra elegante ma davvero funzionale.",
  "Esperienza premium dall’ingresso all’allenamento.",
];

const stats = [
  { number: "2500+", label: "Clienti attivi" },
  { number: "12", label: "Personal trainer" },
  { number: "98%", label: "Clienti soddisfatti" },
  { number: "24/7", label: "Accesso palestra" },
];

const trainers = [
  {
    name: "Marco Rinaldi",
    role: "Strength Coach",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e6349?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Luca Ferrari",
    role: "Functional Trainer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Giulia Moretti",
    role: "Fitness Specialist",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
  },
];

const plans = [
  {
    name: "Basic",
    price: "49€",
    popular: false,
    perks: ["Accesso sala pesi", "Area cardio", "App fitness", "Supporto base"],
  },
  {
    name: "Premium",
    price: "89€",
    popular: true,
    perks: ["Accesso completo", "Check mensile", "Classi functional", "Supporto trainer"],
  },
  {
    name: "Elite",
    price: "149€",
    popular: false,
    perks: ["Personal training", "Recovery area", "Programma avanzato", "Accesso 24/7"],
  },
];

const experience = [
  "Spogliatoi premium con docce private",
  "Lounge relax post allenamento",
  "Area recovery con stretching guidato",
  "Check-in digitale e accesso rapido",
];

const methodSteps = [
  {
    title: "Analisi iniziale",
    text: "Valutiamo obiettivi, postura, forza e livello fisico attuale.",
  },
  {
    title: "Programma su misura",
    text: "Creiamo una scheda personalizzata con progressioni reali.",
  },
  {
    title: "Tracking mensile",
    text: "Monitoriamo risultati, performance e miglioramenti corporei.",
  },
  {
    title: "Ottimizzazione continua",
    text: "Aggiorniamo il piano in base ai tuoi progressi.",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1200&auto=format&fit=crop",
];

const faqs = [
  {
    question: "Posso fare una prova gratuita?",
    answer: "Sì, puoi prenotare una sessione introduttiva con un trainer.",
  },
  {
    question: "La palestra è adatta anche ai principianti?",
    answer: "Sì, ogni percorso viene creato in base al livello di partenza.",
  },
  {
    question: "Sono inclusi i corsi di gruppo?",
    answer: "Nei piani Premium ed Elite sono inclusi corsi functional e mobility.",
  },
  {
    question: "È disponibile un programma personalizzato?",
    answer: "Sì, ogni iscritto può ricevere una scheda su misura e check periodici.",
  },
];

export default function LuxuryGymWebsite() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-xl font-bold tracking-wide">ELITE GYM</div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
            <a href="#servizi" className="hover:text-white transition">Servizi</a>
            <a href="#metodo" className="hover:text-white transition">Metodo</a>
            <a href="#membership" className="hover:text-white transition">Piani</a>
            <a href="#contatti" className="hover:text-white transition">Contatti</a>
          </nav>

          <button className="bg-white text-black px-5 py-3 rounded-2xl text-sm font-semibold hover:scale-105 transition">
            Prova gratis
          </button>
        </div>
      </header>
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Gym"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <p className="uppercase tracking-[0.4em] text-sm text-zinc-300 mb-4">
            Elite Fitness Experience
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Allenati in una palestra
            <span className="block text-zinc-300">di livello premium</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-200 mb-10 max-w-2xl mx-auto">
            Performance, design e coaching professionale in uno spazio creato
            per chi vuole risultati reali.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold transition"
            >
              Prenota una prova
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="border border-white px-8 py-4 rounded-2xl text-lg hover:bg-white hover:text-black transition"
            >
              Scopri i servizi
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 text-zinc-300 text-sm tracking-[0.3em] uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-zinc-950">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
        >
          {features.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-zinc-600 transition shadow-xl shadow-black/20"
            >
              <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Chi siamo
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Fitness di alto livello
              <span className="block text-zinc-400">senza compromessi</span>
            </h2>

            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              La nostra palestra unisce tecnologia, allenamento e stile in un
              ambiente progettato per offrire un’esperienza esclusiva.
            </p>

            <p className="text-zinc-500 leading-relaxed mb-10">
              Dai programmi personalizzati alle aree dedicate al recovery, ogni
              dettaglio è pensato per aiutarti a raggiungere i tuoi obiettivi.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-black px-7 py-4 rounded-2xl font-semibold transition"
            >
              Richiedi informazioni
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-white/10 blur-3xl rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop"
              alt="Gym Interior"
              className="relative rounded-3xl shadow-2xl border border-zinc-800"
            />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servizi" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Servizi
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Tutto quello che serve
              <span className="block text-zinc-400">per migliorare davvero</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-black border border-zinc-800 p-8 rounded-3xl hover:border-zinc-600 transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center font-bold mb-6">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.name}</h3>
                <p className="text-zinc-500">{service.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* EXPERIENCE */}
      <section className="py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Club Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Non solo palestra.
              <span className="block text-zinc-400">Un club per migliorarti.</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10">
              Ogni dettaglio è pensato per offrire comfort, concentrazione e
              motivazione: dall’ambiente visivo agli spazi di recupero.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {experience.map((item) => (
                <div key={item} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            {gallery.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Elite Gym gallery ${index + 1}`}
                className={`rounded-3xl object-cover w-full border border-zinc-800 ${index % 2 === 0 ? "h-72" : "h-96 mt-10"}`}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* METHOD */}
      <section id="metodo" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Metodo Elite
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Allenamento intelligente, risultati misurabili.
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Il nostro metodo combina coaching umano, dati di performance e
              programmi progressivi per evitare allenamenti casuali.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {methodSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-black border border-zinc-800 rounded-3xl p-8"
              >
                <div className="text-6xl font-black text-white/10 mb-6">0{index + 1}</div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI COACH */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black p-8 md:p-14 overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 blur-3xl rounded-full" />
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
                AI Fitness Assistant
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Un assistente digitale per seguire il tuo percorso.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                Una demo perfetta per mostrare ai clienti come l’AI può aiutare
                gli iscritti con FAQ, orari, piani e consigli base.
              </p>
              <button className="bg-white text-black px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition">
                Chatta con l’assistente
              </button>
            </div>

            <div className="bg-black border border-zinc-800 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-white" />
                <p className="text-zinc-300 font-semibold">Elite AI Coach</p>
              </div>
              <div className="space-y-4 text-sm">
                <div className="bg-zinc-900 rounded-2xl p-4 text-zinc-300">
                  Ciao! Vuoi migliorare forza, dimagrimento o postura?
                </div>
                <div className="bg-white text-black rounded-2xl p-4 ml-10">
                  Voglio aumentare massa muscolare.
                </div>
                <div className="bg-zinc-900 rounded-2xl p-4 text-zinc-300">
                  Perfetto. Ti consiglio un check iniziale e un piano progressivo
                  su 8 settimane con monitoraggio mensile.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl"
            >
              <h3 className="text-4xl font-bold mb-2">{item.number}</h3>
              <p className="text-zinc-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TRAINERS */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Team
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Trainer professionisti
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden group"
              >
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-96 object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">
                    {trainer.name}
                  </h3>
                  <p className="text-zinc-400">{trainer.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
            Membership
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Scegli il tuo piano
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`bg-zinc-950 border rounded-3xl p-10 ${
                  plan.popular
                    ? "border-white shadow-2xl shadow-white/10"
                    : "border-zinc-800"
                }`}
              >
                {plan.popular && (
                  <div className="inline-block bg-white text-black px-4 py-2 rounded-full text-sm font-bold mb-6">
                    Più scelto
                  </div>
                )}

                <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
                <p className="text-5xl font-bold mb-8">{plan.price}</p>

                <ul className="space-y-4 text-zinc-400 mb-10">
                  {plan.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white text-black px-6 py-4 rounded-2xl font-semibold w-full"
                >
                  Inizia ora
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-full px-5 py-3 mb-8 text-zinc-300">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Valutazione media 4.9/5
          </div>

          <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
            Recensioni
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Cosa dicono i clienti
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800"
              >
                <p className="text-zinc-300 leading-relaxed">“{review}”</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* SCHEDULE */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Orari
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Allenati quando vuoi.
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Apertura estesa, accesso digitale e fasce dedicate per personal
              training, classi functional e recovery.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            {[
              ["Lunedì - Venerdì", "06:00 - 23:00"],
              ["Sabato", "08:00 - 20:00"],
              ["Domenica", "09:00 - 18:00"],
              ["Area Elite", "Accesso 24/7"],
            ].map(([day, time]) => (
              <div key={day} className="flex justify-between border-b border-zinc-800 py-5 last:border-b-0">
                <span className="text-zinc-300">{day}</span>
                <span className="font-semibold">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              FAQ
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Domande frequenti
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-black border border-zinc-800 rounded-3xl p-7">
                <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
                <p className="text-zinc-500 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contatti" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-zinc-400 mb-4">
              Contatti
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Prenota la tua esperienza Elite.
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Lascia i tuoi dati: un consulente ti contatterà per fissare una
              sessione introduttiva e mostrarti la palestra.
            </p>
            <div className="space-y-3 text-zinc-300">
              <p>📍 Via Monte Nero 24, Milano</p>
              <p>📞 +39 02 1234 5678</p>
              <p>✉️ info@elitegym.demo</p>
            </div>
          </div>

          <form className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 space-y-5">
            <input className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-white" placeholder="Nome completo" />
            <input className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-white" placeholder="Email" />
            <input className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-white" placeholder="Telefono" />
            <select className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-white text-zinc-400">
              <option>Obiettivo principale</option>
              <option>Dimagrimento</option>
              <option>Massa muscolare</option>
              <option>Performance</option>
              <option>Benessere generale</option>
            </select>
            <textarea className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-white min-h-32" placeholder="Messaggio" />
            <button type="button" className="bg-white text-black px-7 py-4 rounded-2xl font-semibold w-full hover:scale-[1.02] transition">
              Invia richiesta
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-black relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-black/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Inizia oggi il tuo percorso
          </h2>

          <p className="text-lg text-zinc-700 mb-10">
            Prenota una sessione gratuita e scopri la differenza di un ambiente
            fitness premium.
          </p>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-semibold transition"
          >
            Prenota ora
          </motion.button>
        </div>
      </section>

      <footer className="py-10 px-6 border-t border-zinc-800 text-center text-zinc-500">
        © 2026 Elite Gym — Tutti i diritti riservati
      </footer>
    </div>
  );
}
