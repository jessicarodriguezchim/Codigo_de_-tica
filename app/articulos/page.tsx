"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, User, Clock, Tag } from "lucide-react"
import Link from "next/link"

export default function ArticulosPage() {
  const articles = [
    {
      title: "Los Fundamentos de la Ética Profesional",
      excerpt:
        "Un análisis profundo de los principios básicos que todo profesional debe conocer y aplicar en su práctica diaria.",
      author: "Jessica Rodríguez",
      date: "15 Enero 2024",
      readTime: "8 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/navegando-por-el-camino-etico-en-el-desarrollo-de-software_1-mdwpuIYln7oOntwm1BbWo3wh2yiTTT.webp",
      category: "Principios",
      slug: "fundamentos-etica-profesional",
      content:
        "La ética profesional constituye el marco fundamental que guía nuestras decisiones y acciones en el ámbito laboral. Este artículo explora los conceptos básicos y su aplicación práctica.",
      tags: ["Ética", "Fundamentos", "Profesionalismo"],
    },
    {
      title: "Aplicación Práctica de Normas Éticas",
      excerpt:
        "Casos reales y ejemplos concretos de cómo implementar un código de ética en el entorno laboral moderno.",
      author: "Diego Zavaleta",
      date: "12 Enero 2024",
      readTime: "10 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ingenieria-en-Desarrollo-y-Gestion-de-Software-nM95lixWYCZYpFMmzSPGhdPHvNwFh9.png",
      category: "Casos de Estudio",
      slug: "aplicacion-practica-normas",
      content:
        "La implementación efectiva de normas éticas requiere más que buenas intenciones. Analizamos casos reales y estrategias probadas para crear culturas éticas sólidas.",
      tags: ["Implementación", "Casos Reales", "Cultura Organizacional"],
    },
    {
      title: "El Compromiso Personal en la Ética",
      excerpt:
        "La importancia del compromiso individual y cómo cada profesional puede hacer la diferencia en su entorno.",
      author: "Jessica Rodríguez",
      date: "10 Enero 2024",
      readTime: "6 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/concepto-collage-html-css-persona-1-1024x683.jpg-rZCxmg88IQiMLiw2Rp9ZqeEA8OYCzK.jpeg",
      category: "Reflexión",
      slug: "compromiso-personal-etica",
      content:
        "El cambio ético comienza con cada individuo. Exploramos cómo el compromiso personal puede transformar organizaciones enteras.",
      tags: ["Compromiso", "Liderazgo", "Transformación"],
    },
    {
      title: "Ética en la Era Digital",
      excerpt:
        "Los nuevos desafíos éticos que presenta la tecnología y cómo adaptarnos a un mundo cada vez más conectado.",
      author: "Diego Zavaleta",
      date: "8 Enero 2024",
      readTime: "12 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/el-papel-critico-del-desarrollo-de-software-etico-en-la-sociedad-digital-de-hoy_1-G9fJaNAc49Voq126d3mMmwyRpD8CT5.webp",
      category: "Tecnología",
      slug: "etica-era-digital",
      content:
        "La revolución digital ha creado nuevos dilemas éticos. Analizamos los desafíos y oportunidades en el mundo tecnológico actual.",
      tags: ["Tecnología", "Privacidad", "Innovación"],
    },
    {
      title: "Construcción de Confianza Profesional",
      excerpt: "Estrategias para desarrollar y mantener la confianza en las relaciones profesionales a largo plazo.",
      author: "Jessica Rodríguez",
      date: "5 Enero 2024",
      readTime: "7 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trabajo-para-ingeniero-de-sistemas--TRcXS5FxUPYaJ0geMdKEEywwImJkMm.webp",
      category: "Relaciones",
      slug: "construccion-confianza-profesional",
      content:
        "La confianza es el fundamento de todas las relaciones profesionales exitosas. Descubre cómo construirla y mantenerla.",
      tags: ["Confianza", "Relaciones", "Comunicación"],
    },
    {
      title: "Liderazgo Ético en Tiempos de Crisis",
      excerpt:
        "Cómo mantener los principios éticos cuando las circunstancias son más desafiantes y las decisiones más difíciles.",
      author: "Diego Zavaleta",
      date: "3 Enero 2024",
      readTime: "9 min",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-952625346-612x612.jpg-m1xkoNWxjWcvMfVOe8m7Iq3MV3Lu1R.jpeg",
      category: "Liderazgo",
      slug: "liderazgo-etico-crisis",
      content:
        "Los verdaderos líderes éticos se revelan en momentos de crisis. Analizamos estrategias para mantener la integridad bajo presión.",
      tags: ["Liderazgo", "Crisis", "Toma de Decisiones"],
    },
  ]

  const categories = ["Todos", "Principios", "Casos de Estudio", "Reflexión", "Tecnología", "Relaciones", "Liderazgo"]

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
              <h1 className="text-xl font-bold text-slate-900">Artículos</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 pb-12 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Artículos sobre Ética Profesional</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Reflexiones profundas, casos de estudio y análisis especializados sobre la aplicación práctica de
              principios éticos en el mundo profesional.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={
                  index === 0
                    ? "bg-slate-900 hover:bg-slate-800"
                    : "border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <Link key={index} href={`/articulos/${article.slug}`}>
                <Card className="group border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-white cursor-pointer h-full">
                  <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                        <Tag className="w-3 h-3 mr-1" />
                        {article.category}
                      </span>
                      <span className="flex items-center text-xs text-slate-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 mb-3 group-hover:text-slate-700 transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                      {article.content}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-500">{article.author}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-500">{article.date}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Mantente Actualizado</h2>
          <p className="text-xl text-slate-600 mb-8">
            Recibe nuestros últimos artículos y reflexiones sobre ética profesional directamente en tu correo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
            <Button className="bg-slate-900 hover:bg-slate-800 text-white px-6">Suscribirse</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">¿Interesado en más contenido?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Explora nuestros principios fundamentales y conoce más sobre los autores.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/principios">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                Ver Principios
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
