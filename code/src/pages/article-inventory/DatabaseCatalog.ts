// Provider identities are stable; API modalities may share a provider.
export const groups=[
 {id:'A',items:[['Scopus','Scopus','Scopus'],['Springer Meta','Springer Nature Meta V2','Springer Nature'],['IEEE Xplore','IEEE Xplore','IEEE Xplore'],['NASA ADS / SciX','NASA ADS / SciX','NASA ADS / SciX'],['Springer OA','Springer Nature Open Access','Springer Nature'],['WoS Starter','Web of Science Starter','Web of Science'],['OpenAlex','OpenAlex','OpenAlex'],['DOAJ','DOAJ','DOAJ']]},
 {id:'B',items:[['arXiv','arXiv','arXiv'],['PMC','PMC','PMC'],['PubMed','PubMed','PubMed'],['Europe PMC','Europe PMC','Europe PMC'],['PLOS','PLOS','PLOS'],['OpenAIRE Graph','OpenAIRE Graph','OpenAIRE Graph'],['INSPIRE-HEP','INSPIRE-HEP','INSPIRE-HEP'],['ERIC','ERIC','ERIC'],['OSTI.GOV','OSTI.GOV','OSTI.GOV'],['APS Harvest OA','APS Harvest OA','APS Harvest OA'],['SciELO ArticleMeta','SciELO ArticleMeta','SciELO ArticleMeta'],['Semantic Scholar','Semantic Scholar','Semantic Scholar'],['CORE','CORE','CORE']]},
 {id:'C',items:[['Crossref','Crossref','Crossref'],['zbMATH Open','zbMATH Open','zbMATH Open'],['J-STAGE','J-STAGE','J-STAGE']]}
];
export const modalities={'Web of Science':['Starter','Expanded'],'Springer Nature':['Meta V2','Open Access']};
export const databases=[...new Set(groups.flatMap(g=>g.items.map(x=>x[2])))];
export function canonicalSource(raw:string){const v=raw.trim();const key=v.toLowerCase();if(!v)return '';if(/^(web of science|wos)( |$)/i.test(v))return 'Web of Science';if(/^springer( nature)?( |$)/i.test(v))return 'Springer Nature';return databases.find(x=>x.toLowerCase()===key)||v;}
