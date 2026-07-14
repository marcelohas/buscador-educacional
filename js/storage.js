const KEYS={search:'evidenciaedu.search',results:'evidenciaedu.results',selection:'evidenciaedu.selection'};
export const saveSession=(key,value)=>sessionStorage.setItem(KEYS[key],JSON.stringify(value));
export const loadSession=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem(KEYS[key]))??fallback}catch{return fallback}};
export const clearLocalData=()=>{sessionStorage.clear();['evidenciaedu.preferences','evidenciaedu.customTerms','evidenciaedu.savedSearches'].forEach(key=>localStorage.removeItem(key))};
export function saveResearch(search){const key='evidenciaedu.savedSearches',saved=loadLocal(key,[]),entry={id:crypto.randomUUID?.()||String(Date.now()),savedAt:new Date().toISOString(),search};saved.unshift(entry);localStorage.setItem(key,JSON.stringify(saved.slice(0,20)));return entry}
export function loadSavedResearches(){return loadLocal('evidenciaedu.savedSearches',[])}
function loadLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
