const DEFAULT_WEBHOOK_URL = 'http://localhost:5678/webhook/f0e2648d-2edc-4b14-9862-0dc0e3de0ade';
const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;

export async function createPostFromUrl(url) {
  let response;
  try {
    response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: url }),
    });
  } catch {
    throw new Error('We couldn’t connect to the post service. Check your connection and try again.');
  }

  if (!response.ok) {
    throw new Error('The post service couldn’t complete your request. Please try again.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The post service returned an unexpected response. Please try again.');
  }

  if (typeof data?.urn !== 'string' || !/^urn:li:share:\d+$/.test(data.urn)) {
    throw new Error('The post service did not return a valid post reference. Please try again.');
  }

  return { urn: data.urn };
}
