'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ChevronDown, Star, MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Music } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const treatments = [
    {
      title: 'Toxina Botulínica',
      description: 'Reduz linhas de expressão e previne novas marcas',
      image: '/botox-treatment.jpg'
    },
    {
      title: 'Preenchimento Facial',
      description: 'Restaura volume e contorno facial natural',
      image: '/facial-filler.jpg'
    },
    {
      title: 'Skinbooster',
      description: 'Hidratação profunda para pele luminosa',
      image: '/skinbooster.jpg'
    },
    {
      title: 'Harmonização Orofacial',
      description: 'Equilíbrio e harmonia para seu sorriso',
      image: '/orofacial.jpg'
    },
    {
      title: 'Bioestimuladores de Colágeno',
      description: 'Estimula produção natural de colágeno',
      image: '/collagen.jpg'
    },
    {
      title: 'Peeling Químico',
      description: 'Renovação celular e pele uniforme',
      image: '/peeling.jpg'
    }
  ]

  const testimonials = [
    {
      name: 'Ana Carolina',
      text: 'Profissional incrível, atendimento impecável e resultado além das expectativas!',
      rating: 5
    },
    {
      name: 'Mariana Silva',
      text: 'O cuidado e a atenção aos detalhes fazem toda a diferença. Recomendo!',
      rating: 5
    },
    {
      name: 'Patrícia Oliveira',
      text: 'Finalmente encontrei uma profissional que entende realmente o que eu preciso.',
      rating: 5
    },
    {
      name: 'Camila Santos',
      text: 'Ambiente acolhedor e tratamento personalizado. Voltarei com certeza!',
      rating: 5
    }
  ]

  const values = [
    {
      title: 'Confiança',
      description: 'Relacionamento transparente e de respeito com cada paciente.',
      icon: '🤝'
    },
    {
      title: 'Excelência',
      description: 'Técnicas modernas e seguras, com resultados comprovados.',
      icon: '🌟'
    },
    {
      title: 'Integridade',
      description: 'Atendimento ético e focado no seu bem-estar.',
      icon: '💎'
    }
  ]

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header/Navbar */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-serif font-bold text-black">BE</div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {['home', 'sobre', 'tratamentos', 'resultados', 'contato'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-sm uppercase tracking-wider text-gray-700 hover:text-black transition-colors whitespace-nowrap"
                >
                  {item === 'home' ? 'Início' : 
                   item === 'sobre' ? 'Sobre Mim' :
                   item === 'tratamentos' ? 'Tratamentos' :
                   item === 'resultados' ? 'Resultados' : 'Contato'}
                </button>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="flex items-center space-x-2 md:space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                className="hidden md:flex border-black text-black hover:bg-black hover:text-white"
                onClick={() => scrollToSection('contato')}
              >
                Agende Sua Consulta
              </Button>
              <Button 
                size="sm" 
                className="bg-green-500 hover:bg-green-600 text-white"
                onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.jpg"
            alt="Professional aesthetic clinic"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 z-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                Cuide da sua beleza<br />
                <span className="text-beige-100">com confiança</span>
              </h1>
              <p className="text-lg md:text-xl text-beige-50 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Tratamentos personalizados para valorizar sua melhor versão.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800 text-lg px-6 md:px-8 py-4"
                  onClick={() => scrollToSection('contato')}
                >
                  Agendar Consulta Agora
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-black text-lg px-6 md:px-8 py-4"
                  onClick={() => scrollToSection('tratamentos')}
                >
                  Conhecer Tratamentos
                </Button>
              </div>
            </div>
            
            <div className="relative lg:block hidden">
              <div className="aspect-square bg-gradient-to-br from-white/10 to-white/5 rounded-full overflow-hidden backdrop-blur-sm">
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🌸
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="valores" className="py-16 md:py-20 bg-beige-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">Nossos Valores</h2>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-0 shadow-lg bg-white hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <CardTitle className="text-xl font-serif text-black">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="sobre" className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="/professional-photo.jpg"
                  alt="Dra. Beatriz Costa - Profissional de estética avançada"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-6">Sobre Mim</h2>
              <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                Sou Dra. Beatriz Costa, especialista em estética avançada, apaixonada por transformar vidas através da autoestima e do cuidado personalizado.
              </p>
              <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
                Com mais de 10 anos de experiência e formação nas mais renomadas instituições, dedico-me a oferecer tratamentos que combinam segurança, inovação e resultados naturais.
              </p>
              <div className="grid grid-cols-3 gap-4 md:gap-6">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-serif font-bold text-black">10+</div>
                  <div className="text-xs md:text-sm text-gray-600">Anos de Experiência</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-serif font-bold text-black">5000+</div>
                  <div className="text-xs md:text-sm text-gray-600">Clientes Atendidos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-serif font-bold text-black">98%</div>
                  <div className="text-xs md:text-sm text-gray-600">Satisfação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section id="tratamentos" className="py-16 md:py-20 bg-beige-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">Nossos Tratamentos</h2>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Soluções personalizadas para realçar sua beleza natural</p>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {treatments.map((treatment, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden">
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={treatment.image}
                    alt={treatment.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl font-serif text-black">{treatment.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <CardDescription className="text-gray-600 mb-4">{treatment.description}</CardDescription>
                  <Button 
                    variant="outline" 
                    className="border-black text-black hover:bg-black hover:text-white"
                    onClick={() => scrollToSection('contato')}
                  >
                    Saiba Mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">O Que Dizem Nossas Clientes</h2>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg bg-beige-50">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-semibold text-black">{testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="resultados" className="py-16 md:py-20 bg-beige-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">Resultados Reais</h2>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Transformações que falam por si só</p>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="overflow-hidden group border-0 shadow-lg">
                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                    {item % 2 === 0 ? '✨' : '🌟'}
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Após {item} sessões de tratamento</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Boutique Office Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-beige-200 to-beige-300 rounded-lg overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-6xl md:text-8xl">
                  🏢
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-6">Consultório Boutique</h2>
              <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
                Um espaço acolhedor, moderno e projetado para proporcionar a melhor experiência em estética. Cada detalhe foi pensado para seu conforto e bem-estar.
              </p>
              <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
                Localizado em área privilegiada, com fácil acesso e estacionamento conveniente. Um ambiente que reflete a qualidade e exclusividade dos nossos tratamentos.
              </p>
              <Button 
                variant="outline" 
                className="border-black text-black hover:bg-black hover:text-white"
                onClick={() => scrollToSection('contato')}
              >
                Visitar Consultório
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 md:py-20 bg-beige-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-black mb-4">Entre em Contato</h2>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Estamos aqui para transformar sua autoestima</p>
            <div className="w-24 h-0.5 bg-black mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-black mb-1">Endereço</h3>
                  <p className="text-gray-600">Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-black mb-1">Telefone</h3>
                  <p className="text-gray-600">(11) 9999-8888</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <MessageCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-black mb-1">WhatsApp</h3>
                  <p className="text-gray-600">(11) 99999-8888</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-black mb-1">E-mail</h3>
                  <p className="text-gray-600">contato@beautycare.com.br</p>
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Mapa do Google</p>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <Card className="border-0 shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-black">Solicitar Atendimento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input id="name" placeholder="Seu nome completo" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input id="phone" placeholder="(11) 99999-8888" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" placeholder="seu@email.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea id="message" placeholder="Conte-nos como podemos ajudar..." rows={4} />
                </div>
                
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  Solicitar Atendimento
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">BE</h3>
              <p className="text-gray-400">Cuidado e excelência em estética avançada.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection('sobre')} className="hover:text-white transition-colors">Sobre Mim</button></li>
                <li><button onClick={() => scrollToSection('tratamentos')} className="hover:text-white transition-colors">Tratamentos</button></li>
                <li><button onClick={() => scrollToSection('contato')} className="hover:text-white transition-colors">Contato</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Siga-nos</h4>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Music className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Horário de Atendimento</h4>
              <p className="text-gray-400">
                Segunda a Sexta: 9h às 18h<br />
                Sábado: 9h às 13h
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 BE Beauty Care. Todos os direitos reservados.</p>
            <p className="mt-2 text-sm">Os resultados podem variar de pessoa para pessoa. Consulte um profissional especializado.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}