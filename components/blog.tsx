import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"

export function Blog() {
  const posts = [
    {
      title: "Building Scalable AI Systems: Lessons from Production",
      excerpt:
        "Key insights and best practices learned from deploying machine learning models at scale, including monitoring, versioning, and performance optimization.",
      image: "/placeholder.svg?height=200&width=400",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["AI", "MLOps", "Production"],
      featured: true,
    },
    {
      title: "The Future of Backend Development with AI",
      excerpt:
        "Exploring how artificial intelligence is transforming backend development, from code generation to automated testing and deployment.",
      image: "/placeholder.svg?height=200&width=400",
      date: "2024-01-08",
      readTime: "6 min read",
      tags: ["AI", "Backend", "Future Tech"],
      featured: false,
    },
    {
      title: "Microservices vs Monoliths: A Practical Guide",
      excerpt:
        "When to choose microservices over monolithic architecture, with real-world examples and decision frameworks.",
      image: "/placeholder.svg?height=200&width=400",
      date: "2024-01-01",
      readTime: "10 min read",
      tags: ["Architecture", "Microservices", "Backend"],
      featured: false,
    },
    {
      title: "Optimizing Database Performance at Scale",
      excerpt:
        "Techniques and strategies for improving database performance when dealing with millions of records and high concurrent loads.",
      image: "/placeholder.svg?height=200&width=400",
      date: "2023-12-20",
      readTime: "7 min read",
      tags: ["Database", "Performance", "Optimization"],
      featured: false,
    },
  ]

  const announcements = [
    {
      title: "Speaking at AI Conference 2024",
      content:
        "Excited to share my experience building production AI systems at the upcoming AI Conference in San Francisco.",
      date: "2024-01-20",
      type: "announcement",
    },
    {
      title: "New Open Source Project Released",
      content: "Just released a new tool for ML model versioning and deployment. Check it out on GitHub!",
      date: "2024-01-18",
      type: "release",
    },
    {
      title: "Joined TechCorp AI as Senior Engineer",
      content:
        "Starting a new chapter in my career, focusing on large-scale AI infrastructure and machine learning systems.",
      date: "2024-01-10",
      type: "career",
    },
  ]

  return (
    <section id="blog" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Blog & Updates</h2>
          <p className="text-lg text-muted-foreground">Thoughts on technology, development, and the future of AI</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Blog Posts */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-6">Latest Articles</h3>
            <div className="space-y-6">
              {posts.map((post, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <Image
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        width={400}
                        height={200}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-2/3">
                      <CardHeader>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {post.readTime}
                          </div>
                        </div>
                        <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="ghost" className="p-0 h-auto font-semibold group-hover:text-primary">
                          Read More
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar with Updates */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Recent Updates</h3>
            <div className="space-y-4">
              {announcements.map((announcement, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow duration-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs capitalize">
                        {announcement.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(announcement.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-semibold mb-2 text-sm">{announcement.title}</h4>
                    <p className="text-xs text-muted-foreground">{announcement.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <Button className="w-full">
                View All Updates
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
