import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import { FileText, FolderKanban, Tag, Eye } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { count: postsCount } = await supabase
    .from('posts')
    .select('*', { count: 'exact', head: true })

  const { count: publishedPostsCount } = await supabase
    .from('posts')
    .select('*', { count: 'exact', head: true })
    .eq('published', true)

  const { count: projectsCount } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })

  const { count: categoriesCount } = await supabase
    .from('categories')
    .select('*', { count: 'exact', head: true })

  const stats = [
    {
      title: "Total Posts",
      value: postsCount || 0,
      icon: FileText,
      description: `${publishedPostsCount || 0} published`,
    },
    {
      title: "Projects",
      value: projectsCount || 0,
      icon: FolderKanban,
      description: "Portfolio projects",
    },
    {
      title: "Categories",
      value: categoriesCount || 0,
      icon: Tag,
      description: "Content categories",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">
          Welcome to your content management dashboard
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <a
            href="/dashboard/posts/new"
            className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
          >
            <FileText className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">New Post</p>
              <p className="text-sm text-muted-foreground">Create a blog post</p>
            </div>
          </a>
          <a
            href="/dashboard/projects/new"
            className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
          >
            <FolderKanban className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">New Project</p>
              <p className="text-sm text-muted-foreground">Add a project</p>
            </div>
          </a>
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
          >
            <Eye className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">View Site</p>
              <p className="text-sm text-muted-foreground">Preview your portfolio</p>
            </div>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
