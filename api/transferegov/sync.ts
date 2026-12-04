import { handleTransferegovSync } from "../../apps/web/functions/api/transferegov/sync";
export default { async fetch(request: Request): Promise<Response> { return handleTransferegovSync({request,env:{SUPABASE_URL:process.env.SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY:process.env.SUPABASE_SERVICE_ROLE_KEY,TRANSFEREGOV_SYNC_TOKEN:process.env.TRANSFEREGOV_SYNC_TOKEN}}); } };
