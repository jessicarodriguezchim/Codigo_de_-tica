"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Award, BookOpen, Heart, Lightbulb, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function PrincipiosPage() {
  const principles = [
    {
      icon: <Shield className="w-8 h-8 text-slate-600" />,
      title: "Integridad",
      description: "La honestidad y transparencia como pilares fundamentales de nuestra práctica profesional.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-952625346-612x612.jpg-m1xkoNWxjWcvMfVOe8m7Iq3MV3Lu1R.jpeg",
      slug: "integridad",
      content:
        "La integridad representa el núcleo de nuestro código ético. Implica actuar con honestidad absoluta, mantener la coherencia entre nuestros valores declarados y nuestras acciones, y ser transparentes en todas nuestras interacciones profesionales.",
      applications: [
        "Comunicación honesta con clientes y colegas",
        "Reconocimiento de errores y limitaciones",
        "Transparencia en procesos y decisiones",
        "Coherencia entre valores personales y profesionales",
      ],
    },
    {
      icon: <Users className="w-8 h-8 text-slate-600" />,
      title: "Responsabilidad",
      description: "Asumimos las consecuencias de nuestras decisiones con madurez y compromiso.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg_colegios2.jpg-H2CZeOVyLxS9Hg62SM7tYibbUySdTI.jpeg",
      slug: "responsabilidad",
      content:
        "La responsabilidad profesional va más allá del cumplimiento de tareas. Implica asumir las consecuencias de nuestras decisiones, actuar con diligencia y considerar el impacto de nuestras acciones en la sociedad.",
      applications: [
        "Cumplimiento de compromisos adquiridos",
        "Evaluación del impacto social de nuestras decisiones",
        "Rendición de cuentas por resultados",
        "Compromiso con el desarrollo sostenible",
      ],
    },
    {
      icon: <Heart className="w-8 h-8 text-slate-600" />,
      title: "Respeto",
      description: "Valoramos la dignidad y los derechos de todas las personas con las que interactuamos.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg_colegios2.jpg-H2CZeOVyLxS9Hg62SM7tYibbUySdTI.jpeg",
      slug: "respeto",
      content:
        "El respeto es fundamental para crear ambientes de trabajo inclusivos y productivos. Reconocemos la dignidad inherente de cada persona y valoramos la diversidad de perspectivas y experiencias.",
      applications: [
        "Trato equitativo sin discriminación",
        "Valoración de la diversidad cultural",
        "Escucha activa y empática",
        "Promoción de ambientes inclusivos",
      ],
    },
    {
      icon: <Award className="w-8 h-8 text-slate-600" />,
      title: "Excelencia",
      description: "La búsqueda constante de la mejora continua en todas nuestras actividades.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/el-papel-critico-del-desarrollo-de-software-etico-en-la-sociedad-digital-de-hoy_1-G9fJaNAc49Voq126d3mMmwyRpD8CT5.webp",
      slug: "excelencia",
      content:
        "La excelencia no es un destino sino un viaje continuo. Nos comprometemos a superar estándares mínimos, innovar constantemente y entregar valor excepcional en todo lo que hacemos.",
      applications: [
        "Mejora continua de procesos",
        "Innovación en metodologías",
        "Superación de expectativas",
        "Búsqueda de la calidad total",
      ],
    },
    {
      icon: <BookOpen className="w-8 h-8 text-slate-600" />,
      title: "Confidencialidad",
      description: "Protegemos la información sensible y respetamos la privacidad en todo momento.",
      image: "/placeholder.svg?height=400&width=600&text=Confidencialidad",
      slug: "confidencialidad",
      content:
        "La confidencialidad es esencial para mantener la confianza en nuestras relaciones profesionales. Protegemos la información privilegiada y respetamos la privacidad de todas las partes involucradas.",
      applications: [
        "Protección de datos personales",
        "Manejo seguro de información corporativa",
        "Respeto por la propiedad intelectual",
        "Cumplimiento de acuerdos de confidencialidad",
      ],
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-slate-600" />,
      title: "Aprendizaje Continuo",
      description: "Nos comprometemos con la formación permanente y el desarrollo profesional.",
      image: "/placeholder.svg?height=400&width=600&text=Aprendizaje+Continuo",
      slug: "aprendizaje-continuo",
      content:
        "En un mundo en constante evolución, el aprendizaje continuo es esencial. Nos comprometemos a mantenernos actualizados, desarrollar nuevas competencias y compartir conocimientos.",
      applications: [
        "Participación en programas de formación",
        "Actualización constante de conocimientos",
        "Intercambio de experiencias",
        "Mentoría y desarrollo de otros",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver al Inicio
                </Button>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-bold text-slate-900">Principios Éticos</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Principios Éticos Fundamentales</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Descubre en profundidad los seis pilares que sostienen nuestro compromiso con la excelencia profesional y
              la responsabilidad social.
            </p>
          </div>
        </div>
      </section>

      {/* Principles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {principles.map((principle, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white overflow-hidden">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={principle.image || "/placeholder.svg"}
                    alt={principle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {principle.icon}
                    <h3 className="text-2xl font-bold text-slate-900 ml-3">{principle.title}</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">{principle.content}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Aplicaciones Prácticas:</h4>
                    <ul className="space-y-2">
                      {principle.applications.map((app, appIndex) => (
                        <li key={appIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-slate-600 text-sm">{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={`/principios/${principle.slug}`}>
                    <Button className="bg-slate-900 hover:bg-slate-800 text-white group">
                      Explorar en Detalle
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">¿Quieres profundizar más?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Explora nuestros artículos especializados y conoce a los autores detrás de estos principios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/articulos">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                Leer Artículos
              </Button>
            </Link>
            <Link href="/autores">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                Conocer Autores
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
