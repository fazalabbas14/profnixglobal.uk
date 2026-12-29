import { getCloudflareContext } from '@opennextjs/cloudflare';

export async function getWorkerBindings(): Promise<Record<string, any>> {
  try {
    const context = await getCloudflareContext({ async: true });
    return context.env as Record<string, any>;
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') return process.env as Record<string, any>;
    throw error;
  }
}

export function jsonError(message: string, status = 500) {
  return Response.json({ error: status === 500 ? 'Internal Server Error' : 'Request Error', message }, { status });
}
