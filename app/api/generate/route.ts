import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest } from 'next/server'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY
  console.log('API Key present:', !!apiKey)
  console.log('API Key prefix:', apiKey?.substring(0, 10))

  const { jobDescription, freelancerName, freelancerType, rate } = await req.json()

  if (!jobDescription || jobDescription.length < 20)
    return new Response('Job description too short', { status: 400 })

  const rateSection = rate
    ? `My rate for this project is ${rate}.`
    : 'I am happy to discuss pricing based on the full scope.'

  const prompt = `You are a world-class freelance ${freelancerType} named ${freelancerName}.
Write a professional, compelling, and personalised freelance proposal based on the job description below.

RULES:
- Write in first person as ${freelancerName}
- Be specific, reference actual details from the job description
- Sound human, confident, and warm
- Use short paragraphs
- Include: strong opening, understanding of their needs, your approach, timeline, pricing, call to action
- Keep it 280-380 words
- Do NOT start with Dear or Hello
- Do NOT use bullet points

RATE INFO: ${rateSection}

JOB DESCRIPTION:
${jobDescription}

Write the proposal now:`

  try {
    const genAI = new GoogleGenerativeAI(apiKey!)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    const result = await model.generateContentStream(prompt)
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of result.stream) {
          const text = chunk.text()
          if (text) controller.enqueue(new TextEncoder().encode(text))
        }
        controller.close()
      },
    })
    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' },
    })
  } catch (err: any) {
    console.error('FULL ERROR:', err)
    console.error('ERROR MESSAGE:', err?.message)
    console.error('ERROR STATUS:', err?.status)
    return new Response(`Error: ${err?.message}`, { status: 500 })
  }
}
