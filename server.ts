import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

// Ensure Gemini API client is initialized gracefully
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. AI insights will operate in offline/mock mode.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Global middleware
  app.use(express.json());

  // API Route: AI Insights for Customer Segments
  app.post("/api/segmentation/insights", async (req, res) => {
    const { segmentInfo, selectedModel } = req.body;

    if (!segmentInfo) {
      res.status(400).json({ error: "Missing segment metrics and details in request." });
      return;
    }

    if (!ai) {
      // Return a professional mock analysis if API key is missing
      res.json({
        success: true,
        offline: true,
        insights: `### ⚠️ Offline Simulation Mode (No GEMINI_API_KEY Configured)

This segment (**${segmentInfo.name || `Cluster #${segmentInfo.id}`}**) represents **${segmentInfo.percentage}%** of your customer base with **${segmentInfo.size} users**.

#### 📈 Key General Insights:
1. **Purchase Behavior:** Spending core index ranges of **${segmentInfo.features.spendingScore.mean.toFixed(1)}/100** and an average transaction size of **$${segmentInfo.features.averageOrderValue.mean.toFixed(2)}**.
2. **Demographics:** The average age of this group is **${segmentInfo.features.age.mean.toFixed(1)} years old** with an average annual salary of **$${segmentInfo.features.annualIncome.mean.toFixed(1)}k**.
3. **Product Affinity:** Their most engaged category is **${segmentInfo.preferredCategory}**.

#### 🎯 Marketing Strategies (Suggested Offline Guidelines):
* **Segment Branding:** We identify this archetype as **"Value Seekers & High Potential Core"**.
* **Preferred Communication Medium:** Direct social platforms, mobile push notifications, or emails loaded with personalized dynamic recommendations.
* **Special Promotion Idea:** Offer a tiered checkout bundle (e.g., *"Save 15% when choosing items from ${segmentInfo.preferredCategory}"*) to elevate their overall spending momentum.`
      });
      return;
    }

    // Build the prompt for Gemini
    const systemPrompt = `You are a high-level Big Data Customer Analytics specialist and professional Marketing Strategist. 
Your goal is to digest quantitative customer segment centroid measurements (K-Means output) and transform them into brilliant, precise, highly professional, and actionable business intelligence. 
No tech-babble, no robotic AI phrases. Speak with authority, commercial acumen, and creative flair.`;

    const instructionsPrompt = `Analyze the following customer segment derived from clustering:
- **Segment Name/Id:** ${segmentInfo.name || `Cluster #${segmentInfo.id}`}
- **Size of Segment:** ${segmentInfo.size} customers (${segmentInfo.percentage}% of database)
- **Primary Product Preference:** ${segmentInfo.preferredCategory}
- **Demographic Centroids (Averages):**
  - **Age:** ${segmentInfo.features.age.mean.toFixed(1)} years old
  - **Annual Income:** $${segmentInfo.features.annualIncome.mean.toFixed(1)}k
  - **Gender Distribution:** Males: ${segmentInfo.features.genderShare.male.toFixed(0)}%, Females: ${segmentInfo.features.genderShare.female.toFixed(0)}%
- **Behavioral Centroids (Averages):**
  - **Spending Score (1-100 scale):** ${segmentInfo.features.spendingScore.mean.toFixed(1)}
  - **Annual Purchase Transactions Count:** ${segmentInfo.features.transactionVolume.mean.toFixed(1)} orders/year
  - **Average Ticket Size (Order Value):** $${segmentInfo.features.averageOrderValue.mean.toFixed(1)} per order
  - **Recency of Activity:** ${segmentInfo.features.lastActive.mean.toFixed(1)} days since last transaction
  
Please generate a comprehensive markdown report for this segment. Follow this clean, gorgeous layout exactly:

### 🎭 Persona Archetype: [Name a catchy, commercially sound, and accurate segment archetype name like "Tech-Fluent Affluents", "Sparsely Active Premium Elites", "Budget-Conscious Fast-Fashion Seekers", or "Conservative Family Nest-builders"]

#### 📈 Behavioural Profile & Analysis
[Provide an elegant 2-3 sentence analysis of their current purchasing behaviors, spending pattern stability, and demographic constraints. Identify why they choose this speed of purchasing and what their lifetime value trajectory suggests.]

#### 🎖️ Targeted Strategic Objectives
* **Primary Objective:** [Define the prime strategic target (e.g., Increase buying freq, upsell cross-category, or reactivate dormant accounts)]
* **Pricing/Promotion Strategy:** [Provide a targeted pricing discount or premium bundling strategy specifically designed to unlock their wallets without leaking margin]

#### 🚀 Tailored Channel Mix & Marketing Playbook
* **Optimized Channels:** [Suggest exact marketing channels: e.g. High-density Instagram visual campaigns, SMS loyalty reminders, or premium VIP personal emails]
* **Key Messaging Theme:** [Give a core hooks, values, or marketing slogans that would immediately grab their loyalty]

---

#### 📧 Ready-To-Send Outreach Email Draft
*Draft an engaging e-mail with placeholders inside brackets like [User Name] or [Next Order Discount Code]. Keep it warm, personalized, concise, and highly conversion-oriented.*

* **Subject:** [Catchy, high-open-rate subject line fitting the archetype]
* **Body:**
  \`\`\`text
  [Write the email draft body here. Avoid generic structures. Include dynamic hooks tied directly to their preferred category of "${segmentInfo.preferredCategory}" and their target budget profile.]
  \`\`\`

---

#### 🛠️ Actionable Loyalty Campaign Idea
* **Campaign Title:** [Short creative campaign name]
* **Mechanics:** [Describe an exact, actionable loyalty or action campaign to trigger: e.g. "Buy 2 and get exclusive access", "Recency boost program"]`;

    try {
      const modelToUse = selectedModel || "gemini-3.5-flash";
      const response = await ai.models.generateContent({
        model: modelToUse,
        contents: instructionsPrompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.8,
        },
      });

      res.json({
        success: true,
        offline: false,
        insights: response.text || "No insights could be generated by the model. Please check constraints."
      });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      // Fallback response with the error detailed
      res.status(500).json({ 
        error: "Failed to generate AI insights due to server or API configuration issue.",
        details: err?.message || String(err)
      });
    }
  });

  // Serve static assets or mount Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server successfully running on port ${PORT}`);
  });
}

startServer();
