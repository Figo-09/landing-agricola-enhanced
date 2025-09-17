import React from 'react'
import { motion } from 'framer-motion'
import { Truck, Leaf, ShoppingCart, Users, CircleCheck, MessageCircle } from 'lucide-react'

const products = [
  { name: 'Limón', img: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2' },
  { name: 'Plátano', img: 'https://images.unsplash.com/photo-1615485296969-5e26ab9dd98e' },
  { name: 'Banano', img: 'https://images.unsplash.com/photo-1623064583554-b67e3e1c2bba' },
  { name: 'Cebolla', img: 'https://images.unsplash.com/photo-1607305387299-c3e7b1c2d90b' }
]

const testimonials = [
  { name: 'Cadena Supermercados A', quote: 'La frescura y puntualidad nos ayudaron a reducir pérdidas en 30%.' },
  { name: 'Franquicia B', quote: 'Abastecimiento constante, excelente comunicación y logística.' }
]

export default function LandingPage(){
  return (
    <div className="font-sans text-slate-800">
      {/* Hero */}
      <section className="hero-bg relative h-screen flex items-center justify-center text-center text-white" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.15)), url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6')"}}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
        <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.9}} className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">Productos agrícolas frescos y de calidad</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">Abastecemos franquicias, supermercados y mercados mayoristas con logística optimizada y control de calidad en cada lote.</p>
          <div className="mt-6 flex justify-center gap-4">
            <a href="#contact" className="px-6 py-3 rounded-full bg-agro-green hover:bg-green-800 text-white font-semibold shadow-lg">Contáctanos</a>
            <a href="#productos" className="px-6 py-3 rounded-full bg-white/90 text-agro-green font-semibold shadow-sm">Nuestros productos</a>
          </div>
        </motion.div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80">Scroll ↓</div>
      </section>

      {/* Who we are */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-agro-green mb-4">Quiénes somos</h2>
          <p className="max-w-3xl mx-auto text-center text-slate-600">Empresa productora y distribuidora de limón, plátano, banano, cebolla y más. Nuestro modelo integra producción, logística y distribución para abastecer cadenas comerciales y franquicias con volúmenes constantes.</p>
        </div>
      </section>

      {/* Products */}
      <section id="productos" className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-agro-green mb-10">Nuestros productos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p, i)=>(
              <motion.div key={i} whileHover={{scale:1.03}} className="bg-white rounded-2xl overflow-hidden shadow">
                <div className="h-40 w-full bg-gray-100">
                  <img src={p.img + '?auto=format&fit=crop&w=800&q=60'} alt={p.name} className="h-full w-full object-cover"/>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-lg">{p.name}</h4>
                  <p className="text-sm text-slate-500 mt-2">Frescura garantizada. Disponibilidad por volumen y temporada.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Model */}
      <section id="mercado" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-agro-green mb-8">Nuestro modelo de mercado</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm">
              <Leaf className="w-12 h-12 text-agro-green mb-3"/>
              <h4 className="font-semibold">Producción propia</h4>
              <p className="text-sm text-slate-500">Control de calidad en cada etapa.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm">
              <Truck className="w-12 h-12 text-agro-green mb-3"/>
              <h4 className="font-semibold">Logística eficiente</h4>
              <p className="text-sm text-slate-500">Tiempos optimizados para entregas a gran escala.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm">
              <ShoppingCart className="w-12 h-12 text-agro-green mb-3"/>
              <h4 className="font-semibold">Abastecimiento masivo</h4>
              <p className="text-sm text-slate-500">Perfecto para franquicias y cadenas.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl shadow-sm">
              <Users className="w-12 h-12 text-agro-green mb-3"/>
              <h4 className="font-semibold">Relación directa</h4>
              <p className="text-sm text-slate-500">Sin intermediarios, comunicación transparente.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-agro-green mb-8">Testimonios</h3>
          <div className="max-w-4xl mx-auto grid gap-6">
            {testimonials.map((t,i)=>(
              <motion.blockquote key={i} initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="bg-white p-6 rounded-2xl shadow">
                <p className="text-slate-600">“{t.quote}”</p>
                <footer className="mt-4 text-sm text-slate-500 font-semibold">— {t.name}</footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-agro-green text-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">¿Listo para abastecer tu negocio?</h3>
          <p className="mb-6 max-w-2xl mx-auto">Solicita una cotización por volumen y descubre cómo optimizamos tu cadena de suministro.</p>
          <a href="#contact" className="inline-block bg-agro-yellow text-agro-green font-semibold px-6 py-3 rounded-full shadow-md">Solicitar cotización</a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-2xl">
          <h3 className="text-2xl font-bold text-agro-green text-center mb-6">Contáctanos</h3>
          <form className="space-y-4">
            <input className="w-full p-3 border rounded-lg" placeholder="Nombre" />
            <input className="w-full p-3 border rounded-lg" placeholder="Empresa / Cadena" />
            <input className="w-full p-3 border rounded-lg" placeholder="Correo electrónico" />
            <textarea className="w-full p-3 border rounded-lg" rows="4" placeholder="Mensaje"></textarea>
            <div className="flex gap-4">
              <button type="submit" className="bg-agro-green text-white px-6 py-3 rounded-lg font-semibold">Enviar</button>
              <a href="https://wa.me/57" target="_blank" rel="noreferrer" className="bg-slate-100 px-6 py-3 rounded-lg">WhatsApp</a>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h4 className="font-bold">AgroLogística</h4>
            <p className="text-sm text-slate-400">Producción y logística agrícola — Frescura a gran escala</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4 items-center">
            <a href="#" aria-label="facebook" className="text-slate-400 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 5 3.66 9.13 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34v7.03C18.34 21.2 22 17.07 22 12.07z"/></svg></a>
            <a href="#" aria-label="linkedin" className="text-slate-400 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM8 8h5v2.2c.7-1.3 2.4-2.2 4.9-2.2 5.2 0 6.1 3.4 6.1 7.8V24h-5v-7.9c0-1.9 0-4.3-2.6-4.3-2.6 0-3 2-3 4.2V24H8z"/></svg></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
