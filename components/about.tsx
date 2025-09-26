import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Server, Code, Database, Heart, Sparkles } from "lucide-react"
import { ImageCarousel } from "./image-carousel"

export function About() {
  const skills = [
    "Python",
    "Java",
    "Go",
    "Spring Boot",
    "FastAPI",
    "MySQL",
    "SQLite",
    "PostgreSQL",
    "Minio",
    "Redis",
    "Docker",
    "AWS",
    "TensorFlow",
    "PyTorch",
    "LangChain",
    "LLMs",
    "RAG",
    "NextJs"
  ]

  const highlights = [
    {
      icon: Database,
      title: "Data-Centric Development",
      description:
        "Designing robust, reproducible pipelines with a focus on data quality, labeling, and preprocessing to drive better model performance",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description:
        "Working with deep learning models, LLMs, and multi-agent systems using frameworks like PyTorch, TensorFlow, and LangChain",
    },
    {
      icon: Server,
      title: "Backend Engineering",
      description:
        "Building clean, maintainable systems using Clean Architecture and design patterns — from REST APIs to scalable microservices",
    },
  ];


  const personalImages = [
    {
      src: "/trip.jpg?height=400&width=600",
      alt: "Dtruc in ISE Summer Trip 2025",
      caption: "Dtruc in ISE Summer Trip 2025",
    },
    {
      src: "/TechSpark.jpg?height=400&width=600",
      alt: "Speaking at Tech Spark 2025",
      caption: "Speaking at Tech Spark 2025",
    },
    {
      src: "/SVNCKH.jpg?height=400&width=600",
      alt: "Team collaboration",
      caption: "Collaborating with my amazing team",
    },
    {
      src: "/favorite.jpg?height=400&width=600",
      alt: "Coding setup",
      caption: "Other activities I enjoy",
    },
    {
      src: "/OO.jpg?height=400&width=600",
      alt: "hehe",
      caption: "O.O",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 gradient-bg">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">About Me</h2>
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
  I have over a year of experience as a research assistant in AI/ML, and I’ve also contributed to the development of an interactive education platform aligned with Vietnam’s MOET curriculum.  
  I'm passionate about both AI and backend development, as I enjoy building intelligent systems that are production-ready, efficient, and scalable.  
  I’m always eager to learn from real-world projects where smart technologies meet clean, well-designed system architecture.
</p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Carousel */}
          <div className="order-2 lg:order-1">
            <ImageCarousel images={personalImages} />
          </div>

          {/* Personal Story */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">My Journey</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I enjoy coding every day especially backend stuff. 
                Building smart, reliable systems that actually work makes me happy. 
                Still learning, still loving it!


              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">What Drives Me</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I'm passionate about building technology that empowers people and even more passionate about breaking the myth that women don't belong in tech. 
                I love backend development, enjoy mentoring aspiring devs, and stay curious about the latest in AI. 
                Code speaks louder than stereotypes.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 justify-center">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-border/50"
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300 shadow-lg">
                  <highlight.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-3 text-lg">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default text-sm py-2 px-4 rounded-full shadow-sm hover:shadow-md hover:scale-105 bg-card/50 backdrop-blur-sm border-border/50"
              >
                {skill}
              </Badge>
            ))}
          </div>  
        </div>
      </div>
    </section>
  )
}
