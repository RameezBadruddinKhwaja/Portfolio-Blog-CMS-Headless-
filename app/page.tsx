import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Code, Palette, Zap } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch featured projects
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .order('order', { ascending: true })
    .limit(3)

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-24 md:py-32 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight animate-fade-in">
              Hi, I'm <span className="text-primary">Your Name</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground animate-fade-in">
              Full-stack developer crafting beautiful and functional web experiences
            </p>
            <div className="flex gap-4 animate-fade-in">
              <Link href="/projects">
                <Button size="lg">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/blog">
                <Button size="lg" variant="outline">
                  Read Blog
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="border-t bg-muted/50">
          <div className="container py-16 md:py-24">
            <h2 className="text-3xl font-bold mb-12 text-center">What I Do</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Code className="h-12 w-12 mb-4 text-primary" />
                  <CardTitle>Full-Stack Development</CardTitle>
                  <CardDescription>
                    Building scalable applications with modern frameworks and best practices
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Palette className="h-12 w-12 mb-4 text-primary" />
                  <CardTitle>UI/UX Design</CardTitle>
                  <CardDescription>
                    Creating intuitive and beautiful user interfaces with attention to detail
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="h-12 w-12 mb-4 text-primary" />
                  <CardTitle>Performance</CardTitle>
                  <CardDescription>
                    Optimizing applications for speed, accessibility, and SEO
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        {projects && projects.length > 0 && (
          <section className="border-t">
            <div className="container py-16 md:py-24">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-bold">Featured Projects</h2>
                <Link href="/projects">
                  <Button variant="ghost">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <Card key={project.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
                    {project.featured_image && (
                      <div className="aspect-video bg-muted overflow-hidden">
                        <img
                          src={project.featured_image}
                          alt={project.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Link href={`/projects/${project.slug}`}>
                        <Button variant="link" className="p-0">
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
