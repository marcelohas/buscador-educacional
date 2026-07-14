import{safeFilePart,dateStamp,downloadText}from'./export-utils.js';
export const buildJson=payload=>JSON.stringify({exportedAt:new Date().toISOString(),...payload},null,2);
export function downloadJson(payload){downloadText(buildJson(payload),`evidencias-${safeFilePart(payload.search?.topic)}-${dateStamp()}.json`,'application/json;charset=utf-8')}
