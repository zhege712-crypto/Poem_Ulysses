// Only for the explicitly scheduled, frozen migration window. No DB access.
// Restoring public.mjs/review.mjs restores the normal service and scheduled jobs.
export default {
  fetch() {return Response.json({error:'投稿与账号服务正在进行数据库维护，请稍后重试；未保存的输入请先保留。'},{status:503,headers:{'cache-control':'no-store','retry-after':'120','referrer-policy':'no-referrer','x-content-type-options':'nosniff'}});},
  scheduled() {}
};
