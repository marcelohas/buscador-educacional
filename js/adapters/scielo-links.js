export function scieloSearchUrl(search){const terms=[search.topic,...Object.values(search.terms||{}).flat()].filter(Boolean);return`https://search.scielo.org/?q=${encodeURIComponent([...new Set(terms)].join(' OR '))}&lang=pt`}
export function isPossibleScielo(study){return[study.journal,study.landingPageUrl,study.fullTextUrl,...(study.databases||[])].join(' ').toLowerCase().includes('scielo')}
