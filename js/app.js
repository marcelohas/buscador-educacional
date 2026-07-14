import { clearLocalData, saveResearch } from './storage.js';
import { state, setSearch, setResults, persistSelection } from './state.js';
import { loadSynonyms, expandTerms } from './query-builder.js';
import { mockStudies } from './mock-data.js';
import { studyCard } from './renderer.js';
import { searchAndProcess } from './search-controller.js';
import { filterStudies } from './filters.js';
import { downloadDossier } from './export-markdown.js';
import { downloadCsv } from './export-csv.js';
import { downloadJson } from './export-json.js';
import { CONFIG } from './config.js';
import { scieloSearchUrl, isPossibleScielo } from './adapters/scielo-links.js';
import { findCrossrefByTitle } from './adapters/crossref.js';

document.querySelectorAll('[data-font]').forEach(button => button.onclick = () => {
  document.body.classList.toggle('large-text');
  localStorage.setItem('evidenciaedu.preferences', JSON.stringify({ largeText: document.body.classList.contains('large-text') }));
});
try { if (JSON.parse(localStorage.getItem('evidenciaedu.preferences'))?.largeText) document.body.classList.add('large-text'); } catch {}
document.querySelectorAll('[data-clear]').forEach(button => button.onclick = () => {
  if (confirm('Limpar pesquisas e preferências salvas neste navegador?')) { clearLocalData(); location.href = 'index.html'; }
});

const form = document.querySelector('#search-form');
const list = document.querySelector('#results-list');
if (form) { const statusCss=document.createElement('link'); statusCss.rel='stylesheet'; statusCss.href='css/status.css'; document.head.append(statusCss); initForm(); }
if (list) { const exportCss=document.createElement('link'); exportCss.rel='stylesheet'; exportCss.href='css/export.css'; document.head.append(exportCss); initResults(); }

