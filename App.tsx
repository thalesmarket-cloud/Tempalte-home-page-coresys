
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Users, 
  TrendingUp, 
  PieChart, 
  ShoppingCart, 
  CreditCard, 
  Settings, 
  ChevronRight,
  Menu,
  X,
  Globe,
  Zap,
  CheckCircle2,
  Database,
  ArrowRight
} from 'lucide-react';

// --- Variants d'animation pour le scroll ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// --- Composants ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Solutions', href: '#modules' },
    { name: 'À propos', href: '#about' },
    { name: 'Pourquoi nous', href: '#why-us' },
    { name: 'Secteurs', href: '#industries' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-extrabold text-white text-xl shadow-lg"
          >
            C
          </motion.div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold tracking-tighter text-white leading-none">CORESYS</span>
            <span className="text-blue-400 font-bold text-[10px] uppercase tracking-widest opacity-80">par Cegid</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-slate-300 hover:text-blue-400 transition-colors">
              {link.name}
            </a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(37,99,235,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-7 py-2.5 rounded-full text-sm font-bold transition-all"
          >
            Demander une démo
          </motion.button>
        </nav>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-xl font-bold text-slate-200" onClick={() => setMobileMenuOpen(false)}>
                  {link.name}
                </a>
              ))}
              <button className="bg-blue-600 text-white w-full py-4 rounded-xl font-bold text-lg">Demander une démo</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-48 overflow-hidden hero-gradient">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/20 blur-[130px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[130px] rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <Zap size={14} className="animate-pulse" />
                <span>L'ERP Nouvelle Génération</span>
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-6xl lg:text-8xl font-black leading-[0.95] mb-8 tracking-tighter">
                CORESYS – <span className="gradient-text">Propulsez</span> votre performance
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-slate-400 mb-12 max-w-xl leading-relaxed font-medium">
                Pilotez votre entreprise avec un ERP SaaS intelligent et modulaire. Une intégration fluide, une scalabilité infinie, propulsé par l'expertise Cegid.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-5">
                <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] flex items-center justify-center gap-3">
                  Essai gratuit <ArrowRight size={20} />
                </button>
                <button className="w-full sm:w-auto border border-slate-700 hover:bg-slate-800 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all">
                  Voir la solution
                </button>
              </motion.div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative perspective-1000"
            >
              <div className="glass rounded-[32px] p-6 shadow-2xl border border-white/20 relative overflow-hidden group">
                <div className="flex items-center gap-2 mb-8 border-b border-white/5 pb-5">
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="ml-auto text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dashboard Performance v4.2</div>
                </div>
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-4 space-y-5">
                    <div className="h-32 rounded-2xl bg-blue-600/30 animate-pulse" />
                    <div className="h-48 rounded-2xl bg-slate-800/40 border border-white/5" />
                  </div>
                  <div className="col-span-8 space-y-5">
                    <div className="h-24 rounded-2xl bg-slate-800/80 border border-white/5 flex items-center justify-between px-8">
                      <div className="space-y-3">
                        <div className="w-24 h-2 bg-slate-600 rounded" />
                        <div className="w-40 h-4 bg-blue-400 rounded-sm" />
                      </div>
                      <BarChart3 className="text-blue-500" size={32} />
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      <div className="h-44 rounded-2xl bg-slate-800/40 border border-white/5 flex flex-col items-center justify-center gap-4 hover:bg-blue-600/10 transition-colors">
                        <PieChart className="text-cyan-400" size={40} />
                        <div className="w-20 h-2 bg-slate-600 rounded-full" />
                      </div>
                      <div className="h-44 rounded-2xl bg-slate-800/40 border border-white/5 flex flex-col items-center justify-center gap-4 hover:bg-emerald-600/10 transition-colors">
                        <TrendingUp className="text-emerald-400" size={40} />
                        <div className="w-20 h-2 bg-slate-600 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 p-6 glass rounded-2xl border border-blue-500/30 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-500">
                    <CheckCircle2 size={28} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Conformité</p>
                    <p className="text-lg font-black">100% Certifié</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const partners = ["Propulsé par Cegid", "Certifié ISO 27001", "Expertise ERP", "Cloud Native", "10k+ Leaders", "Conformité Fiscale", "Intégration API"];
  
  return (
    <div className="py-16 border-y border-white/5 bg-slate-900/40 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...partners, ...partners, ...partners].map((text, idx) => (
          <div key={idx} className="flex items-center mx-16 text-slate-500 font-black uppercase tracking-[0.3em] text-xs">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-6 shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-slate-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <div className="relative h-[450px] w-full flex items-center justify-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[1px] border-dashed border-slate-800 rounded-full"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border-[1px] border-dashed border-blue-900/50 rounded-full"
              />
              <div className="z-10 bg-blue-600 w-40 h-40 rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(37,99,235,0.3)] border-4 border-white/10">
                <Database size={56} className="text-white" />
              </div>
              
              {[
                { icon: <CreditCard />, pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2", label: "Finances" },
                { icon: <ShoppingCart />, pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", label: "Ventes" },
                { icon: <Users />, pos: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", label: "RH" },
                { icon: <BarChart3 />, pos: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2", label: "BI" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`absolute ${item.pos} w-20 h-20 glass rounded-[24px] flex flex-col items-center justify-center text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all cursor-default group`}
                >
                  {item.icon}
                  <span className="text-[8px] font-black uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity tracking-widest">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-blue-500 font-black uppercase tracking-[0.25em] text-sm mb-6">Écosystème Intelligent</h2>
            <h3 className="text-5xl lg:text-6xl font-black mb-10 leading-tight tracking-tighter text-white">L'ERP conçu pour l'ambition moderne</h3>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              CORESYS n'est pas qu'un logiciel ; c'est le système nerveux de votre entreprise. En centralisant les données de chaque département, nous créons une source unique de vérité pour un pilotage en temps réel.
            </p>
            <div className="space-y-8">
              {[
                { title: "Contrôle Total du Business", desc: "Supervisez chaque flux de travail depuis un centre de commande unifié." },
                { title: "Intelligence Augmentée", desc: "Des insights basés sur la donnée, mis à jour à chaque transaction." },
                { title: "Conformité Native", desc: "Toujours à jour avec les standards fiscaux et réglementaires locaux." }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-5"
                >
                  <div className="mt-1 bg-blue-600/20 p-2 rounded-xl text-blue-500 border border-blue-500/20">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">{feature.title}</h4>
                    <p className="text-slate-400 font-medium">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const list = [
    { icon: <Layers />, title: "Gestion Centralisée", desc: "Éliminez les silos en unifiant vos ventes, vos finances et vos opérations." },
    { icon: <ShieldCheck />, title: "Conformité Fiscale", desc: "Des outils comptables robustes soutenus par l'expertise réglementaire de Cegid." },
    { icon: <TrendingUp />, title: "Scalabilité Infinie", desc: "Une infrastructure Cloud native qui suit le rythme de votre croissance." },
    { icon: <PieChart />, title: "Reporting Dynamique", desc: "Des tableaux de bord interactifs pour transformer la donnée en stratégie." },
    { icon: <Settings />, title: "Automatisation IA", desc: "Libérez vos équipes des tâches répétitives grâce à nos moteurs de workflow intelligents." },
    { icon: <Cpu />, title: "Architecture Sécurisée", desc: "Sécurité de classe entreprise garantissant la confidentialité absolue de vos données." },
  ];

  return (
    <section className="py-32 relative overflow-hidden bg-slate-900/20">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl lg:text-7xl font-black mb-8 tracking-tighter">L'Excellence Opérationnelle</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            Découvrez une synergie d'outils haute performance conçus pour rationaliser vos processus et maximiser votre rentabilité.
          </p>
        </motion.div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {list.map((item, idx) => (
            <motion.div 
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -12, backgroundColor: "rgba(30, 41, 59, 0.4)", borderColor: "rgba(37, 99, 235, 0.4)" }}
              className="p-10 rounded-[32px] glass border border-white/5 transition-all group"
            >
              <div className="w-16 h-16 bg-blue-600/10 rounded-[20px] flex items-center justify-center text-blue-500 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-3xl font-bold mb-5 tracking-tight text-white">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Results = () => {
  const stats = [
    { value: "+35%", label: "Hausse de Productivité" },
    { value: "-22%", label: "Économies Opérationnelles" },
    { value: "x4", label: "Reporting plus Rapide" },
    { value: "99.9%", label: "Disponibilité Cloud" },
  ];

  return (
    <section className="py-24 bg-blue-600 relative overflow-hidden shadow-[0_0_100px_rgba(37,99,235,0.2)]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring" }}
              className="space-y-3"
            >
              <div className="text-6xl lg:text-7xl font-black text-white tracking-tighter italic">{stat.value}</div>
              <div className="text-blue-100 font-black uppercase tracking-[0.2em] text-[10px]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyCegid = () => {
  return (
    <section id="why-us" className="py-32 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-stretch">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 p-12 bg-slate-900/60 rounded-[40px] border border-white/5"
          >
            <h3 className="text-4xl font-black mb-10 text-rose-500 tracking-tight italic">Les Enjeux</h3>
            <ul className="space-y-8">
              {[
                "Données fragmentées sur des systèmes obsolètes",
                "Difficulté à suivre les évolutions fiscales complexes",
                "Coûts de maintenance élevés des solutions sur site",
                "Absence de visibilité temps réel pour la direction"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-5 text-slate-400 text-lg font-medium">
                  <X className="text-rose-500 shrink-0 mt-1" size={24} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 p-12 bg-blue-600/5 rounded-[40px] border border-blue-500/20 relative"
          >
            <div className="absolute -top-5 left-10 bg-blue-600 px-6 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-[0.3em] shadow-xl">
              La Solution CORESYS
            </div>
            <h3 className="text-4xl font-black mb-10 text-blue-400 tracking-tight italic">Synergie Cegid</h3>
            <ul className="space-y-8">
              {[
                "Plateforme unifiée pour tous les départements",
                "Conformité automatisée via le moteur Cegid",
                "Infrastructure Zero Maintenance avec le SaaS",
                "Analyses prédictives et dashboards instantanés"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-5 text-white text-lg font-medium">
                  <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={24} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12 p-8 glass rounded-3xl border border-blue-500/30 bg-blue-600/10">
              <p className="text-lg italic text-blue-100 font-medium">
                "En combinant l'agilité de CORESYS à la robustesse Cegid, nous offrons un ERP pérenne qui s'adapte aux mutations économiques mondiales."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { quote: "CORESYS a transformé notre visibilité financière en moins de 3 mois. L'intégration avec nos flux de vente est parfaite.", author: "Jean Dupont", role: "CFO, Global Retail Co.", company: "RetailForce" },
    { quote: "Enfin un ERP qui n'a pas l'air d'être des années 90. L'interface est moderne et les données sont d'une précision absolue.", author: "Sophie Martin", role: "Directrice IT", company: "NextGen Mfg" },
    { quote: "Le moteur de conformité Cegid nous apporte la sérénité nécessaire pour nous développer à l'international sans friction.", author: "Marc Rossi", role: "CEO", company: "Veloce Group" }
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tighter italic">"Plébiscité par les leaders du marché"</h2>
        </motion.div>
        <div className="max-w-4xl mx-auto relative h-[350px] lg:h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
              transition={{ duration: 0.7, ease: "circOut" }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <p className="text-3xl lg:text-4xl font-light leading-snug mb-12 text-slate-200 tracking-tight italic">
                « {reviews[active].quote} »
              </p>
              <div>
                <p className="text-2xl font-black text-white tracking-tight">{reviews[active].author}</p>
                <p className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mt-1">{reviews[active].role} — {reviews[active].company}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 mt-12">
          {reviews.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? 'bg-blue-600 w-12' : 'bg-slate-800 w-4'}`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 lg:p-24 rounded-[60px] border border-blue-500/20 text-center relative overflow-hidden group shadow-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-500/5 -z-10 group-hover:opacity-100 transition-opacity" />
          
          <h2 className="text-5xl lg:text-8xl font-black mb-10 max-w-5xl mx-auto leading-[0.9] tracking-tighter">
            Prêt à transformer votre <span className="gradient-text">modèle de performance ?</span>
          </h2>
          <p className="text-2xl text-slate-400 mb-16 max-w-3xl mx-auto font-medium">
            Rejoignez les entreprises à haute performance propulsées par CORESYS et Cegid. Planifiez votre consultation stratégique aujourd'hui.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-blue-600 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-2xl hover:shadow-blue-600/40"
            >
              Réserver ma démo
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto border border-white/20 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all"
            >
              Contacter un expert
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-32 pb-16 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-20 mb-24">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-black text-white text-xl">C</div>
              <span className="text-2xl font-black tracking-tighter text-white">CORESYS</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-10 text-lg font-medium leading-relaxed">
              La plateforme ERP premium propulsée par la technologie Cegid, offrant une intelligence modulaire pour les entreprises ambitieuses.
            </p>
            <div className="flex gap-5">
              {[Globe, Settings, Users].map((Icon, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5, backgroundColor: "#2563eb", color: "#fff" }}
                  className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 transition-all cursor-pointer"
                >
                  <Icon size={22}/>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Solutions</h4>
            <ul className="space-y-5 text-slate-400 font-medium text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Finance & Comptabilité</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Supply Chain</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Ressources Humaines</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">BI & Data Analytics</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Secteurs</h4>
            <ul className="space-y-5 text-slate-400 font-medium text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Industrie & Manufacturing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Distribution & Logistique</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Services Professionnels</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Retail & Commerce</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Support</h4>
            <ul className="space-y-5 text-slate-400 font-medium text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Espace Client</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation API</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Expert</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 font-bold text-[10px] uppercase tracking-[0.2em]">
          <p>© 2024 CORESYS ERP. TOUS DROITS RÉSERVÉS. PROPULSÉ PAR CEGID.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-600 selection:text-white overflow-x-hidden bg-slate-950 text-slate-100">
      <Header />
      <Hero />
      <TrustBar />
      <AboutSection />
      <Benefits />
      <Results />
      <WhyCegid />
      
      {/* Secteurs Section avec Animation Stagger */}
      <section id="industries" className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-blue-500 font-black uppercase tracking-[0.2em] text-sm mb-6">Expertise Verticale</h2>
              <h3 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none">Des solutions par métier</h3>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-slate-400 max-w-md lg:text-right text-xl font-medium"
            >
              Chaque secteur a ses défis. CORESYS intègre nativement les meilleures pratiques de votre industrie.
            </motion.p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { title: "PME & ETI", icon: <Layers />, desc: "Agilité et puissance pour accompagner votre hyper-croissance." },
              { title: "Retail & Commerce", icon: <ShoppingCart />, desc: "Gestion omnicanale des stocks et logistique temps réel." },
              { title: "Industrie 4.0", icon: <Cpu />, desc: "Planification de production et maîtrise des coûts matière." },
              { title: "Services", icon: <Users />, desc: "Suivi de projets et optimisation des ressources humaines." },
            ].map((industry, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="p-10 rounded-[32px] glass border border-white/5 hover:bg-blue-600/5 transition-all cursor-default group"
              >
                <div className="text-blue-500 mb-8 group-hover:scale-110 group-hover:text-blue-400 transition-all duration-500">
                  {React.cloneElement(industry.icon as React.ReactElement, { size: 40 })}
                </div>
                <h4 className="text-2xl font-black mb-4 tracking-tight">{industry.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{industry.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
