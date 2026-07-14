import{safeFilePart,dateStamp,downloadText}from'./export-utils.js';
const quote=value=>`"${String(value??'').replaceAll('"','""').replace(/\r?\n/g,' ')}"`;
export function buildCsv(studies=[]){const columns=['id','doi','titleOriginal','authors','year','journal','language','studyTypeProbable','classificationConfidence','disciplines','educationLevels','populations','databases','citedByCount','openAccess','relevanceScore','landingPageUrl','fullTextUrl'];const rows=studies.map(s=>columns.map(key=>quote(Array.isArray(s[key])?s[key].join('; '):s[key])).join(','));return[columns.map(quote).join(','),...rows].join('\r\n')}
export function downloadCsv(studies,topic){downloadText(buildCsv(studies),`evidencias-${safeFilePart(topic)}-${dateStamp()}.csv`,'text/csv;charset=utf-8')}
