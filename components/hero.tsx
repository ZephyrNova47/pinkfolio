"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, ChevronDown, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [text, setText] = useState("")
  const fullText = "AI & Backend Developer"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 gradient-bg relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/5 rounded-full blur-lg animate-bounce delay-500" />

      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text">Dang Truc Dev</h1>
              <Sparkles className="h-8 w-8 text-primary animate-pulse delay-500" />
            </div>
            <div className="text-xl md:text-2xl text-muted-foreground font-mono h-8">
              <span>{text}</span>
              <span className="animate-pulse text-primary">|</span>
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in delay-300">
          Third-year Computer Science student at VNU-UET, expected to graduate in June 2026.
          I have experience in AI/ML research and have built real-world systems powered by AI. I'm passionate about artificial intelligence and backend development. I enjoy turning smart ideas into scalable, production-ready products.
          </p>
          {/* 
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in delay-500">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              Download Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 bg-transparent"
            >
              <Mail className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>
          </div> */}

          <div className="flex items-center justify-center space-x-6 animate-fade-in delay-700 gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 hover:scale-110 transition-all duration-300 hover:bg-primary/10 hover:text-primary rounded-full"
            >
              <Github className="h-6 w-6" />
              <a href="https://github.com/ZephyrNova47" target="_blank" rel="noopener noreferrer">Github</a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 hover:scale-110 transition-all duration-300 hover:bg-primary/10 hover:text-primary rounded-full"
            >
              <Linkedin className="h-6 w-6" />
              <a href="https://www.linkedin.com/in/dtrucinuet/" target="_blank" rel="noopener noreferrer">LinkdIn</a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 hover:scale-110 transition-all duration-300 hover:bg-primary/10 hover:text-primary rounded-full"
            >
              <Mail className="h-6 w-6" />
              <a href="mailto:dangdaoxuantruc.work@gmail" target="_blank" rel="noopener noreferrer">Gmail</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-primary" />
        </div>
      </div>
    </section>
  )
}
