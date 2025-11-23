import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { formatDate } from "@/lib/utils"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description: "Read articles about web development, programming, and technology",
}

export default async function BlogPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select(`
      *,
      category:categories(*),
      author:users(*)
    `)
    .eq('published', true)
    .order('published_at', { ascending: false })

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <section className="container py-12 md:py-16">
          <div className="space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Thoughts, tutorials, and insights about web development and technology.
            </p>
          </div>

          {categories && categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="outline" className="cursor-pointer hover:bg-accent">
                All Posts
              </Badge>
              {categories.map((category) => (
                <Badge key={category.id} variant="outline" className="cursor-pointer hover:bg-accent">
                  {category.name}
                </Badge>
              ))}
            </div>
          )}

          {posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-all cursor-pointer group">
                    {post.featured_image && (
                      <div className="aspect-video bg-muted overflow-hidden rounded-t-lg">
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <time dateTime={post.published_at || post.created_at}>
                          {formatDate(post.published_at || post.created_at)}
                        </time>
                        {post.category && (
                          <>
                            <span>•</span>
                            <span>{post.category.name}</span>
                          </>
                        )}
                      </div>
                      <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {post.excerpt || post.content.substring(0, 160) + '...'}
                      </CardDescription>
                    </CardHeader>
                    {post.author && (
                      <CardContent>
                        <div className="flex items-center gap-2 text-sm">
                          {post.author.avatar_url && (
                            <img
                              src={post.author.avatar_url}
                              alt={post.author.full_name || post.author.email}
                              className="h-6 w-6 rounded-full"
                            />
                          )}
                          <span className="text-muted-foreground">
                            {post.author.full_name || post.author.email}
                          </span>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No blog posts found. Check back soon!</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
