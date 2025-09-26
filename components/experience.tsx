import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
  const experiences = [
    {
      title: "Undergraduate Research Assistant",
      company: "Intelligent Software Engineering Lab",
      location: "UET",
      period: "April 2024 - Present",
      description:
        "Focused on data-centric research, including reading academic papers, proposing ideas, running experiments, and drafting publications",
      achievements: [
        "Co-authored a Q1 research paper on data-centric AI (FGCS, 2025)",
        "First Prize - UET Scientific Research Conference for Undergraduates 2025",
        "First Prize - UET-FIT Scientific Research Conference for Undergraduates 2025",
      ],

      technologies: ["Python", "TensorFlow", "LLMs", "Pytorch", "LangChain", "RAG"],
    },
    {
      title: "Freelance Fullstack Developer",
      company: "Thi De Education",
      location: "Remote",
      period: "June 2023 - Present",
      description:
        "Built an interactive E-learning platform aligned with the MOET 2025 curriculum, designed to enhance engagement and support personalized learning for high school students.",
      achievements: [
        "Deployed a beta version used by 200+ students with a Dockerized infrastructure and NGINX reverse proxy.",
        "Leading migration to a cross-platform tech stack (Spring Boot, Golang, React, PostgreSQL, MinIO) to improve scalability, performance, and developer experience.",
      ],
      technologies: ["Go", "Java", "ReactJs", "Redis", "Docker", "PostgreSQL", "MinIO", "Spring Boot", "TypeScript"],
    },
    {
    title: "Freelance Backend Developer",
    company: "Auto Review Code Platform",
    location: "Remote",
    period: "June 2025 – Present",
    description:
      "Developed an automated code review tool tailored to teachers’ instructions, supporting scalable and efficient student code evaluation.",
    achievements: [
      "Designed the backend using Clean Architecture with environment-based layering for smooth Docker deployment on servers.",
      "Implemented a queue system and gateway layer to handle chat requests with the system’s core Agent, preventing overload during peak student usage.",
      "Successfully deployed the MVP version in a production-like environment.",
    ],
      technologies: ["Go", "Minio", "PostgreSQL", "Agentic", "Langchain", "Docker", "FlaskAPI"],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground">My professional journey building innovative solutions</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{exp.title}</CardTitle>
                    <p className="text-lg font-semibold text-muted-foreground">{exp.company}</p>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {exp.period}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Key Achievements:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
