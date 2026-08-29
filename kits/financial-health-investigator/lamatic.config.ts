export default {
  name: "Financial Health Investigator",
  description:
    "Analyzes normalized financial transactions, identifies financial risks, and generates evidence-based insights and recommendations.",
  version: "1.0.0",
  type: "kit",

  author: {
    name: "Pavan Kumar",
  },

  tags: [
    "financial-analysis",
    "agentic",
    "csv",
  ],

  steps: [
    {
      id: "financial-health-investigator",
      type: "mandatory",
      envKey: "FINANCIAL_HEALTH_INVESTIGATOR",
    },
  ],

  links: {
    github:
      "https://github.com/pavankumarbr411/AgentKit/tree/feat/financial-health-investigator/kits/financial-health-investigator",
  },
};