"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  Users,
  Award,
  BookOpen,
  Heart,
  Lightbulb,
  Globe,
  CheckCircle,
  Star,
  FileText,
  PenTool,
  Leaf,
  Eye,
  Lock,
} from "lucide-react"

export default function CodigoEticaVerde() {
  const [activeSection, setActiveSection] = useState("introduccion")

  const principios = [
    {
      icon: <Users className="w-10 h-10 text-emerald-600" />,
      title: "Responsabilidad",
      description:
        "Asumiremos las consecuencias de nuestras acciones y decisiones, conscientes del alcance e impacto de nuestro trabajo.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg_colegios2.jpg-H2CZeOVyLxS9Hg62SM7tYibbUySdTI.jpeg",
    },
    {
      icon: <Shield className="w-10 h-10 text-emerald-600" />,
      title: "Integridad",
      description:
        "Nos conduciremos con honestidad, evitando prácticas como el plagio, la manipulación de datos y la tergiversación de resultados.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-952625346-612x612.jpg-m1xkoNWxjWcvMfVOe8m7Iq3MV3Lu1R.jpeg",
    },
    {
      icon: <Heart className="w-10 h-10 text-emerald-600" />,
      title: "Respeto",
      description:
        "Mantendremos un trato justo, empático e incluyente hacia todas las personas, sin distinción de género, etnia, ideología u orientación.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp",
    },
    {
      icon: <Lock className="w-10 h-10 text-emerald-600" />,
      title: "Confidencialidad",
      description:
        "Salvaguardaremos la privacidad de los usuarios, protegiendo la información personal y datos sensibles a los que tengamos acceso.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ingenieria-en-Desarrollo-y-Gestion-de-Software-nM95lixWYCZYpFMmzSPGhdPHvNwFh9.png",
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-emerald-600" />,
      title: "Innovación Responsable",
      description:
        "Diseñaremos soluciones tecnológicas que respondan a necesidades reales, promoviendo un impacto positivo en la sociedad.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/el-papel-critico-del-desarrollo-de-software-etico-en-la-sociedad-digital-de-hoy_1-G9fJaNAc49Voq126d3mMmwyRpD8CT5.webp",
    },
    {
      icon: <Award className="w-10 h-10 text-emerald-600" />,
      title: "Compromiso con la Calidad",
      description:
        "Nos esforzaremos por desarrollar software funcional, seguro, accesible y con altos estándares técnicos y éticos.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/navegando-por-el-camino-etico-en-el-desarrollo-de-software_1-mdwpuIYln7oOntwm1BbWo3wh2yiTTT.webp",
    },
    {
      icon: <Eye className="w-10 h-10 text-emerald-600" />,
      title: "Transparencia",
      description: "Comunicaremos nuestras decisiones y procesos de manera clara, abierta y fundamentada.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/concepto-collage-html-css-persona-1-1024x683.jpg-rZCxmg88IQiMLiw2Rp9ZqeEA8OYCzK.jpeg",
    },
    {
      icon: <Leaf className="w-10 h-10 text-emerald-600" />,
      title: "Sostenibilidad",
      description:
        "Promoveremos prácticas responsables con el entorno, fomentando la eficiencia energética y la reducción de impactos negativos.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp",
    },
  ]

  const normasConducta = [
    {
      categoria: "Conducta Personal",
      normas: [
        "Mantendremos una conducta ética dentro y fuera del entorno académico",
        "Evitaremos cualquier tipo de conflicto de interés que comprometa nuestra objetividad",
        "Haremos un uso crítico, ético y responsable de tecnologías emergentes como la inteligencia artificial",
      ],
    },
    {
      categoria: "Relación con Colegas",
      normas: [
        "Fomentaremos el respeto mutuo, la colaboración constructiva y el aprendizaje colectivo",
        "Rechazamos cualquier tipo de discriminación, acoso o trato desigual dentro de los equipos de trabajo",
      ],
    },
    {
      categoria: "Relación con Clientes y Usuarios",
      normas: [
        "Atenderemos las necesidades reales de usuarios y clientes mediante soluciones accesibles, funcionales y seguras",
        "Escucharemos activamente sus requerimientos y observaciones, buscando siempre mejorar la experiencia tecnológica",
      ],
    },
    {
      categoria: "Relación con la Ley y la Sociedad",
      normas: [
        "Respetaremos los marcos legales vigentes, incluyendo derechos de autor, propiedad intelectual y normativas de seguridad",
        "Rechazamos el uso de software para fines ilícitos, invasivos o que atenten contra los derechos humanos",
      ],
    },
    {
      categoria: "Uso Ético de Tecnologías",
      normas: [
        "Nos negaremos a participar en el desarrollo de sistemas que promuevan la discriminación, manipulación, vigilancia invasiva",
        "Implementaremos medidas de ciberseguridad y protección de datos desde el diseño de los sistemas que desarrollemos",
      ],
    },
  ]

  const renderContent = () => {
    switch (activeSection) {
      case "introduccion":
        return (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Introducción</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto"></div>
            </div>

            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-0 shadow-xl mb-8">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  El presente Código de Ética Profesional representa un compromiso formal, tanto individual como
                  colectivo, con los valores, principios y normas que deben regir nuestra conducta dentro del ámbito
                  académico y en nuestro futuro ejercicio profesional como ingenieros en software.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Como futuros desarrolladores y agentes activos en la construcción del entorno digital, reconocemos la
                  enorme responsabilidad que conlleva la creación de tecnologías que impactan directamente en las
                  personas, las organizaciones y la sociedad en su conjunto.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Este código tiene como propósito servir de guía para la toma de decisiones responsables, fomentar el
                  desarrollo de una identidad profesional sólida y asegurar que nuestras acciones se alineen con valores
                  como la integridad, el respeto, la transparencia, la innovación ética y la responsabilidad social y
                  ambiental.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-l-4 border-emerald-500 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                      <Globe className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Impacto Digital</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Reconocemos que nuestro trabajo como ingenieros en software tiene un impacto directo en la sociedad
                    digital y nos comprometemos a crear tecnología responsable.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-teal-500 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-4">
                      <BookOpen className="w-6 h-6 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Guía Profesional</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Este código sirve como brújula moral para nuestras decisiones académicas y profesionales,
                    estableciendo un marco ético sólido para nuestro desarrollo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case "principios":
        return (
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Principios Éticos Fundamentales</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {principios.map((principio, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={principio.image || "/placeholder.svg"}
                      alt={principio.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mr-3">
                        {principio.icon}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">{principio.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{principio.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "normas":
        return (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Normas de Conducta Profesional</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto"></div>
            </div>

            <div className="space-y-8">
              {normasConducta.map((categoria, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">{categoria.categoria}</h3>
                    </div>
                    <div className="space-y-4">
                      {categoria.normas.map((norma, normaIndex) => (
                        <div
                          key={normaIndex}
                          className="flex items-start space-x-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg"
                        >
                          <CheckCircle className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 leading-relaxed">{norma}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "compromiso":
        return (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mb-6">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Cláusulas Personales Especiales</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 mx-auto"></div>
            </div>

            <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-0 shadow-xl mb-8">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Como equipo, declaramos nuestro compromiso con el aprendizaje continuo, el trabajo colaborativo
                  fundamentado en la empatía y el ejercicio ético de nuestra futura profesión.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Buscamos ser profesionales que generen un impacto positivo y duradero en la industria tecnológica,
                  contribuyendo con responsabilidad, creatividad y conciencia social al bienestar colectivo.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl mb-8">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <PenTool className="w-8 h-8 text-emerald-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">Firma y Compromiso Final</h3>
                </div>

                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Nosotros, Jessica Guadalupe Rodríguez Chim y Diego Mauricio Zavaleta Osorio, reafirmamos nuestro
                  compromiso con los valores y principios aquí establecidos, entendiendo que este código no solo guía
                  nuestro actuar actual como estudiantes, sino que sentará las bases para nuestra carrera profesional en
                  el campo del software.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="text-center">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/concepto-collage-html-css-persona-1-1024x683.jpg-rZCxmg88IQiMLiw2Rp9ZqeEA8OYCzK.jpeg"
                      alt="Jessica Rodríguez"
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg border-4 border-emerald-200"
                    />
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Jessica Guadalupe Rodríguez Chim</h4>
                    <div className="border-b-2 border-gray-400 w-48 mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Firma Jessica</p>
                  </div>

                  <div className="text-center">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp"
                      alt="Diego Zavaleta"
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg border-4 border-teal-200"
                    />
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Diego Mauricio Zavaleta Osorio</h4>
                    <div className="border-b-2 border-gray-400 w-48 mx-auto mb-2"></div>
                    <p className="text-sm text-gray-600">Firma Diego</p>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-800">Fecha: 01 de agosto de 2025</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Código de Ética Profesional
                </h1>
              </div>
              <p className="text-lg text-gray-600 font-medium">
                Compromiso como Futuros Ingenieros en Software y Profesionales del Entorno Digital
              </p>
            </div>

            <Card className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-0 shadow-xl w-full lg:w-auto lg:min-w-[350px]">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Información del Proyecto
                </h2>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold">Integrantes del equipo:</p>
                    <p>• Jessica Guadalupe Rodríguez Chim</p>
                    <p>• Diego Mauricio Zavaleta Osorio</p>
                  </div>
                  <div>
                    <p>
                      <span className="font-semibold">Carrera:</span> Ingeniería en Software
                    </p>
                  </div>
                  <div>
                    <p>
                      <span className="font-semibold">Semestre y Grupo:</span> 3er Cuatrimestre - Grupo B
                    </p>
                  </div>
                  <div>
                    <p>
                      <span className="font-semibold">Docente:</span> Psic. Laura Espadas Herrera
                    </p>
                  </div>
                  <div>
                    <p>
                      <span className="font-semibold">Fecha de Entrega:</span> 01 de agosto de 2025
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-emerald-600 to-teal-700 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center lg:justify-start">
            {[
              { id: "introduccion", label: "✨ Introducción", icon: <Star className="w-4 h-4" /> },
              { id: "principios", label: "⚖️ Principios", icon: <Shield className="w-4 h-4" /> },
              { id: "normas", label: "📜 Normas", icon: <FileText className="w-4 h-4" /> },
              { id: "compromiso", label: "✍️ Compromiso", icon: <PenTool className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center space-x-2 px-6 py-4 font-semibold transition-all duration-300 border-b-4 ${
                  activeSection === item.id
                    ? "border-white text-white bg-white/20"
                    : "border-transparent text-emerald-100 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-16 px-4">{renderContent()}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold">Código de Ética Profesional</span>
          </div>
          <p className="text-gray-400 mb-2">© 2025 - Ingeniería en Software</p>
          <p className="text-gray-500 text-sm">
            Jessica Guadalupe Rodríguez Chim & Diego Mauricio Zavaleta Osorio - 3er Cuatrimestre Grupo B
          </p>
        </div>
      </footer>
    </div>
  )
}
