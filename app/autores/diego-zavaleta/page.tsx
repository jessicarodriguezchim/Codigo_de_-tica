"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail, Linkedin, Twitter, BookOpen, Award, Users, Quote, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function DiegoZavaletaProfile() {
  const projects = [
    {
      title: "Transformación Ética Bancaria",
      company: "Grupo Financiero Nacional",
      year: "2023",
      description: "Implementación de código ético integral para 15,000 empleados en 200 sucursales.",
      impact: "95% de adopción en 6 meses",
    },
    {
      title: "RSE en Sector Minero",
      company: "Corporación Minera Internacional",
      year: "2022",
      description: "Desarrollo de programa de responsabilidad social para operaciones en 5 países.",
      impact: "Certificación ISO 26000",
    },
    {
      title: "Ética Digital Startup",
      company: "TechHub Latinoamérica",
      year: "2023",
      description: "Marco ético para startups tecnológicas en manejo de datos y privacidad.",
      impact: "50+ startups certificadas",
    },
  ]

  const certifications = [
    {
      title: "Máster en Administración",
      institution: "Universidad de Negocios",
      year: "2010",
      specialization: "Responsabilidad Social Empresarial",
    },
    {
      title: "Certificación RSE",
      institution: "Organización de las Naciones Unidas",
      year: "2016",
      specialization: "Pacto Mundial y Objetivos de Desarrollo Sostenible",
    },
    {
      title: "Liderazgo Ético Avanzado",
      institution: "Harvard Business School",
      year: "2019",
      specialization: "Executive Education Program",
    },
  ]

  const consultingAreas = [
    "Responsabilidad Social Empresarial",
    "Implementación de Códigos Éticos",
    "Gestión del Cambio Organizacional",
    "Liderazgo Ético y Sostenible",
    "Ética en Transformación Digital",
    "Compliance y Gobernanza",
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/autores">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver a Autores
                </Button>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-bold text-slate-900">Diego Zavaleta</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Diego Mauricio Zavaleta Osorio</h1>
                <p className="text-xl text-slate-600 mb-6">Consultor en Responsabilidad Social</p>
                <p className="text-slate-700 leading-relaxed">
                  Máster en Administración con especialización en Responsabilidad Social Empresarial. Experto en
                  implementación práctica de principios éticos en organizaciones de diversos sectores, con un enfoque
                  innovador en la transformación digital ética.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-slate-900 hover:bg-slate-800 text-white">
                  <Mail className="w-4 h-4 mr-2" />
                  Contactar
                </Button>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                    <Twitter className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">40+</div>
                  <div className="text-sm text-slate-600">Empresas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">10+</div>
                  <div className="text-sm text-slate-600">Años Consultoría</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">25+</div>
                  <div className="text-sm text-slate-600">Conferencias</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp"
                  alt="Diego Mauricio Zavaleta Osorio"
                  className="w-full rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-slate-200 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-12 h-12 text-slate-300 mx-auto mb-6" />
          <blockquote className="text-2xl md:text-3xl font-light text-slate-700 leading-relaxed mb-8">
            "La verdadera transformación organizacional ocurre cuando los principios éticos se convierten en acciones
            concretas que impactan positivamente a todos los stakeholders."
          </blockquote>
          <div className="text-slate-500">
            <p className="font-medium">Diego Zavaleta</p>
            <p className="text-sm">Consultor en RSE</p>
          </div>
        </div>
      </section>

      {/* Consulting Areas */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Áreas de Consultoría</h2>
            <p className="text-xl text-slate-600">Especialidades en transformación ética organizacional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {consultingAreas.map((area, index) => (
              <Card key={index} className="border-0 shadow-sm bg-white">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900">{area}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Proyectos Destacados</h2>
            <p className="text-xl text-slate-600">Casos de éxito en implementación ética</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded">{project.year}</span>
                    <Award className="w-5 h-5 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-slate-600 font-medium text-sm mb-3">{project.company}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="bg-slate-50 p-3 rounded-lg">
                    <p className="text-slate-800 font-medium text-sm">
                      <strong>Impacto:</strong> {project.impact}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Formación y Certificaciones</h2>
            <p className="text-xl text-slate-600">Educación continua y reconocimientos internacionales</p>
          </div>

          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-semibold text-slate-900">{cert.title}</h3>
                        <span className="text-slate-500 text-sm">{cert.year}</span>
                      </div>
                      <p className="text-slate-600 font-medium mb-2">{cert.institution}</p>
                      <p className="text-slate-600 text-sm">{cert.specialization}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking & Mentoring */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Conferencista y Mentor</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Diego es un reconocido conferencista internacional, habiendo presentado en más de 25 eventos sobre ética
                empresarial, RSE y liderazgo sostenible. También mentora a líderes empresariales en su transformación
                hacia prácticas más éticas.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full mr-3"></div>
                  <span className="text-slate-600">Conferencias internacionales en 8 países</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full mr-3"></div>
                  <span className="text-slate-600">Mentor de 50+ líderes empresariales</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full mr-3"></div>
                  <span className="text-slate-600">Keynote speaker en eventos corporativos</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full mr-3"></div>
                  <span className="text-slate-600">Panelista en foros de sostenibilidad</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <div className="space-y-4">
                      <div>
                        <div className="text-3xl font-bold text-slate-900">5000+</div>
                        <div className="text-slate-600">Profesionales Impactados</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-slate-900">25+</div>
                        <div className="text-slate-600">Conferencias Internacionales</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-slate-900">8</div>
                        <div className="text-slate-600">Países Visitados</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">¿Listo para transformar tu organización?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Diego está disponible para consultoría estratégica, implementación de programas RSE y conferencias
            corporativas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              <Mail className="w-4 h-4 mr-2" />
              Solicitar Consultoría
            </Button>
            <Link href="/articulos">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                Leer Sus Artículos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
