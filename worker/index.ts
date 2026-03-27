type StatusPayload = {
  status: string;
  runtime: string;
  location: string;
  timestamp: string;
};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/api/status') {
      const payload: StatusPayload = {
        status: 'Online',
        runtime: 'Cloudflare Worker',
        location: request.cf?.colo ?? 'LOCAL',
        timestamp: new Date().toISOString(),
      };

      return Response.json(payload);
    }

    return new Response('Not Found', { status: 404 });
  },
} satisfies ExportedHandler;
