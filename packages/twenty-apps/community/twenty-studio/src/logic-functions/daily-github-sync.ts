import { CoreApiClient } from 'twenty-client-sdk/core';
import { defineLogicFunction } from 'twenty-sdk/define';

const handler = async (): Promise<void> => {
  console.log('Running daily GitHub sync & AI summarization...');
  
  try {
    const client = new CoreApiClient();

    // 1. Fetch all In Progress Milestones
    const response = await client.query({
      studioMilestones: {
        __args: {
          filter: {
            status: { eq: 'IN_PROGRESS' }
          }
        },
        id: true,
        title: true,
        githubRef: true,
        project: {
          id: true
        }
      }
    });

    const milestones = response.studioMilestones || [];
    console.log(`Found ${milestones.length} milestones in progress.`);

    for (const milestone of milestones) {
      if (!milestone.githubRef) continue;

      console.log(`Processing milestone ${milestone.title} (Ref: ${milestone.githubRef})...`);

      // 2. Fetch commits from GitHub using the ref (Mocked for now)
      // In a real implementation, you would call fetch('https://api.github.com/repos/...')
      const rawCommits = [
        "fix: resolved linting issues in billing",
        "feat: added stripe integration logic",
        "chore: updated tests for stripe webhook"
      ];

      // 3. Summarize using the AI Agent (Mocked logic for now, utilizing the prompt intention)
      // In future SDK versions, you might invoke the Agent directly:
      // const summary = await client.mutation({ runEvaluationInput: { ... } })
      const aiSummary = "• Resolved minor code quality issues.\n• Successfully integrated Stripe for billing.\n• Ensured new payment logic is fully tested.";

      // 4. Create the StudioUpdate record
      await client.mutation({
        createStudioUpdate: {
          __args: {
            data: {
              title: `Daily Update: ${new Date().toISOString().split('T')[0]}`,
              summary: aiSummary,
              updateDate: new Date().toISOString(),
              aiGenerated: true,
              milestoneId: milestone.id
            }
          },
          id: true
        }
      });

      console.log(`Update created for milestone ${milestone.title}`);
    }
  } catch (error) {
    console.error('Error during daily sync:', error);
  }
};

export default defineLogicFunction({
  universalIdentifier: '64e8d665-66b2-4c9c-9181-fe1cb2aea4b2',
  name: 'daily-github-sync',
  description: 'Fetches commits for in-progress milestones and generates AI summaries',
  timeoutSeconds: 300,
  handler,
  cronTriggerSettings: {
    pattern: '0 17 * * *', // Run every day at 17:00
  },
});
