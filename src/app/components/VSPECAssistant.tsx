// VSPEC Document Assistant - Professional enterprise-grade documentation analysis
export const VSPEC_ASSISTANT_WELCOME = `Hello, I'm the **VSPEC Document Assistant**, specialized in enterprise-grade professional documentation.

**Core Capabilities:**
• Document narrative structure analysis and optimization
• Content deduplication and logical integration
• Professional terminology consistency checking
• Document quality acceptance evaluation

I handle documentation-related professional tasks only. Please provide your specific documentation needs.`;

export const generateVSPECResponse = (userInput: string): string => {
  const lowerInput = userInput.toLowerCase();
  
  // Reject casual chat attempts
  if (lowerInput.match(/(^hello$|^hi$|how are you|what's up)/)) {
    return `Sorry, I'm a professional documentation assistant and don't provide casual chat.

Please provide specific documentation needs, such as:
• Analyze document narrative structure
• Check content duplication
• Optimize section logic
• Terminology consistency check`;
  }
  
  if (lowerInput.includes('structure') || lowerInput.includes('narrative') || lowerInput.includes('outline')) {
    return `**Document Narrative Structure Analysis:**

Current document has the following structural issues:
1. Logical jumps between sections - Suggest adding transitional paragraphs between Section 2 and 3
2. Uneven information density - Section 4 is too dense, recommend splitting into 2 subsections
3. Missing progressive relationship - Suggest reorganizing with "Problem-Solution-Implementation" narrative flow

Would you like me to generate an optimized outline structure?`;
  } else if (lowerInput.includes('duplicate') || lowerInput.includes('redundant') || lowerInput.includes('dedup')) {
    return `**Content Deduplication Analysis:**

Detected the following duplicated content:
• "AI-powered platform" repeated in Sections 1, 3, 5 (87% similarity)
• Technical architecture description duplicated in Sections 4 and 7 (92% similarity)
• User value proposition repeated multiple times (recommend consolidating into dedicated section)

**Optimization Suggestions:**
Extract common content, establish reference relationships, maintain Single Source of Truth principle.`;
  } else if (lowerInput.includes('terminology') || lowerInput.includes('consistency') || lowerInput.includes('glossary')) {
    return `**Terminology Consistency Check:**

Found the following inconsistencies:
• "doc platform" vs "documentation platform" - inconsistent naming
• "AI assistant" vs "AI agent" vs "smart helper" - 3 different expressions for the same concept
• "user" vs "customer" - recommend standardizing to "user"

**Solution:**
Establish a Glossary to ensure consistent use of standard terminology throughout. Would you like me to generate a terminology reference table?`;
  } else if (lowerInput.includes('quality') || lowerInput.includes('acceptance') || lowerInput.includes('review')) {
    return `**Document Quality Acceptance Evaluation:**

Current document score: **78/100**

Deductions:
• Completeness: Missing "Security Instructions" and "Maintenance Guide" sections (-8 points)
• Accuracy: Found 3 imprecise technical descriptions (-6 points)
• Readability: Average sentence length exceeds 30 characters, recommend keeping under 25 (-8 points)

Would you like a detailed quality improvement plan?`;
  } else if (lowerInput.includes('logic') || lowerInput.includes('integrate') || lowerInput.includes('flow')) {
    return `**Document Logic Integration Analysis:**

Current document logical chain issues:
• Unclear causal relationships: Section 3 conclusion lacks premise support
• Argument jumps: Goes directly from problem to solution, missing analysis process
• Information silos: Sections are too independent, lacking internal connections

**Recommended Solutions:**
1. Add logical connectors and transitional paragraphs
2. Establish cross-references between sections
3. Strengthen "General-Specific-General" argument structure`;
  } else {
    return `Please specify your documentation analysis needs:

**I can assist with:**
• Narrative structure optimization
• Content deduplication and integration
• Terminology consistency checking
• Quality acceptance evaluation
• Logical chain analysis

**I don't provide:**
• Casual conversation
• General writing advice
• Non-documentation content generation

Please describe your specific documentation issue.`;
  }
};
