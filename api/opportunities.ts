import { handleOpportunitiesRequest } from "../apps/web/functions/api/opportunities";
export default { async fetch(request: Request): Promise<Response> { return handleOpportunitiesRequest({request,env:{SUPABASE_URL:process.env.SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY:process.env.SUPABASE_SERVICE_ROLE_KEY}}); } };
