import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, FileText, Users, Calendar } from "lucide-react"

export function Publications() {
  const publications = [
    {
      title: "Leveraging local and global relationships for corrupted label detection",
      authors: ["Phong Lam", "Ha-Linh Nguyen", "Xuan-Truc Dao Dang", "Van-Son Tran", "Minh-Duc Le", "Thu-Trang Nguyen", "Son Nguyen", "Hieu Dinh Vo"],
      venue: "Future Generation Computer Systems (Q1)",
      year: "2025",
      type: "Journal Article",
      abstract:
        "The performance of the Machine learning and Deep learning models heavily depends on the quality and quantity of the training data. However, real-world datasets often contain a considerable percentage of noisy labels, ranging from 8.0% to 38.5%. This could significantly reduce model accuracy. To address the problem of corrupted labels, we propose Cola, a novel data-centric approach that leverages both local neighborhood similarities and global relationships across the entire dataset to detect corrupted labels.",
      links: {
        paper: "https://www.sciencedirect.com/science/article/abs/pii/S0167739X2500024X",
        // code: "#",
        // slides: "#",
      },
      citations: 0,
      featured: true,
    },
    // {
    //   title: "Scalable Distributed Training for Deep Learning Models",
    //   authors: ["John Developer", "Dr. Alex Rodriguez"],
    //   venue: "Journal of Machine Learning Research (JMLR)",
    //   year: "2023",
    //   type: "Journal Article",
    //   abstract:
    //     "A comprehensive study on distributed training techniques for deep learning models, with focus on gradient synchronization and communication efficiency.",
    //   links: {
    //     paper: "#",
    //     code: "#",
    //   },
    //   citations: 28,
    //   featured: true,
    // },
    // {
    //   title: "Real-time Anomaly Detection in High-Frequency Trading Systems",
    //   authors: ["John Developer", "Dr. Emily Watson", "James Liu"],
    //   venue: "IEEE Transactions on Financial Engineering",
    //   year: "2022",
    //   type: "Journal Article",
    //   abstract:
    //     "Novel machine learning approaches for detecting anomalies in high-frequency trading data with sub-millisecond latency requirements.",
    //   links: {
    //     paper: "#",
    //   },
    //   citations: 35,
    //   featured: false,
    // },
    // {
    //   title: "Optimizing Database Query Performance with Machine Learning",
    //   authors: ["John Developer", "Dr. Robert Kim"],
    //   venue: "ACM SIGMOD International Conference",
    //   year: "2022",
    //   type: "Conference Paper",
    //   abstract:
    //     "Machine learning-based query optimization techniques that adapt to changing data patterns and workload characteristics.",
    //   links: {
    //     paper: "#",
    //     slides: "#",
    //   },
    //   citations: 19,
    //   featured: false,
    // },
    // {
    //   title: "Federated Learning for Privacy-Preserving AI Systems",
    //   authors: ["Dr. Lisa Zhang", "John Developer", "Prof. David Wilson"],
    //   venue: "Nature Machine Intelligence",
    //   year: "2021",
    //   type: "Journal Article",
    //   abstract:
    //     "Comprehensive analysis of federated learning approaches for building AI systems that preserve user privacy while maintaining model performance.",
    //   links: {
    //     paper: "#",
    //   },
    //   citations: 67,
    //   featured: false,
    // },
  ]

  const featuredPublications = publications.filter((p) => p.featured)
  const otherPublications = publications.filter((p) => !p.featured)

  return (
    <section id="publications" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Publications & Research</h2>
          <p className="text-lg text-muted-foreground">
            Academic contributions and research in AI, machine learning, and distributed systems
          </p>
        </div>

        {/* Featured Publications */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8">Featured Publications</h3>
          <div className="space-y-6">
            {featuredPublications.map((pub, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl group-hover:text-primary transition-colors mb-2">
                        {pub.title}
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {pub.authors.join(", ")}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {pub.year}
                        </div>
                      </div>
                      <p className="text-sm font-medium text-primary">{pub.venue}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="secondary">{pub.type}</Badge>
                      {/* <div className="text-sm text-muted-foreground">{pub.citations} citations</div> */}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{pub.abstract}</p>
                  <div className="flex flex-wrap gap-2">
                    {pub.links.paper && (
                      <Button size="sm" variant="outline">
                        {/* <FileText className="h-4 w-4 mr-1" />
                        Paper */}
                        <a href={pub.links.paper} target="_blank" rel="noopener noreferrer">Paper</a>
                      </Button>
                    )}
                    {/* {pub.links.code && (
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    )}
                    {pub.links.slides && (
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Slides
                      </Button>
                    )} */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Publications
        <div>
          <h3 className="text-2xl font-semibold mb-8">Other Publications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {otherPublications.map((pub, index) => (
              <Card key={index} className="group hover:shadow-md transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{pub.title}</CardTitle>
                  <div className="text-sm text-muted-foreground">{pub.authors.join(", ")}</div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-primary">{pub.venue}</p>
                    <Badge variant="outline" className="text-xs">
                      {pub.year}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{pub.abstract}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {pub.links.paper && (
                        <Button size="sm" variant="outline">
                          <FileText className="h-3 w-3" />
                        </Button>
                      )}
                      {pub.links.code && (
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{pub.citations} citations</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Research Interests */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-6">Research Interests</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {[
              "Machine Learning",
              "Data Preparation",
              // "Natural Language Processing",
              "Distributed Systems",
              "Neural Architecture Search",
              // "Federated Learning",
              "MLOps",
              "Database Optimization",
              // "Real-time Systems",
              // "Privacy-Preserving AI",
            ].map((interest, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {interest}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
