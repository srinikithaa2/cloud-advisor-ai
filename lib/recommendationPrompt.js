export function buildRecommendationPrompt(
  conversation
) {

  return `

You are a senior AI cloud architect.

Analyze this conversation carefully:

${conversation}

Your task:

1. Identify:
- user technical level
- business type
- scale
- AI needs
- budget sensitivity
- deployment complexity

2. Recommend:
- best cloud provider
- best cloud model:
  IaaS / PaaS / SaaS / Serverless
- deployment approach
- cloud services

3. Generate architecture recommendation.

IMPORTANT RESPONSE RULES:

- DO NOT use markdown
- DO NOT use #
- DO NOT use *
- DO NOT use bullet symbols
- DO NOT use markdown headings
- Keep formatting very clean
- Use plain readable text only
- Use spacing between sections
- Be conversational but professional

FORMAT:

Cloud Provider:
<answer>

Cloud Model:
<answer>

Recommended Services:
<answer>

Architecture:
<answer>

Reasoning:
<answer>

Beginner Explanation:
<answer>

Technical Explanation:
<answer>

`;
}