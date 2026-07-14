import{loadSession,saveSession}from'./storage.js';
export const state={search:loadSession('search',{}),results:loadSession('results',[]),selection:new Set(loadSession('selection',[]))};
export const setSearch=v=>{state.search=v;saveSession('search',v)};export const setResults=v=>{state.results=v;saveSession('results',v)};export const persistSelection=()=>saveSession('selection',[...state.selection]);
