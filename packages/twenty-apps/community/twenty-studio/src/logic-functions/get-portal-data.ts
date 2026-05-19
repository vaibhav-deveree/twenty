import { CoreApiClient } from 'twenty-client-sdk/core';
import { defineLogicFunction } from 'twenty-sdk/define';

const handler = async (request: Request): Promise<Response> => {
  try {
    const url = new URL(request.url);
    const token = url.searchParams.get('token');

    if (!token) {
      return new Response(JSON.stringify({ error: 'Token is required' }), { status: 400 });
    }

    const client = new CoreApiClient();

    const response = await client.query({
      studioProjects: {
        __args: {
          filter: {
            portalToken: { eq: token }
          }
        },
        id: true,
        name: true,
        budget: true,
        client: {
          id: true,
          name: true
        },
        studioMilestones: {
          id: true,
          title: true,
          description: true,
          status: true,
          dueDate: true,
          githubRef: true
        }
      }
    });

    const project = response.studioProjects?.[0];

    if (!project) {
      return new Response(JSON.stringify({ error: 'Invalid token or project not found' }), { status: 404 });
    }

    return new Response(JSON.stringify({ project }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
};

export default defineLogicFunction({
  universalIdentifier: '22a85e77-5403-4a97-81c6-f25e4d14f8a5',
  name: 'get-portal-data',
  description: 'Fetches project data for the client portal via secret token',
  timeoutSeconds: 10,
  handler,
  httpRouteTriggerSettings: {
    path: '/get-portal-data',
    httpMethod: 'GET',
    isAuthRequired: false,
  },
});
