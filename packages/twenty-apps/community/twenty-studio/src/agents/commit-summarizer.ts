import { defineAgent } from 'twenty-sdk/define';

export default defineAgent({
  universalIdentifier: 'abb07c48-727a-4c2b-a9fa-1c03dfea2da2',
  name: 'commit-summarizer',
  label: 'Commit Summarizer',
  description: 'Summarizes a raw list of GitHub commits into client-friendly bullet points',
  icon: 'IconRobot',
  prompt: 'You are a professional technical project manager communicating with a client. I will give you a list of raw, messy Git commit messages. Your job is to summarize the progress into 3-4 concise, non-technical bullet points explaining the progress made today. Do not use jargon. Focus on value delivered. Output only the bullet points.',
});
