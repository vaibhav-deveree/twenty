import { defineLogicFunction } from 'twenty-sdk/define';
import { CoreApiClient } from 'twenty-client-sdk/core';
import { DatabaseEventPayload } from 'twenty-sdk/define/logic-functions/triggers/database-event-payload-type';

const handler = async (payload: DatabaseEventPayload): Promise<void> => {
  console.log('Stripe Billing Triggered:', payload);

  const { record, recordBefore } = payload;

  // Only trigger if status changed TO 'APPROVED'
  if (record.status !== 'APPROVED' || recordBefore?.status === 'APPROVED') {
    console.log('Milestone was not just approved. Ignoring.');
    return;
  }

  try {
    const client = new CoreApiClient();

    // 1. Fetch the project and budget
    const projectResponse = await client.query({
      studioProjects: {
        __args: {
          filter: {
            id: { eq: record.projectId }
          }
        },
        id: true,
        name: true,
        budget: true,
        client: {
          name: true
        }
      }
    });

    const project = projectResponse.studioProjects?.[0];
    if (!project) {
      console.error('Project not found for milestone.');
      return;
    }

    console.log(`Generating invoice for ${project.client?.name} (Project: ${project.name}, Budget: $${project.budget})...`);

    // 2. Mock Stripe Call
    // In production: await stripe.invoices.create({ customer: stripeCustomerId, ... })
    const mockStripeInvoiceUrl = `https://pay.stripe.com/invoice/mock-${record.id}`;

    // 3. Post an update to the timeline indicating the invoice was sent
    await client.mutation({
      createStudioUpdate: {
        __args: {
          data: {
            title: 'Invoice Generated',
            summary: `Milestone "${record.title}" was approved. An invoice for the work has been sent to the client via Stripe.\n\nLink: ${mockStripeInvoiceUrl}`,
            updateDate: new Date().toISOString(),
            aiGenerated: false,
            milestoneId: record.id
          }
        },
        id: true
      }
    });

    console.log('Invoice generation successful and logged to timeline.');

  } catch (error) {
    console.error('Failed to trigger Stripe logic:', error);
  }
};

export default defineLogicFunction({
  universalIdentifier: '342e9478-f378-47e4-b33b-ef6a47873610',
  name: 'trigger-stripe-invoice',
  description: 'Automatically generate a Stripe invoice when a milestone is approved',
  timeoutSeconds: 30,
  handler,
  databaseEventTriggerSettings: {
    objectUniversalIdentifier: 'edf1f9ee-e455-4b77-bad3-bcce1f9fd04c', // STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER
    eventName: 'update'
  },
});
