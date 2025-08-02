"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail, Linkedin, Twitter, BookOpen, Award, Users, Quote, Download } from "lucide-react"
import Link from "next/link"

export default function JessicaRodriguezProfile() {
  const publications = [
    {
      title: "Ética Profesional en el Siglo XXI",
      type: "Libro",
      year: "2023",
      description: "Una guía completa sobre la aplicación de principios éticos en el mundo profesional moderno.",
    },
    {
      title: "Códigos de Conducta Organizacional",
      type: "Libro",
      year: "2022",
      description: "Metodologías para el desarrollo e implementación de códigos éticos efectivos.",
    },
    {
      title: "Valores en Acción: Transformando Culturas Corporativas",
      type: "Libro",
      year: "2021",
      description: "Casos de estudio sobre la transformación ética en organizaciones latinoamericanas.",
    },
  ]

  const courses = [
    "Fundamentos de Ética Aplicada",
    "Desarrollo de Códigos de Conducta",
    "Liderazgo Ético y Responsable",
    "Filosofía Moral en el Ámbito Profesional",
  ]

  const achievements = [
    {
      title: "Doctora en Filosofía",
      institution: "Universidad Nacional",
      year: "2008",
      description: "Especialización en Ética Aplicada y Filosofía Moral",
    },
    {
      title: "Certificación Internacional en Ética Empresarial",
      institution: "Ethics & Compliance Initiative",
      year: "2015",
      description: "Reconocimiento internacional en ética corporativa",
    },
    {
      title: "Premio a la Excelencia Académica",
      institution: "Asociación de Filósofos",
      year: "2020",
      description: "Por contribuciones destacadas en ética profesional",
    },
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
              <h1 className="text-xl font-bold text-slate-900">Jessica Rodríguez</h1>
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
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Jessica Guadalupe Rodríguez Chim</h1>
                <p className="text-xl text-slate-600 mb-6">Especialista en Ética Profesional</p>
                <p className="text-slate-700 leading-relaxed">
                  Doctora en Filosofía con especialización en Ética Aplicada. Con más de 15 años de experiencia en el
                  desarrollo de códigos de conducta organizacional y formación en valores profesionales, ha transformado
                  la cultura ética de decenas de organizaciones.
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
                  <div className="text-2xl font-bold text-slate-900">15+</div>
                  <div className="text-sm text-slate-600">Años Experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">50+</div>
                  <div className="text-sm text-slate-600">Organizaciones</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">3</div>
                  <div className="text-sm text-slate-600">Libros</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/concepto-collage-html-css-persona-1-1024x683.jpg-rZCxmg88IQiMLiw2Rp9ZqeEA8OYCzK.jpeg"
                  alt="Jessica Guadalupe Rodríguez Chim"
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
            "La ética no es un lujo en el mundo profesional, es una necesidad fundamental que define la sostenibilidad y
            el éxito a largo plazo de cualquier organización."
          </blockquote>
          <div className="text-slate-500">
            <p className="font-medium">Jessica Rodríguez</p>
            <p className="text-sm">Doctora en Filosofía</p>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Áreas de Especialización</h2>
            <p className="text-xl text-slate-600">Campos de expertise y conocimiento profundo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Ética Aplicada",
              "Códigos de Conducta",
              "Formación en Valores",
              "Filosofía Moral",
              "Responsabilidad Social",
              "Cultura Organizacional",
            ].map((expertise, index) => (
              <Card key={index} className="border-0 shadow-sm bg-white">
                <CardContent className="p-6 text-center">
                  <Award className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900">{expertise}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Publicaciones</h2>
            <p className="text-xl text-slate-600">Libros y obras destacadas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publications.map((publication, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <BookOpen className="w-6 h-6 text-slate-600 mr-3" />
                    <span className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {publication.type} • {publication.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">{publication.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{publication.description}</p>
                  <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Ver Detalles
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Background */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Formación y Logros</h2>
            <p className="text-xl text-slate-600">Trayectoria académica y reconocimientos</p>
          </div>

          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-semibold text-slate-900">{achievement.title}</h3>
                        <span className="text-slate-500 text-sm">{achievement.year}</span>
                      </div>
                      <p className="text-slate-600 font-medium mb-2">{achievement.institution}</p>
                      <p className="text-slate-600 text-sm">{achievement.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Experiencia Docente</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Con 12 años de experiencia como profesora universitaria, Jessica ha formado a cientos de profesionales
                en los principios fundamentales de la ética aplicada y la responsabilidad social.
              </p>
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900 mb-3">Cursos Impartidos:</h3>
                {courses.map((course, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-slate-400 rounded-full mr-3"></div>
                    <span className="text-slate-600">{course}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-8">
                  <div className="text-center">
                    <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <div className="space-y-4">
                      <div>
                        <div className="text-3xl font-bold text-slate-900">500+</div>
                        <div className="text-slate-600">Estudiantes Formados</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-slate-900">12</div>
                        <div className="text-slate-600">Años de Docencia</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-slate-900">4.9/5</div>
                        <div className="text-slate-600">Evaluación Promedio</div>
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
          <h2 className="text-3xl font-bold text-white mb-6">¿Interesado en colaborar?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Jessica está disponible para consultoría, conferencias y desarrollo de programas de ética organizacional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              <Mail className="w-4 h-4 mr-2" />
              Contactar Directamente
            </Button>
            <Link href="/articulos">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                Ver Sus Artículos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
