"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail, Linkedin, Twitter, BookOpen, Award, Users } from "lucide-react"
import Link from "next/link"

export default function AutoresPage() {
  const authors = [
    {
      name: "Jessica Guadalupe Rodríguez Chim",
      slug: "jessica-rodriguez",
      title: "Especialista en Ética Profesional",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/concepto-collage-html-css-persona-1-1024x683.jpg-rZCxmg88IQiMLiw2Rp9ZqeEA8OYCzK.jpeg",
      bio: "Doctora en Filosofía con especialización en Ética Aplicada. Con más de 15 años de experiencia en el desarrollo de códigos de conducta organizacional y formación en valores profesionales.",
      expertise: [
        "Ética Aplicada",
        "Códigos de Conducta",
        "Formación en Valores",
        "Filosofía Moral",
        "Responsabilidad Social",
      ],
      achievements: [
        "Autora de 3 libros sobre ética profesional",
        "Consultora para más de 50 organizaciones",
        "Profesora universitaria por 12 años",
        "Certificación en Ética Empresarial",
      ],
      articles: [
        "Los Fundamentos de la Ética Profesional",
        "El Compromiso Personal en la Ética",
        "Construcción de Confianza Profesional",
      ],
      contact: {
        email: "jessica.rodriguez@etica.com",
        linkedin: "jessica-rodriguez-etica",
        twitter: "@JessicaEtica",
      },
    },
    {
      name: "Diego Mauricio Zavaleta Osorio",
      slug: "diego-zavaleta",
      title: "Consultor en Responsabilidad Social",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp",
      bio: "Máster en Administración con especialización en Responsabilidad Social Empresarial. Experto en implementación práctica de principios éticos en organizaciones de diversos sectores.",
      expertise: [
        "Responsabilidad Social",
        "Ética Empresarial",
        "Implementación Organizacional",
        "Gestión del Cambio",
        "Liderazgo Ético",
      ],
      achievements: [
        "Implementó códigos éticos en 40+ empresas",
        "Certificación en RSE por la ONU",
        "Conferencista internacional",
        "Mentor de líderes empresariales",
      ],
      articles: [
        "Aplicación Práctica de Normas Éticas",
        "Ética en la Era Digital",
        "Liderazgo Ético en Tiempos de Crisis",
      ],
      contact: {
        email: "diego.zavaleta@etica.com",
        linkedin: "diego-zavaleta-rse",
        twitter: "@DiegoEticaRSE",
      },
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
              <h1 className="text-xl font-bold text-slate-900">Autores</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Conoce a los Autores</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Profesionales destacados con amplia experiencia en ética, responsabilidad social y desarrollo
              organizacional, comprometidos con la excelencia en todas sus dimensiones.
            </p>
          </div>
        </div>
      </section>

      {/* Authors Profiles */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {authors.map((author, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                {/* Author Image */}
                <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="relative">
                    <img
                      src={author.image || "/placeholder.svg"}
                      alt={author.name}
                      className="w-full rounded-2xl shadow-2xl"
                    />
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-slate-900 rounded-2xl flex items-center justify-center">
                      <BookOpen className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">{author.name}</h2>
                    <p className="text-xl text-slate-600 mb-4">{author.title}</p>
                    <p className="text-slate-700 leading-relaxed">{author.bio}</p>
                  </div>

                  {/* Expertise */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <Award className="w-5 h-5 mr-2" />
                      Áreas de Especialización
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {author.expertise.map((skill, skillIndex) => (
                        <span key={skillIndex} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Logros Destacados
                    </h3>
                    <ul className="space-y-2">
                      {author.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-slate-600 text-sm">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact & Actions */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href={`/autores/${author.slug}`}>
                      <Button className="bg-slate-900 hover:bg-slate-800 text-white">Ver Perfil Completo</Button>
                    </Link>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="border-slate-300 text-slate-700 bg-transparent">
                        <Twitter className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles by Authors */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Artículos Recientes</h2>
            <p className="text-xl text-slate-600">Las últimas reflexiones y análisis de nuestros autores</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {authors.map((author, authorIndex) => (
              <Card key={authorIndex} className="border-0 shadow-lg bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mr-4">
                      <BookOpen className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{author.name}</h3>
                      <p className="text-sm text-slate-600">{author.title}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {author.articles.map((article, articleIndex) => (
                      <div
                        key={articleIndex}
                        className="p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <p className="text-slate-800 font-medium text-sm">{article}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link href="/articulos">
                      <Button
                        variant="outline"
                        className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
                      >
                        Ver Todos los Artículos
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">¿Quieres colaborar con nosotros?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Si compartes nuestra pasión por la ética profesional, nos encantaría conocer tu perspectiva.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              Contactar
            </Button>
            <Link href="/articulos">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                Leer Artículos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