async function initForm() {
  const currentYear = new Date().getFullYear();
  form.yearStart.value = currentYear - 10; form.yearEnd.value = currentYear;
  const names = ['disciplines', 'education-levels', 'question-types', 'populations'];
  const data = await Promise.all(names.map(async name => [name, await fetch(`data/${name}.json`).then(r => r.json())]));
  const mapping = { disciplines: 'disciplines', 'education-levels': 'levels', 'question-types': 'questionTypes', populations: 'populations' };
  for (const [name, items] of data) document.querySelector(`[data-options="${mapping[name]}"]`).innerHTML = items.map(x => `<option>${x}</option>`).join('');
  if (state.search.topic) for (const [key, value] of Object.entries(state.search)) { const el = form.elements[key]; if (el && !['languages', 'databases'].includes(key) && typeof value !== 'boolean') el.value = value; }
  let terms = {};
  async function preview() {
    if (!form.topic.reportValidity()) return;
    const languages = [...form.querySelectorAll('[name=languages]:checked')].map(x => x.value);
    terms = expandTerms(form.topic.value, await loadSynonyms(), languages); renderTerms();
    document.querySelector('#terms-panel').classList.remove('hidden');
  }
  function renderTerms() {
    const labels = { pt: 'Português', en: 'Inglês', es: 'Espanhol' };
    document.querySelector('#term-groups').innerHTML = Object.entries(terms).map(([lang, values]) => `<div class="term-group"><strong>${labels[lang]}</strong><div class="term-list">${values.map((value, index) => `<span class="term-chip"><input value="${value.replaceAll('"', '&quot;')}" data-lang="${lang}" data-index="${index}" aria-label="Termo em ${labels[lang]}"><button type="button" data-remove="${lang}:${index}" aria-label="Remover termo">×</button></span>`).join('')}</div></div>`).join('');
    document.querySelectorAll('[data-remove]').forEach(button => button.onclick = () => { const [lang, index] = button.dataset.remove.split(':'); terms[lang].splice(index, 1); renderTerms(); });
    document.querySelectorAll('.term-chip input').forEach(input => input.onchange = () => { terms[input.dataset.lang][input.dataset.index] = input.value; });
  }
  document.querySelector('#preview-terms').onclick = preview;
  document.querySelector('#add-term').onclick = () => { (terms.pt ||= []).push('novo termo'); renderTerms(); };
  form.onsubmit = async event => {
    event.preventDefault(); if (!Object.keys(terms).length) await preview();
    const data = new FormData(form);
    const search = { topic: data.get('topic'), question: data.get('question'), discipline: data.get('discipline'), level: data.get('level'), questionType: data.get('questionType'), population: data.get('population'), yearStart: Number(data.get('yearStart')), yearEnd: Number(data.get('yearEnd')), languages: data.getAll('languages'), databases: data.getAll('databases'), hasAbstract: data.has('hasAbstract'), openAccess: data.has('openAccess'), articlesOnly: data.has('articlesOnly'), includeReviews: data.has('includeReviews'), includeTheses: data.has('includeTheses'), terms };
    setSearch(search);
    const panel=document.querySelector('#source-status'),statusList=document.querySelector('#source-status-list'),submit=document.querySelector('#search-submit'),error=document.querySelector('#form-error'),retry=document.querySelector('#retry-search'),statuses=new Map();
    const onStatus=(base,status,detail='')=>{statuses.set(base,{status,detail});panel.classList.remove('hidden');statusList.innerHTML=[...statuses].map(([name,item])=>`<div class="source-row"><strong>${name}</strong><span>${item.status}${item.detail?` <small>· ${item.detail}</small>`:''}</span></div>`).join('')};
    submit.disabled=true;submit.textContent='Pesquisando…';error.textContent='';retry.classList.add('hidden');
    try{const processed=await searchAndProcess(search,{onStatus});setResults(processed.studies);sessionStorage.setItem('evidenciaedu.stats',JSON.stringify(processed.stats));sessionStorage.setItem('evidenciaedu.sourceStatus',JSON.stringify([...statuses]));if(!processed.studies.length&&processed.failures.length)throw new Error('Algumas bases não responderam e nenhum resultado pôde ser carregado.');location.href='resultados.html'}
    catch(searchError){console.error(searchError);error.textContent=searchError.message||'Não foi possível concluir a pesquisa neste momento.';retry.classList.remove('hidden');retry.onclick=()=>form.requestSubmit()}
    finally{submit.disabled=false;submit.textContent='Pesquisar estudos →'}
  };
}

function initResults() {
  const studies = state.results.length ? state.results : mockStudies;
  const stats = JSON.parse(sessionStorage.getItem('evidenciaedu.stats') || '{}'); let visible = [...studies];
  const scieloFilter=document.createElement('label');scieloFilter.innerHTML='<input id="filter-scielo" type="checkbox"> Possível origem SciELO';document.querySelector('.filters .vertical').append(scieloFilter);
  document.querySelector('#filter-type').innerHTML += [...new Set(studies.map(s => s.studyTypeProbable))].sort().map(t => `<option>${t}</option>`).join('');
  document.querySelector('#results-title').textContent = state.search.topic ? `Estudos sobre “${state.search.topic}”` : 'Estudos simulados';
  const exportPanel=document.createElement('section');exportPanel.className='export-panel';exportPanel.innerHTML='<div><p class="eyebrow">Dossiê de Evidências</p><h2>Exporte os estudos selecionados</h2><p>Baixe o dossiê, abra o GPT Analisador e anexe o arquivo na conversa.</p><p id="export-message" class="meta" aria-live="polite"></p></div><div class="export-actions"><button class="button primary" data-export="markdown">Baixar Dossiê</button><button class="button" data-export="csv">CSV</button><button class="button" data-export="json">JSON</button><button class="button" data-export="print">Imprimir</button><button class="button" data-export="save">Salvar pesquisa</button><button class="button" data-export="gpt">Abrir GPT Analisador</button></div>';document.querySelector('.result-area').append(exportPanel);
  function exportPayload(){return{search:state.search,studies:studies.filter(s=>state.selection.has(s.id)),stats,sourceStatus:JSON.parse(sessionStorage.getItem('evidenciaedu.sourceStatus')||'[]')}}
  const scieloButton=document.createElement('a');scieloButton.className='button';scieloButton.target='_blank';scieloButton.rel='noopener';scieloButton.href=stats.externalLinks?.scielo||scieloSearchUrl(state.search);scieloButton.textContent='Pesquisar também na SciELO';scieloButton.title='Abre uma pesquisa externa; os resultados não serão importados automaticamente.';exportPanel.querySelector('.export-actions').append(scieloButton);
  exportPanel.querySelectorAll('[data-export]').forEach(button=>button.onclick=()=>{const action=button.dataset.export,payload=exportPayload(),message=document.querySelector('#export-message');if(['markdown','csv','json'].includes(action)&&!payload.studies.length){message.textContent='Selecione pelo menos um estudo antes de exportar.';return}message.textContent='';if(action==='markdown'){const result=downloadDossier(payload);message.textContent=`Dossiê preparado: ${result.name}`}else if(action==='csv')downloadCsv(payload.studies,state.search.topic);else if(action==='json')downloadJson(payload);else if(action==='print')window.print();else if(action==='save'){saveResearch(state.search);message.textContent='Pesquisa salva neste navegador.'}else if(action==='gpt'){if(CONFIG.gptUrl)window.open(CONFIG.gptUrl,'_blank','noopener');else message.textContent='Configure gptUrl em js/config.js para ativar este botão.'}});
  function apply() {
    visible = filterStudies(studies, { text: document.querySelector('#filter-text').value, year: +document.querySelector('#filter-year').value, language: document.querySelector('#filter-language').value, type: document.querySelector('#filter-type').value, hasAbstract: document.querySelector('#filter-abstract').checked, openAccess: document.querySelector('#filter-open').checked, hasDoi: document.querySelector('#filter-doi').checked });if(document.querySelector('#filter-scielo').checked)visible=visible.filter(isPossibleScielo);
    const sort = document.querySelector('#sort').value;
    visible.sort((a, b) => sort === 'newest' ? b.year - a.year : sort === 'oldest' ? a.year - b.year : sort === 'cited' ? b.citedByCount - a.citedByCount : sort === 'title' ? a.titleOriginal.localeCompare(b.titleOriginal) : b.relevanceScore - a.relevanceScore); render();
  }
  function render() {
    list.innerHTML = visible.map(s => studyCard(s, state.selection.has(s.id))).join('') || '<div class="notice"><p>Nenhum estudo corresponde aos filtros atuais.</p></div>';
    document.querySelector('#visible-count').textContent = `${visible.length} resultados visíveis`;
    const sourceCounts={};studies.forEach(study=>(study.databases||[]).forEach(source=>sourceCounts[source]=(sourceCounts[source]||0)+1));document.querySelector('#summary').innerHTML = [['Total bruto', stats.rawCount ?? studies.length], ['Após deduplicação', stats.deduplicatedCount ?? studies.length], ['Com resumo', studies.filter(s => s.abstractOriginal).length], ['Acesso aberto', studies.filter(s => s.openAccess).length], ['Bases com falha', stats.failures?.length || 0],...Object.entries(sourceCounts).map(([source,count])=>[`Da base ${source}`,count])].map(([label, number]) => `<div class="metric"><strong>${number}</strong><span>${label}</span></div>`).join('');
    document.querySelector('#selection-count').textContent = `${state.selection.size} ${state.selection.size === 1 ? 'estudo selecionado' : 'estudos selecionados'}.`;
    const warning = document.querySelector('#selection-warning'); warning.classList.toggle('hidden', state.selection.size <= 30); warning.textContent = 'Para uma análise mais confiável no GPT, recomendamos selecionar entre 5 e 30 estudos por dossiê.';
    document.querySelectorAll('.study-check').forEach(check => check.onchange = async () => {const study=studies.find(s=>s.id===check.dataset.id);if(check.checked){state.selection.add(check.dataset.id);if(study&&!study.doi&&!study.databases.includes('Crossref'))try{const enriched=await findCrossrefByTitle(study.titleOriginal);if(enriched?.doi){study.doi=enriched.doi;study.databases.push('Crossref');study.landingPageUrl||=enriched.landingPageUrl;setResults(studies)}}catch(error){console.info('Enriquecimento Crossref não disponível',error)}}else state.selection.delete(check.dataset.id);persistSelection();render();});
  }
  document.querySelectorAll('.filters input,.filters select,#sort').forEach(el => el.oninput = apply);
  document.querySelector('#clear-filters').onclick = () => { document.querySelectorAll('.filters input').forEach(x => x.type === 'checkbox' ? x.checked = false : x.value = ''); document.querySelectorAll('.filters select').forEach(x => x.value = ''); apply(); };
  document.querySelectorAll('[data-select]').forEach(button => button.onclick = () => { if (button.dataset.select === 'clear') state.selection.clear(); else { const targets = button.dataset.select === 'top10' ? visible.slice(0, 10) : button.dataset.select === 'reviews' ? visible.filter(s => /revisão|meta/i.test(s.studyTypeProbable)) : visible; targets.forEach(s => state.selection.add(s.id)); } persistSelection(); render(); });
  apply();
}
