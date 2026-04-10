
import Interaction from "../models/Interaction.js";


export async function getCFScore(userId, groupId) {
  const interactions = await Interaction.find({ groupId });

  let score = 0;

  interactions.forEach(i => {
    if (i.userId !== userId && i.joined) {
      score += 1;
      if (i.rating) score += i.rating * 0.5;
    }
  });

  return score; 
}


export async function getUserHistoryCount(userId) {
  return await Interaction.countDocuments({ userId });
}