import { motion } from 'framer-motion'
import { Truck, Leaf, ShoppingCart, Users } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero */}
      <section className="relative h-screen bg-cover bg-center flex flex-col justify-center items-center text-center text-white" style={{backgroundImage: "url('https://images.unsplash.com/photo-1606788075761-9b1024c3e82e')"}}>
        <div className="bg-black/50 absolute inset-0"></div>
        <motion.div initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:1}} className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Productos agrícolas frescos y de calidad</h1>
          <p className="text-lg md:text-xl mb-6">Abastecemos cadenas de supermercados, franquicias y mercados mayoristas con un modelo logístico eficiente.</p>
          <a href="#contact" className="inline-block px-6 py-3 bg-green-600 rounded-lg text-white font-semibold">Contáctanos</a>
        </motion.div>
      </section>

      {/* Quiénes somos */}
      <section className="py-16 px-6 md:px-20 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Quiénes somos</h2>
        <p className="max-w-3xl mx-auto text-lg">Somos una empresa productora y distribuidora de productos agrícolas como limón, plátano, banano, cebolla y más. Nos especializamos en abastecer cadenas de supermercados, franquicias y mercados mayoristas, garantizando frescura, calidad y entregas a gran escala.</p>
      </section>

      {/* Productos */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <h2 className="text-3xl font-bold mb-10 text-center">Nuestros productos</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[{name:'Limón', img:'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2'},{name:'Plátano', img:'https://images.unsplash.com/photo-1615485296969-5e26ab9dd98e'},{name:'Banano', img:'https://images.unsplash.com/photo-1623064583554-b67e3e1c2bba'},{name:'Cebolla', img:'https://images.unsplash.com/photo-1607305387299-c3e7b1c2d90b'}].map((prod, i)=>(
            <div key={i} className="overflow-hidden shadow-lg rounded-2xl bg-white">
              <img src={prod.img} alt={prod.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{prod.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modelo de mercado */}
      <section className="py-16 px-6 md:px-20 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10">Nuestro modelo de mercado</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <Leaf className="h-12 w-12 text-green-600 mb-3" />
            <h4 className="font-semibold mb-2">Producción propia</h4>
            <p>Control total de calidad y disponibilidad constante.</p>
          </div>
          <div className="flex flex-col items-center">
            <Truck className="h-12 w-12 text-green-600 mb-3" />
            <h4 className="font-semibold mb-2">Logística eficiente</h4>
            <p>Entregas rápidas y optimizadas para grandes volúmenes.</p>
          </div>
          <div className="flex flex-col items-center">
            <ShoppingCart className="h-12 w-12 text-green-600 mb-3" />
            <h4 className="font-semibold mb-2">Abastecimiento masivo</h4>
            <p>Perfecto para franquicias, cadenas de supermercados y plazas.</p>
          </div>
          <div className="flex flex-col items-center">
            <Users className="h-12 w-12 text-green-600 mb-3" />
            <h4 className="font-semibold mb-2">Relación directa</h4>
            <p>Sin intermediarios, trato directo con el productor.</p>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contact" className="py-16 px-6 md:px-20 bg-green-600 text-white">
        <h2 className="text-3xl font-bold mb-8 text-center">Contáctanos</h2>
        <form className="max-w-2xl mx-auto space-y-4">
          <input type="text" placeholder="Nombre" className="w-full p-3 rounded-md text-gray-800" />
          <input type="email" placeholder="Correo electrónico" className="w-full p-3 rounded-md text-gray-800" />
          <input type="text" placeholder="Empresa" className="w-full p-3 rounded-md text-gray-800" />
          <textarea placeholder="Mensaje" className="w-full p-3 rounded-md text-gray-800" rows="4"></textarea>
          <button type="submit" className="w-full py-3 bg-yellow-500 rounded-md font-semibold">Enviar mensaje</button>
        </form>
      </section>

      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} Tu Empresa Agrícola - Todos los derechos reservados</p>
      </footer>
    </div>
  )
}
