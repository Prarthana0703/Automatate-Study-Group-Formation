import dotenv from "dotenv";
dotenv.config();


const USE_REAL_LLM = false;


export async function getEmbedding(text) {
  text = text.toLowerCase();

  let vector = [0, 0, 0];

  if (text.includes("dsa") || text.includes("data")) {
    vector[0] = 1;
  }

  if (text.includes("web")) {
    vector[1] = 1;
  }

  if (text.includes("ai") || text.includes("machine")) {
    vector[2] = 1;
  }

  return vector;
}

export function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);

  const magA = Math.sqrt(a.reduce((sum, val) => sum + val ** 2, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val ** 2, 0));

  if (magA === 0 || magB === 0) return 0; // 🔥 FIX

  return dot / (magA * magB);
}


export async function generateExplanation(goal, group) {
  if (!USE_REAL_LLM) {
    return `This group matches your goal "${goal}" because it focuses on ${group.name}.`;
  }
}