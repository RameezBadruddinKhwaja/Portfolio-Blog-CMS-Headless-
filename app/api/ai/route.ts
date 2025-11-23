import { createClient } from "@/lib/supabase/server"
import { aiGenerateSchema } from "@/lib/validations"
import { NextResponse } from "next/server"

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
    const validatedData = aiGenerateSchema.parse(body)

    const aiApiUrl = process.env.AI_API_URL
    const aiApiKey = process.env.AI_API_KEY

    if (!aiApiUrl) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 503 }
      )
    }

    // Call Python FastAPI microservice
    const response = await fetch(`${aiApiUrl}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${aiApiKey}`,
      },
      body: JSON.stringify(validatedData),
    })

    if (!response.ok) {
      const error = await response.json()
      return NextResponse.json(
        { error: error.detail || "AI generation failed" },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Invalid request" },
      { status: 400 }
    )
  }
}
