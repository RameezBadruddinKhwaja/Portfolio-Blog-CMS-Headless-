import { createClient } from "@/lib/supabase/server"
import { postSchema } from "@/lib/validations"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)
  const published = searchParams.get("published")

  let query = supabase
    .from("posts")
    .select(`
      *,
      category:categories(*),
      author:users(*)
    `)
    .order("created_at", { ascending: false })

  if (published === "true") {
    query = query.eq("published", true)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validatedData = postSchema.parse(body)

    const { data, error } = await supabase
      .from("posts")
      .insert({
        ...validatedData,
        author_id: user.id,
        published_at: validatedData.published ? new Date().toISOString() : null,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Invalid request data" },
      { status: 400 }
    )
  }
}
