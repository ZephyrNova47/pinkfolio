import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Twitter, Terminal } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Terminal className="h-6 w-6 text-primary" />
              <span className="font-mono text-lg font-bold">dtruc@uet:~$</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Passionate AI & Backend Developer building the future of intelligent systems. Always learning, always
              coding, always innovating.
            </p>
            <div className="flex space-x-4 gap-8">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Github className="h-5 w-5" />
                <a href="https://github.com/ZephyrNova47" target="_blank" rel="noopener noreferrer">Github</a>

              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Linkedin className="h-5 w-5" />
                <a href="https://www.linkedin.com/in/dtrucinuet/" target="_blank" rel="noopener noreferrer">LinkdIn</a>

              </Button>
              {/* <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Button> */}
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Mail className="h-5 w-5" />
                <a href="mailto:dangdaoxuantruc.work@gmail" target="_blank" rel="noopener noreferrer">Gmail</a>

              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="text-muted-foreground hover:text-primary transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              {/* <li>
                <a href="#blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </a>
              </li> */}
              <li>
                <a href="#publications" className="text-muted-foreground hover:text-primary transition-colors">
                  Publications
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>dangdaoxuantruc@work.com</li>
              <li>Cau Giay, HN</li>
              {/* <li>Available for consulting</li> */}
            </ul>
          </div>
        </div>

        {/* <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} John Developer. Built with Next.js and shadcn/ui.</p>
        </div> */}
      </div>
    </footer>
  )
}
