import { handleTransferegovRequest } from "../apps/web/functions/api/transferegov.ts";

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") {
      return new Response(null, { status: 405, headers: { Allow: "GET" } });
    }
    return handleTransferegovRequest({ request });
  },
};
