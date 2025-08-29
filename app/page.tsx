import Link from "next/link"
import Image from "next/image"
import { MessageSquare, Users, Send, Check, ChevronRight, Zap, Shield, Globe } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navbar */}
      <nav className="bg-[#0b3f41] bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-white rounded-full p-1.5">
              <MessageSquare className="h-6 w-6 text-[#0b3f41]" />
            </div>
            <span className="text-xl font-bold">ChatGame</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link href="#features" className="hover:text-teal-200 transition duration-300 font-medium">
              Características
            </Link>
            <Link href="#pricing" className="hover:text-teal-200 transition duration-300 font-medium">
              Precios
            </Link>
            <Link href="#contact" className="hover:text-teal-200 transition duration-300 font-medium">
              Contacto
            </Link>
          </div>
          <div className="flex space-x-3">
            <Link href="/login">
              <button className="px-4 py-2 border border-white text-white rounded-full hover:bg-white hover:text-[#0b3f41] transition duration-300 font-medium">
                Iniciar Sesión
              </button>
            </Link>
            <Link href="/register">
              <button className="px-4 py-2 bg-white text-[#0b3f41] rounded-full hover:bg-teal-100 transition duration-300 shadow-lg font-medium">
                Registrarse
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-50 rounded-full opacity-70 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-50 rounded-full opacity-70 blur-3xl"></div>

        <div className="container mx-auto flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <div className="inline-block px-3 py-1 bg-teal-50 text-[#0b3f41] rounded-full mb-6 font-medium text-sm">
              ¡La nueva forma de comunicarse!
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#0b3f41] mb-6 leading-tight">
              Revoluciona tus{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0b3f41] to-teal-500">
                conversaciones
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Conecta con GHL, envía mensajes a grupos, gestiona contactos y envía mensajes por WhatsApp. Todo en una
              plataforma intuitiva y potente.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/login">
                <button className="px-8 py-4 bg-gradient-to-r from-[#0b3f41] to-[#124e50] hover:from-[#124e50] hover:to-[#0b3f41] text-white rounded-full text-lg transition duration-300 shadow-lg flex items-center justify-center">
                  Iniciar Sesión <ChevronRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
              <Link href="/register">
                <button className="px-8 py-4 border-2 border-[#0b3f41] text-[#0b3f41] rounded-full hover:bg-[#0b3f41] hover:text-white text-lg transition duration-300 flex items-center justify-center">
                  Registrarse <ChevronRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
            </div>
            <div className="mt-8 flex items-center text-gray-500">
              <Check className="h-5 w-5 text-teal-500 mr-2" />
              <span>Primera conexión de WhatsApp gratis</span>
            </div>
          </div>
          <div className="md:w-1/2 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-[#0b3f41] rounded-3xl opacity-10 blur-xl transform rotate-6"></div>
            <Image
              src="/media/banner.png"
              width={600}
              height={400}
              alt="ChatGame Interface"
              className="rounded-3xl shadow-2xl relative z-10 border border-gray-100"
            />
            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl z-20">
              <div className="flex items-center space-x-2">
                <div className="bg-green-500 rounded-full p-2">
                  <Check className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-[#0b3f41]">¡Conexión exitosa!</p>
                  <p className="text-sm text-gray-500">WhatsApp conectado</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-[#0b3f41] opacity-[0.02]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0b3f41] mb-4">Características Principales</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre todo lo que ChatGame puede hacer por ti y tu negocio
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group hover:-translate-y-2">
              <div className="bg-gradient-to-r from-[#0b3f41] to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition duration-300">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-[#0b3f41] text-center">Mensajería Grupal</h3>
              <p className="text-gray-600 text-center">
                Envía mensajes a grupos y gestiona conversaciones de manera eficiente con una interfaz intuitiva y
                potente.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group hover:-translate-y-2">
              <div className="bg-gradient-to-r from-[#0b3f41] to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition duration-300">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-[#0b3f41] text-center">Gestión de Contactos</h3>
              <p className="text-gray-600 text-center">
                Organiza y administra tus contactos de forma sencilla con herramientas avanzadas de segmentación y
                etiquetado.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group hover:-translate-y-2">
              <div className="bg-gradient-to-r from-[#0b3f41] to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition duration-300">
                <Send className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-[#0b3f41] text-center">Integración WhatsApp</h3>
              <p className="text-gray-600 text-center">
                Envía mensajes por WhatsApp directamente desde nuestra plataforma con total sincronización y sin
                complicaciones.
              </p>
            </div>
          </div>

          <div className="mt-20 bg-gradient-to-r from-[#0b3f41] to-[#124e50] rounded-3xl p-10 shadow-xl">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">Más características que te encantarán</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg">Automatización inteligente</h4>
                      <p className="text-teal-100">
                        Programa respuestas automáticas y flujos de trabajo personalizados
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg">Análisis detallado</h4>
                      <p className="text-teal-100">Obtén estadísticas sobre tus conversaciones y rendimiento</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg">Seguridad avanzada</h4>
                      <p className="text-teal-100">Protección de datos y cifrado de extremo a extremo</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <Image
                  src="/media/banner-automatizacion.png"
                  width={600}
                  height={400}
                  alt="Dashboard de ChatGame"
                  className="rounded-2xl shadow-2xl border-4 border-white/10"
                />
                <div className="absolute -bottom-5 -right-5 bg-white p-3 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="bg-[#0b3f41] rounded-full p-2">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <p className="font-medium">Análisis en tiempo real</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0b3f41] mb-4">Precios Transparentes</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sin complicaciones, sin sorpresas. Paga solo por lo que necesitas.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="grid md:grid-cols-2">
              <div className="p-10 bg-gradient-to-br from-[#0b3f41] to-[#124e50] text-white">
                <h3 className="text-2xl font-bold mb-4">Conexión Gratuita</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-bold">$0</span>
                </div>
                <p className="mb-8 text-teal-100">
                  Tu primera conexión de WhatsApp es completamente gratuita al registrarte
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span>1 conexión de WhatsApp</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span>Mensajería básica</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-white/20 rounded-full p-1 mr-3 mt-1">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span>Gestión de contactos</span>
                  </li>
                </ul>
                <Link href="/register">
                  <button className="w-full py-3 bg-white text-[#0b3f41] rounded-xl hover:bg-teal-50 transition duration-300 font-medium">
                    Registrarse Ahora
                  </button>
                </Link>
              </div>

              <div className="p-10">
                <h3 className="text-2xl font-bold text-[#0b3f41] mb-4">Conexiones Adicionales</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-5xl font-bold text-[#0b3f41]">$5</span>
                  <span className="text-gray-500 ml-2">/mes por conexión</span>
                </div>
                <p className="text-gray-600 mb-8">Añade tantas conexiones como necesites, cuando las necesites</p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-teal-500 mr-2" />
                    <span>$5 mensuales por cada conexión adicional</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-teal-500 mr-2" />
                    <span>Sin límite de conexiones</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-teal-500 mr-2" />
                    <span>Añade o elimina conexiones en cualquier momento</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-teal-500 mr-2" />
                    <span>Todas las funcionalidades incluidas</span>
                  </li>
                </ul>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-600">Ejemplo: 3 conexiones adicionales = $15/mes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-white p-6 rounded-xl shadow-md">
              <h4 className="text-lg font-semibold text-[#0b3f41] mb-2">¿Necesitas más información?</h4>
              <p className="text-gray-600 mb-4">Nuestro equipo está listo para responder todas tus preguntas</p>
              <Link href="#contact" className="text-[#0b3f41] font-medium hover:underline inline-flex items-center">
                Contacta con nosotros <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full transform translate-x-1/4 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full transform -translate-x-1/4 translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">¿Listo para revolucionar tu comunicación?</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Únete a ChatGame hoy y obtén tu primera conexión de WhatsApp totalmente gratis.
          </p>
          <p className="text-lg mb-10 max-w-2xl mx-auto text-teal-100">
            Añade más conexiones por solo $5 al mes cada una, cuando las necesites.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="/login">
              <button className="px-10 py-4 bg-white text-[#0b3f41] rounded-full hover:bg-teal-100 transition duration-300 text-lg font-medium shadow-lg flex items-center justify-center">
                Iniciar Sesión <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
            <Link href="/register">
              <button className="px-10 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition duration-300 text-lg font-medium flex items-center justify-center">
                Registrarse <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-4 mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Seguro y Confiable</h3>
              <p className="text-teal-100">Tus datos siempre protegidos</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-4 mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rápido y Eficiente</h3>
              <p className="text-teal-100">Optimiza tu comunicación</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/10 rounded-full p-4 mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Acceso Global</h3>
              <p className="text-teal-100">Conecta desde cualquier lugar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-white rounded-full p-1.5">
                  <MessageSquare className="h-6 w-6 text-[#0b3f41]" />
                </div>
                <span className="text-xl font-bold">ChatGame</span>
              </div>
              <p className="text-gray-400 mb-6">
                La plataforma de comunicación que revoluciona la forma de conectar con tus clientes.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 hover:bg-[#0b3f41] p-2 rounded-full transition duration-300">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a href="#" className="bg-gray-800 hover:bg-[#0b3f41] p-2 rounded-full transition duration-300">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="bg-gray-800 hover:bg-[#0b3f41] p-2 rounded-full transition duration-300">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.772 1.153 4.902 4.902 0 01-1.153 1.772c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Producto</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Características
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Precios
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Integraciones
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    API
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Recursos</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Documentación
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Guías
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Soporte
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Empresa</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Sobre nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Clientes
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Contacto
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                    Carreras
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} ChatGame. Todos los derechos reservados.
              </p>
              <div className="flex space-x-6">
                <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                  Términos
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                  Privacidad
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition duration-300">
                  Cookies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
