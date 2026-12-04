import { handleDashboardRequest } from "../apps/web/functions/api/dashboard";
export default { async fetch(request: Request): Promise<Response> { return handleDashboardRequest({request,env:{SUPABASE_URL:process.env.SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY:process.env.SUPABASE_SERVICE_ROLE_KEY}}); } };
