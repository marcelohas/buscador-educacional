export const safeFilePart=value=>String(value||'pesquisa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'pesquisa';
export const dateStamp=(date=new Date())=>date.toISOString().slice(0,10);
export function downloadText(content,fileName,type='text/plain;charset=utf-8'){const blob=new Blob(['\uFEFF',content],{type}),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=fileName;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export const list=value=>(Array.isArray(value)?value:[]).join('; ')||'Não informado';
export const field=value=>value===null||value===undefined||value===''?'Não informado':String(value);
