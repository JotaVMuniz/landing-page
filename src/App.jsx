import React from "react";
import { motion } from "framer-motion";

const Header = () => (
  <header className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-50">
    <h1 className="text-2xl font-bold text-orange-500">PetLove</h1>
    <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
      <a href="#services" className="hover:text-orange-500">Serviços</a>
      <a href="#testimonials" className="hover:text-orange-500">Depoimentos</a>
      <a href="#contact" className="hover:text-orange-500">Contato</a>
    </nav>
  </header>
);

const Hero = () => (
  <section className="bg-gradient-to-b from-orange-100 to-orange-50 flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-8 py-16 px-6">
    <div className="max-w-xl">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-extrabold mb-4 text-gray-800"
      >
        Cuidamos do seu pet com carinho e profissionalismo 🐾
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-lg text-gray-600 mb-6"
      >
        Banho, tosa, consultas veterinárias e muito amor em um só lugar.
      </motion.p>

      <motion.a
        href="#contact"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        viewport={{ once: true }}
        className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
      >
        Agendar agora
      </motion.a>
    </div>
    <motion.img
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      viewport={{ once: true }}
      src="https://images.pexels.com/photos/5731869/pexels-photo-5731869.jpeg?auto=compress&cs=tinysrgb&w=800"
      alt="Pet feliz após banho"
      className="rounded-2xl shadow-lg w-full md:w-1/2 max-w-md object-cover"
    />
  </section>
);

const Services = () => (
  <section id="services" className="py-16 bg-white text-center">
    <motion.h3
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-3xl font-bold text-gray-800 mb-10"
    >
      Nossos Serviços
    </motion.h3>

    <div className="grid md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
      {[
        {
          icon: "🛁",
          title: "Banho e Tosa",
          desc: "Cuidados especiais para deixar seu pet limpo e feliz.",
          img: "https://images.pexels.com/photos/4588010/pexels-photo-4588010.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          icon: "🩺",
          title: "Veterinário",
          desc: "Atendimento completo com profissionais experientes.",
          img: "https://images.pexels.com/photos/7469229/pexels-photo-7469229.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          icon: "🐶",
          title: "Produtos",
          desc: "Linha completa de rações, brinquedos e acessórios.",
          img: "https://images.pexels.com/photos/160755/kittens-cats-foster-playing-160755.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
      ].map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="border rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex flex-col items-center bg-orange-50"
        >
          <img src={s.img} alt={s.title} className="rounded-xl mb-4 h-40 w-full object-cover" />
          <div className="text-5xl mb-2">{s.icon}</div>
          <h4 className="text-xl font-semibold mb-2">{s.title}</h4>
          <p className="text-gray-600">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const Testimonials = () => (
  <section id="testimonials" className="bg-orange-50 py-16 text-center">
    <motion.h3
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-3xl font-bold text-gray-800 mb-10"
    >
      O que nossos clientes dizem
    </motion.h3>

    <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6">
      {[
        {
          name: "Mariana S.",
          text: "Meu cachorro saiu do banho cheiroso e feliz! Atendimento ótimo.",
          img: "https://i.pravatar.cc/150?img=47",
        },
        {
          name: "Ricardo L.",
          text: "Profissionais incríveis e muito carinho com os animais.",
          img: "https://i.pravatar.cc/150?img=12",
        },
        {
          name: "Ana P.",
          text: "A clínica é super limpa e o atendimento veterinário é excelente.",
          img: "https://i.pravatar.cc/150?img=33",
        },
      ].map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col items-center"
        >
          <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full mb-4 object-cover" />
          <p className="text-gray-600 italic mb-4">“{t.text}”</p>
          <p className="font-semibold text-gray-800">— {t.name}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-16 bg-white text-center">
    <motion.h3
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-3xl font-bold text-gray-800 mb-6"
    >
      Solicite um Orçamento
    </motion.h3>

    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      viewport={{ once: true }}
      action="https://formspree.io/f/mayvlpkl"
      method="POST"
      className="max-w-md mx-auto space-y-4"
    >
      <input
        type="text"
        name="nome"
        placeholder="Seu nome"
        required
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <input
        type="email"
        name="email"
        placeholder="Seu e-mail"
        required
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
      />
      <textarea
        name="mensagem"
        rows="4"
        placeholder="Mensagem ou serviço desejado"
        required
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
      ></textarea>
      <button
        type="submit"
        className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition w-full"
      >
        Enviar
      </button>
    </motion.form>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8 text-center">
    <p>© 2025 PetLove - Todos os direitos reservados</p>
    <div className="mt-4 space-x-6">
      <a href="#" className="hover:text-orange-400">Instagram</a>
      <a href="#" className="hover:text-orange-400">WhatsApp</a>
      <a href="#" className="hover:text-orange-400">Localização</a>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans">
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
