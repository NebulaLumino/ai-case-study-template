import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { customerCompany, industry, challenge, solution, metricsImproved, testimonialQuote, keyLearnings } = await req.json();
    if (!customerCompany?.trim()) {
      return NextResponse.json({ error: "Customer company name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert B2B content marketer specializing in customer success stories. Generate compelling case studies that balance narrative storytelling with data-driven proof points.`,
        },
        {
          role: "user",
          content: `Generate a professional case study template for:

**Customer Company:** ${customerCompany}
**Industry:** ${industry || "Technology"}
**Challenge:** ${challenge || "Not specified"}
**Solution:** ${solution || "Not specified"}
**Metrics Improved:** ${metricsImproved || "Not specified"}
**Testimonial Quote:** ${testimonialQuote || "Not provided"}
**Key Learnings:** ${keyLearnings || "Not specified"}

Generate a complete case study with multiple layout options:

## Case Study: [SHORT FORM — 1 page]

### Headline
- Benefit-driven headline featuring the customer

### Executive Summary (3-4 sentences)
- The challenge, solution, and results in brief

### The Challenge
- ${challenge || "Describe the customer's problem"}

### The Solution
- ${solution || "Describe your product/service as the solution"}

### The Results
- ${metricsImproved || "List key metrics improved"}
- Pull quote: ${testimonialQuote || "Customer testimonial"}

---

## Case Study: [MEDIUM FORM — 2 pages]

### Headline
- Benefit-driven headline

### Subheadline
- Supporting context

### Customer Background
- Company overview
- Industry context

### The Challenge (detailed)
- Pain points before the solution
- Impact of the problem

### The Solution (detailed)
- Implementation approach
- Key features used
- Timeline

### Results & Impact
- ${metricsImproved || "Before/after metrics"}
- ROI highlights
- Pull quote with attribution: ${testimonialQuote || "Quote"}

### Key Learnings
- ${keyLearnings || "What both parties learned"}

---

## Case Study: [LONG FORM — detailed]

Add these additional sections:
- Customer background (detailed company profile)
- Evaluation process (how they chose a solution)
- Implementation journey (day-by-day or week-by-week)
- Team involved
- Results by category (operational, financial, strategic)
- Quote from company executive
- Future roadmap for the customer relationship
- Data visualization placeholders
- SEO-optimized subheadings

Format with clear ### headers for each section.`,
        },
      ],
      max_tokens: 1800,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
