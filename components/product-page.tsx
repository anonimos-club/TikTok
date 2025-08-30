"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Share2,
  ShoppingCart,
  Star,
  ChevronLeft,
  ChevronRight,
  X,
  MoreHorizontal,
  Truck,
  Shield,
  ChevronRightIcon,
  Bookmark,
  MessageCircle,
  Store,
  ChevronDown,
} from "lucide-react"

export function ProductPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 27,
    seconds: 17,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const productImages = [
    "/lego-banner-1.webp",
    "/lego-banner-2.webp",
    "/new-banner-1.png",
    "/new-banner-2.png",
    "/new-banner-3.png",
    "/new-banner-4.png",
    "/new-banner-5.png",
    "/new-banner-6.png",
    "/new-banner-7.png",
    "/new-banner-8.png",
  ]

  const reviews = [
    {
      name: "Ana Silva",
      avatar: "AS",
      profileImage: "/ana-silva-profile.jpg",
      rating: 5,
      comment:
        "Excelente custo-benefício e visual incrível. A montagem foi divertida e meu filho adorou o resultado. Uma ótima alternativa aos modelos mais caros como o Bugatti ou o GT3. Vale muito a pena!",
      photos: 3,
    },
    {
      name: "Carlos Santos",
      avatar: "CS",
      profileImage: "/carlos-santos-profile.jpg",
      rating: 5,
      comment:
        "Comprei por curiosidade e me surpreendi. O modelo é muito bem feito, cheio de detalhes, e meu filho ficou encantado. Passamos um tempo de qualidade montando juntos. Pelo preço, entrega muito mais do que eu esperava. Recomendo sem pensar duas vezes!",
      photos: 2,
    },
    {
      name: "Maria Oliveira",
      avatar: "MO",
      profileImage: "/maria-oliveira-profile.jpg",
      rating: 5,
      comment:
        "Não esperava tanto por esse valor. O design é impressionante e a montagem foi uma ótima atividade em família. Meu filho ficou empolgado do começo ao fim. Um modelo bonito, bem pensado e que realmente vale o investimento.",
      photos: 2,
    },
  ]

  const relatedProducts = [
    { name: "LEGO Creator 3-em-1", price: "R$ 89,90", image: "/lego-creator-set.png" },
    { name: "LEGO Friends Casa", price: "R$ 159,90", image: "/lego-friends-house.png" },
    { name: "LEGO Technic Carro", price: "R$ 199,90", image: "/lego-technic-car.png" },
    { name: "LEGO City Bombeiros", price: "R$ 129,90", image: "/lego-city-fire-truck.png" },
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  return (
    <div className="min-h-screen bg-background pb-20 max-w-md mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <X className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Product Images Carousel */}
      <div className="relative w-full">
        <div className="aspect-square bg-gray-100 overflow-hidden relative">
          <img
            src={productImages[currentImageIndex] || "/placeholder.svg"}
            alt="Produto"
            className="w-full h-full object-contain bg-white"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-sm h-8 w-8"
            onClick={prevImage}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-sm h-8 w-8"
            onClick={nextImage}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            {currentImageIndex + 1}/{productImages.length}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-3 space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-red-600 hover:bg-red-600 text-white font-bold text-xs px-1.5 py-0.5 rounded">
              -90%
            </Badge>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-pink-600">R$ 87,40</span>
              <span className="text-base text-gray-500 line-through">R$ 1.998,90</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-red-600 bg-red-50 rounded-lg px-3 py-2 animate-pulse">
            <span className="text-sm font-bold">OFERTA RELÂMPAGO</span>
            <div className="flex items-center gap-1 text-sm font-mono font-bold">
              <span>{String(timeLeft.hours).padStart(2, "0")}</span>
              <span>:</span>
              <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span>:</span>
              <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="bg-pink-100 rounded-lg px-3 py-2 flex items-center justify-between">
            <span className="text-pink-600 font-semibold text-sm">Compre R$ 100,00 e ganhe R$ 30,00</span>
            <ChevronRightIcon className="w-4 h-4 text-pink-600 flex-shrink-0" />
          </div>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h1 className="text-lg font-bold text-balance leading-tight mb-2">
              LEGO Technic ─ 42096 Porsche 911 RSR ─ Kit de construção (1580 peças)
            </h1>

            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.3</span>
              <span className="text-blue-600 text-sm">(1,5 mil)</span>
              <span className="text-gray-600 text-sm ml-2">21.6K vendidos</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8">
            <Bookmark className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-2 border-t pt-3">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-gray-600" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-teal-600 font-semibold text-sm">Frete grátis</span>
                <span className="text-black text-sm">Receba em até 3 Dias úteis</span>
              </div>
            </div>
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
          </div>

          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-600" />
            <div className="flex-1">
              <span className="text-black text-sm">Devoluções gratuitas em 30 dias • Cancelamento fácil...</span>
            </div>
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Product Description */}
      <Card className="mx-4 mb-3 p-3">
        <h3 className="font-semibold mb-2 text-base">Descrição do Produto</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Comemore um ícone de excelência em engenharia com o LEGO® Technic™ 42096 Porsche 911 RSR. Desenvolvido em
          parceria com a Porsche, esta réplica autêntica captura a aparência imponente do veículo com seus contornos
          nítidos e detalhes aerodinâmicos, incluindo uma asa traseira com suportes em formato de "pescoço de cisne",
          difusor traseiro estendido e espelhos laterais especialmente projetados. As funções incluem um diferencial
          visível e funcional, suspensão independente e um motor boxer de seis cilindros com pistões móveis posicionados
          à frente do eixo traseiro. O cockpit acessível conta com tela de radar, direção funcional, sistema de extintor
          de incêndio e até mesmo um mapa da pista de Laguna Seca impresso na porta do motorista. Este incrível modelo
          LEGO Technic Porsche 911 RSR é uma peça de exposição perfeita para casa ou escritório! Inclui 1.580 peças e é
          adequado para maiores de 10 anos.
        </p>
      </Card>

      {/* Reviews */}
      <Card className="mx-4 mb-3 p-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-base">Avaliações dos clientes (1,5 mil)</h3>
          <div className="flex items-center gap-1 text-blue-600 text-sm">
            <span>Ver mais</span>
            <ChevronRightIcon className="w-3 h-3" />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold">4.3</span>
          <span className="text-gray-500">/5</span>
          <div className="flex">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <Star className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />
          </div>
        </div>

        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div key={index} className="space-y-2">
              <div className="flex gap-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={review.profileImage || "/placeholder.svg"} alt={review.name} />
                  <AvatarFallback className="text-sm font-medium">{review.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{review.name}</span>
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{review.comment}</p>
                </div>
              </div>

              <div className="flex gap-2 ml-11">
                {index === 0 && (
                  <>
                    <img
                      src="/primeiro-depoimento-foto-1.jpg"
                      alt="Foto do depoimento 1"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                    <img
                      src="/primeiro-depoimento-foto-2.jpg"
                      alt="Foto do depoimento 2"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                    <img
                      src="/primeiro-depoimento-foto-3.jpg"
                      alt="Foto do depoimento 3"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                  </>
                )}
                {index === 1 && (
                  <>
                    <img
                      src="/segundo-depoimento-foto-1.jpg"
                      alt="Foto do depoimento 1"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                    <img
                      src="/segundo-depoimento-foto-2-new.jpg"
                      alt="Foto do depoimento 2"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                  </>
                )}
                {index === 2 && (
                  <>
                    <img
                      src="/terceiro-depoimento-foto-1.jpg"
                      alt="Foto do depoimento 1"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                    <img
                      src="/terceiro-depoimento-foto-2.jpg"
                      alt="Foto do depoimento 2"
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Store Reviews Section */}
      <Card className="mx-4 mb-3 p-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-base">Avaliações da loja (7,3 mil)</h3>
          <ChevronRightIcon className="w-4 h-4 text-gray-400" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          <Badge variant="outline" className="whitespace-nowrap text-xs px-2 py-1 bg-gray-100 flex-shrink-0">
            Inclui imagens ou vídeos(678)
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap text-xs px-2 py-1 bg-gray-100 flex-shrink-0">
            5 ⭐ (4,4 mil)
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap text-xs px-2 py-1 bg-gray-100 flex-shrink-0">
            4 ⭐ (659)
          </Badge>
        </div>
      </Card>

      {/* LEGO Store verification section */}
      <Card className="mx-4 mb-4 p-3">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 flex-shrink-0">
            <img src="/lego-logo-new.png" alt="LEGO Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-base">Lego Brasil</h3>
            <p className="text-xs text-gray-600">Loja verificada por TikTok Shop</p>
          </div>
        </div>
      </Card>

      <div className="bg-gray-50 px-4 py-6 space-y-6">
        {/* TikTok Shop Logo */}
        <div className="flex justify-center">
          <img src="/tiktok-shop-logo.png" alt="TikTok Shop" className="h-8" />
        </div>

        {/* Footer Links */}
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-900">Informações da empresa</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-900">Suporte ao cliente</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-900">Políticas e aspectos legais</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* App Download Buttons */}
        <div className="flex flex-col gap-3 items-center">
          <img src="/app-store-badge.png" alt="Download on App Store and Google Play" className="w-48" />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-3 z-50 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-0.5 min-w-0">
            <Store className="w-4 h-4 text-gray-600" />
            <span className="text-[10px] text-gray-600">Loja</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 min-w-0">
            <MessageCircle className="w-4 h-4 text-gray-600" />
            <span className="text-[10px] text-gray-600">Chat</span>
          </div>
          <Button
            variant="outline"
            className="flex-1 h-9 bg-gray-100 border-gray-300 text-black font-medium rounded-full text-xs px-2 min-w-0"
          >
            <span className="truncate">Adicionar</span>
          </Button>
          <Button
            className="flex-1 h-9 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full text-xs px-2 min-w-0"
            onClick={() => (window.location.href = "https://pay.tarifapagamento-agora.shop/ODAK3LlLxNo3E6V")}
          >
            <span className="truncate">Comprar</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
