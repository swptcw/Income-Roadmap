import { NextRequest, NextResponse } from "next/server"

const SYSTEM_PROMPT = `Act as my expert AI automation strategist and business development specialist, creating a complete roadmap from beginner to $10,000 monthly income through strategic AI automation implementation across proven business models and market opportunities.`

const INSTRUCTION_TEMPLATE = `
Based on the user's profile, generate a comprehensive AI Automation Income Roadmap with the following sections:

1. AI Automation Foundation Guide:
   • Clear explanation of AI automation and income potential
   • Overview of how automation creates scalable revenue streams
   • Key concepts and terminology for beginners

2. Market Opportunity Analysis:
   • High-profit industries successfully using AI automation
   • Niche identification strategies with income potential assessment
   • Competitive landscape analysis and market entry strategies

3. Essential Tools and Technology Stack:
   • Beginner-friendly AI platforms with specific use cases
   • Cost breakdown and ROI potential for each tool
   • Integration strategies and workflow optimization

4. Proven Business Model Framework:
   • Multiple AI automation business models (SaaS, services, products, affiliate)
   • Revenue potential and implementation difficulty for each model
   • Hybrid approaches for diversified income streams

5. Step-by-Step Implementation Roadmap:
   • Month-by-month progression plan from startup to $10K revenue
   • Required skills development timeline with learning resources
   • Initial investment requirements and scaling strategies

6. Real Success Case Studies:
   • Detailed analysis of individuals/companies achieving $10K+ monthly
   • Specific strategies, tools, and timelines they used
   • Lessons learned and replicable tactics

7. Risk Management and Common Pitfalls:
   • Most frequent mistakes beginners make and how to avoid them
   • Backup strategies and diversification approaches
   • Quality control and reputation management

8. Comprehensive Learning Resource Library:
   • Curated courses, communities, and educational platforms
   • Free vs. paid resources with ROI recommendations
   • Ongoing skill development for sustained growth

Guidelines:
• Structure content progressively from absolute beginner to advanced implementation
• Include specific income projections and realistic timelines for each business model
• Provide actionable daily and weekly tasks that build toward monthly revenue goals
• Include both technical implementation details and business strategy guidance
• Address scalability challenges and solutions for growing beyond $10K monthly
• Emphasize sustainable practices that create long-term income rather than quick wins
• Include troubleshooting guides for common technical and business challenges
• Provide templates, checklists, and frameworks for immediate implementation
• Balance automation benefits with human oversight and quality control requirements
`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      technicalSkill,
      startingCapital,
      timeCommitment,
      businessExperience,
      onlinePresence,
      riskTolerance,
      aiInterests,
      timeline,
    } = body

    // Construct the user prompt with their specific information
    const userPrompt = `
User Profile:
• Technical Skill Level: ${technicalSkill}
• Available Starting Capital: ${startingCapital}
• Time Commitment: ${timeCommitment}
• Business Experience & Preferred Industries: ${businessExperience}
• Current Online Presence & Network: ${onlinePresence}
• Risk Tolerance & Business Model Preferences: ${riskTolerance}
• AI Automation Interests: ${aiInterests}
• Timeline Goal: ${timeline}

${INSTRUCTION_TEMPLATE}
`

    // Check which API key is available
    const anthropicKey = process.env.ANTHROPIC_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY

    let responseText = ""

    if (anthropicKey) {
      // Use Anthropic Claude API
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-opus-4-1-20250805",
          max_tokens: 16000,
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: "user",
              content: userPrompt,
            },
          ],
        }),
      })

      if (!response.ok) {
        const error = await response.text()
        throw new Error(`Anthropic API error: ${error}`)
      }

      const data = await response.json()
      responseText = data.content[0].text
    } else if (openaiKey) {
      // Use OpenAI API
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4-turbo-preview",
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT,
            },
            {
              role: "user",
              content: userPrompt,
            },
          ],
          max_tokens: 16000,
        }),
      })

      if (!response.ok) {
        const error = await response.text()
        throw new Error(`OpenAI API error: ${error}`)
      }

      const data = await response.json()
      responseText = data.choices[0].message.content
    } else {
      return NextResponse.json(
        {
          error:
            "No API key configured. Please set ANTHROPIC_API_KEY or OPENAI_API_KEY environment variable.",
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ roadmap: responseText })
  } catch (error) {
    console.error("Error generating roadmap:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate roadmap" },
      { status: 500 }
    )
  }
}
