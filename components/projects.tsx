"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Play, FileText, Airplay, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"

export function Projects() {
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState<{
    type: "" | "video" | "docs";
    title: string;
    url: string;
  }>({
    type: "",
    title: "",
    url: ""
  })
  
  const openModal = (type: "video" | "docs", title: string, url: string) => {
    setModalContent({ type, title, url })
    setShowModal(true)
  }
  
  // Convert Google Drive links to embedded format
  const getEmbedUrl = (url: string, type: "video" | "docs" | ""): string => {
    // For Google Drive documents
    if (type === "docs") {
      // Convert format from: https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
      // To: https://drive.google.com/file/d/{FILE_ID}/preview
      return url.replace(/\/view.*$/, '/preview')
    }
    // For Google Drive videos
    else if (type === "video") {
      // Convert format from: https://drive.google.com/file/d/{FILE_ID}/view?usp=sharing
      // To: https://drive.google.com/file/d/{FILE_ID}/preview
      return url.replace(/\/view.*$/, '/preview')
    }
    return url
  }

  const projects = [
    {
      title: "Auto Review Platform",
      header: "AI-powered code review and grading system designed for educational institutions.",

      description:
        "Automates student code evaluation using AI. Includes fully implemented RBAC. Courses and assignments can be migrated across subjects and reused. The system is pre-deployed and ready to use.",
      addition: "This product is ready for commercialization and can be hosted as a dedicated instance for individual clients. Contact me to request an admin account or to discuss deployment options.",
      image: "/neurade.png?height=200&width=400",
      technologies: ["Go", "Python", "LangChain", "RAG", "Multi-Agent", "PostgreSQL", "Minio", "JWT"],
      links: {
        demo: "https://neurade.dangtruc.info/login",
        github: "https://github.com/ZephyrNova47/Neurade-Sample-Backend",
        video: "https://drive.google.com/file/d/1N8wRpzSBZ8keU-THL9Fdl8rXtUdQcQiI/view?usp=drive_link",
        docs: "https://drive.google.com/file/d/1UYENe4-Yx4hr8ZByHyafOwlStpj6Ux2M/view?usp=drive_link",
      },
      featured: true,
    },
    {
      title: "Thi De Education System",
      header: "E-learning platform aligned with the MOET 2025 curriculum, designed to enhance engagement and support personalized learning for high school students.",
      description:
        "The system supports building a large scale question bank through real time document uploads and automatic OCR processing.",
      addition: "It’s ready for deployment and can be customized for institutional use. Contact me to request an admin account for the demo version.",
      image: "/thide.png?height=200&width=400",
      technologies: ["Go", "Java", "Spring Boot", "Redis", "PostgreSQL", "Minio", "Docker", "ReactJs"],
      links: {
        // github: "#",
        demo: "http://thide.dangtruc.info/",
        // docs: "#",
      },
      featured: true,
    },
    {
      title: "AuthStream",
      header: "Authstream - Lightweight, self-hosted authentication & authorization system",
      description:
        "Co-designed a secure and high-performance auth system using Spring Boot and JWT, supporting both RBAC and ABAC models. Integrated real-time data synchronization between services via Debezium (CDC) and Redis Streams",
      addition: "Authstream is fully self-hosted and ready for integration into modern service-oriented architectures.",
      image: "/logo.jpeg?height=200&width=400",
      technologies: ["Go", "Java", "Spring Boot", "Redis", "PostgreSQL", "RedisStream", "Docker", "Debezium"],
      links: {
        // github: "#",
        demo: "https://authstream.org/",
        // docs: "#",
      },
      featured: true,
    },
    {
      title: "LoomUI",
      header: " Automated UI Generation for ML Tasks",
      description:
        "LoomUI is an end-to-end framework that automatically generates full-featured, visually consistent, and task-aware user interfaces for machine learning applications.",
      addition: "I'm open to collaboration and further development of this product. Contact me if you'd like to build on top of it.",
      image: "/loomui.png?height=200&width=400",
      technologies: ["Python", "LangGraph", "Multi-Agent"],
      links: {
        github: "https://github.com/Cha-Len-From-ISE-Lab/LoomUI",
        // demo: "https://authstream.org/",
        // docs: "#",
      },
      featured: true,
    },
    {
      title: "Problematic Internet Use",
      description:
        "Built ML pipelines for PIU detection using tabular and time-series data, with advanced feature engineering and autoencoder-based imputation.",
      image: "/placeholder.svg?height=200&width=400",
      technologies: ["Python", "TensorFlow", "Pytorch"],
      links: {
        github: "https://github.com/ZephyrNova47/INT3405E_55_CMI_Kaggle_code",
        docs: "https://www.kaggle.com/competitions/child-mind-institute-problematic-internet-use/overview",
      },
      featured: false,
    },
    {
      title: "Signlingo",
      description:
        "An AI-powered platform for learning sign language online, with interactive lessons and intelligent video feedback.",
      image: "/signlingo.png?height=200&width=400",
      technologies: ["Python", "Deep Learning", "NextJs", "Multi-Agent"],
      links: {
        github: "https://github.com/ZephyrNova47/signlingo",
      },
      featured: false,
    },
    {
      title: "Gitstar Crawler",
      description:
        "Built a scalable web crawler to collect release information from the top 5000 most-starred GitHub repositories.",
      image: "/placeholder.svg?height=200&width=400",
      technologies: ["Go", "SQLite"],
      links: {
        github: "https://github.com/ZephyrNova47/github-repo-crawler",
      },
      featured: false,
    },
    // {
    //   title: "Natural Language Processing API",
    //   description:
    //     "RESTful API for text analysis including sentiment analysis, entity recognition, and text summarization.",
    //   image: "/placeholder.svg?height=200&width=400",
    //   technologies: ["Python", "FastAPI", "spaCy", "Transformers", "PostgreSQL"],
    //   links: {
    //     github: "#",
    //     docs: "#",
    //   },
    //   featured: false,
    // },
  ]

  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <>
      <section id="projects" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">Some of my recent work that I'm particularly proud of</p>
          </div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-2">
                      {project.links.demo && (
                        <Button asChild size="sm" variant="secondary">
                          <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                            <Play className="h-4 w-4 mr-1" />
                            Demo
                          </a>
                        </Button>
                      )}
                      {project.links.video && (
                        <Button 
                          size="sm" 
                          variant="secondary"
                          onClick={() => openModal("video", `${project.title} - Video`, project.links.video as string)}
                        >
                          <Airplay className="h-4 w-4 mr-1" />
                          Video
                        </Button>
                      )}
                      {project.links.github && (
                        <Button asChild size="sm" variant="secondary">
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-1" />
                            Code
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  {project.header && (
                    <p className="font-bold mt-2">{project.header}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-justify max-w-2xl mx-auto">{project.description}</p>
                  {project.addition && (
                <p className="italic text-sm text-muted-foreground mb-4 text-justify max-w-2xl mx-auto">
                  {project.addition}
                </p>
                  )}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    {project.links.demo && (
                      <Button asChild size="sm" variant="outline">
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Demo
                        </a>
                      </Button>
                    )}
                    {project.links.video && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => openModal("video", `${project.title} - Video`, project.links.video as string)}
                      >
                        <Airplay className="h-4 w-4 mr-1" />
                        Video
                      </Button>
                    )}
                    {project.links.github && (
                      <Button asChild size="sm" variant="outline">
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.links.docs && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => openModal("docs", `${project.title} - Documentation`, project.links.docs as string)}
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        Docs
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Other Projects Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center">Other Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      {project.links.github && (
                        <Button asChild size="sm" variant="outline">
                          <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                      {project.links.demo && (
                        <Button asChild size="sm" variant="outline">
                          <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                      {project.links.docs && (
                        <Button asChild size="sm" variant="outline">
                          <a href={project.links.docs} target="_blank" rel="noopener noreferrer">
                            <FileText className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Modal for embedded content */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-[1500px] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{modalContent.title}</DialogTitle>
            <DialogClose className="absolute right-4 top-4">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          </DialogHeader>
          <div className="relative w-full aspect-[16/9]">
            <iframe
              src={getEmbedUrl(modalContent.url, modalContent.type)}
              className="absolute top-0 left-0 w-full h-full"
              frameBorder="0"
              allowFullScreen
              allow="autoplay"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
