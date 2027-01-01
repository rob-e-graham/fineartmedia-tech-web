'use strict';
// Explicitly selected factual metadata only. Source terms, exact identifiers and low-risk subjects checked 29 Dec 2026.
// No dynamic external request, no raw corpus exposure, no generated inference.
const institutions={
aic:{name:'Art Institute of Chicago',host:'www.artic.edu'},
cma:{name:'Cleveland Museum of Art',host:'www.clevelandart.org'},
met:{name:'The Metropolitan Museum of Art',host:'www.metmuseum.org'},
nga:{name:'National Gallery of Art',host:'www.nga.gov'}};
const records=[
['aic','4783','1922.4465','Poppy Field (Giverny)','Claude Monet','1890–91','Oil on canvas','landscape','https://www.artic.edu/artworks/4783'],
['aic','14620','1933.443','Cliff Walk at Pourville','Claude Monet','1882','Oil on canvas','landscape','https://www.artic.edu/artworks/14620'],
['aic','81545','1922.431','Stacks of Wheat (Sunset, Snow Effect)','Claude Monet','1890–91','Oil on canvas','landscape','https://www.artic.edu/artworks/81545'],
['cma','136510','1960.81','Water Lilies (Agapanthus)','Claude Monet','c. 1915–26','Oil on canvas','landscape','https://www.clevelandart.org/art/1960.81'],
['cma','135310','1958.32','Two Poplars in the Alpilles near Saint-Rémy','Vincent van Gogh','1889','Oil on fabric','landscape','https://www.clevelandart.org/art/1958.32'],
['nga','163323','2013.122.1','Green Wheat Fields, Auvers','Vincent van Gogh','1890','Oil on canvas','landscape','https://www.nga.gov/artworks/163323-green-wheat-fields-auvers'],
['nga','61370','1983.1.20','Landscape at Le Pouldu','Paul Gauguin','1890','Oil on canvas','landscape','https://www.nga.gov/artworks/61370-landscape-le-pouldu'],
['cma','172939','2018.287','Turtleback Reading Lamp','Tiffany Glass & Decorating Company','c. 1895–1902','Favrile glass, bronze','design','https://www.clevelandart.org/art/2018.287'],
['cma','149015','1977.168','Dressing Table Mirror','Tiffany Glass & Decorating Company','c. 1900–1902','Bronze and Favrile glass mosaic','design','https://www.clevelandart.org/art/1977.168'],
['cma','172833','2018.292','Artichoke Vase','Tiffany Studios','c. 1905–10','Glazed white clay','design','https://www.clevelandart.org/art/2018.292'],
['met','501788','89.4.1219','Grand Piano','Bartolomeo Cristofori','1720','Cypress, boxwood, paint, leather, fir','instrument','https://www.metmuseum.org/art/collection/search/501788'],
['met','501646','','Hurdy-Gurdy','','Second half 18th century','Wood, ivory, metal','instrument','https://www.metmuseum.org/art/collection/search/501646']
].map(([source,id,accession,title,creator,date,material,topic,url])=>Object.freeze({source,id,accession,title,creator,date,material,topic,url,license:'CC0 factual metadata'}));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const topics={landscape:'Landscape painting',design:'Decorative design',instrument:'Musical instrument'};
const stop=new Set('a an the are is was were of in for to with from i me you about show tell please what when where who which how many did do does make made by created creator maker date dates held collection collections museum museums work works artworks compare find record records object objects located location same related connections source sources across and or'.split(' '));
const canon=w=>({paintings:'painting',landscapes:'landscape',instruments:'instrument',ceramics:'ceramic',pianos:'piano',vases:'vase',materials:'material'})[w]||w;
const tokens=(q,question=false)=>norm(q).split(' ').map(canon).filter(w=>w&&(!question||!stop.has(w)));
const index=r=>norm([r.source,r.id,r.accession,r.title,r.creator,r.date,r.material,r.topic,topics[r.topic],institutions[r.source].name].join(' ')).split(' ');
function match(q,rows=records,question=false){const words=tokens(q,question);if(!words.length)return question?[]:rows;return rows.filter(r=>{const hay=index(r);return words.every(w=>hay.some(h=>h===w||h.startsWith(w)&&w.length>=4));});}
const E=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
function link(r,label='Museum record ↗'){const u=new URL(r.url);if(u.protocol!=='https:'||u.hostname!==institutions[r.source].host)throw Error('Unverified source');const a=E('a',label);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;}
const list=document.querySelector('#records'),query=document.querySelector('#query'),select=document.querySelector('#institution'),status=document.querySelector('#status'),related=document.querySelector('#related'),answer=document.querySelector('#answer');
let topic='';
const sortSelect=document.querySelector('#sort');
const policies={
 aic:'https://api.artic.edu/docs/',
 cma:'https://www.clevelandart.org/open-access',
 met:'https://www.metmuseum.org/policies/frequently-asked-questions-image-and-data-resources',
 nga:'https://www.nga.gov/artworks/free-images-and-open-access'
};
const picked=new Map(), evidence=document.querySelector('#evidence-panel'), comparison=document.querySelector('#compare-panel');
const key=r=>r.source+':'+r.id;
const evidenceFields=r=>[
 ['Holding institution',institutions[r.source].name],
 ['Catalogue record ID',r.id],
 ['Accession number',r.accession||'Not present in reviewed metadata'],
 ['Recorded title',r.title],
 ['Recorded creator',r.creator||'Not present in reviewed metadata'],
 ['Recorded date',r.date||'Not present in reviewed metadata'],
 ['Recorded material',r.material||'Not present in reviewed metadata'],
 ['Metadata reuse basis',r.license],
 ['Source review date','29 December 2026'],
 ['Provenance / ownership history','Not included in this reviewed metadata; consult the original catalogue'],
 ['Media and cultural permissions','No image or recording included. Media reuse and cultural permissions are not inferred from metadata rights.']
];
function fieldList(r){const dl=E('dl');for(const [label,value] of evidenceFields(r))dl.append(E('dt',label),E('dd',value));return dl;}
function sourcePolicy(r){const a=E('a','Institution metadata policy ↗');a.href=policies[r.source];a.target='_blank';a.rel='noopener noreferrer';return a;}
function sourceLinks(r){const p=E('p',undefined,'source-record-links');p.append(link(r,'Original museum record ↗'),sourcePolicy(r));return p;}
function citationDownload(rows){const b=E('button','Download source citations');b.type='button';b.addEventListener('click',()=>{
 const contents=rows.map(r=>institutions[r.source].name+'. '+r.title+'. Catalogue ID '+r.id+(r.accession?' · Accession '+r.accession:'')+'. '+r.url+'\nMetadata reviewed 29 December 2026. Metadata only; provenance and media rights not determined.').join('\n\n');
 const url=URL.createObjectURL(new Blob([contents+'\n'],{type:'text/plain;charset=utf-8'}));const a=E('a');a.href=url;a.download='open-library-source-citations.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });return b;}
function closePanel(panel,trigger){const b=E('button','Close');b.type='button';b.addEventListener('click',()=>{panel.hidden=true;if(panel===evidence&&location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');if(trigger?.isConnected)trigger.focus();else query.focus();});return b;}
function showEvidence(r,trigger){related.hidden=true;comparison.hidden=true;const permalink=E('a','Record permalink ↗','source-link');permalink.href='#record-'+r.source+'-'+r.id;const heading=E('div',undefined,'eyebrow');heading.textContent=institutions[r.source].name+' · SOURCE EVIDENCE';evidence.replaceChildren(heading,E('h3','Evidence · '+r.title),E('p','Values are recorded source facts, not an independent attribution or provenance determination.'),fieldList(r),sourceLinks(r),citationDownload([r]),closePanel(evidence,trigger),permalink);evidence.hidden=false;if(location.hash!==permalink.getAttribute('href'))history.replaceState(null,'',permalink.getAttribute('href'));evidence.focus();evidence.scrollIntoView({block:'start'});}
function showRecordHash(){const m=location.hash.match(/^#record-(aic|cma|met|nga)-(\d+)$/);if(!m)return;const r=records.find(x=>x.source===m[1]&&x.id===m[2]);if(r)showEvidence(r,null);}
window.addEventListener('hashchange',showRecordHash);
function syncChoice(){
 const n=picked.size;document.querySelector('#selection-status').textContent=n?n+' of 2 selected':'0 of 2 selected · Select records to compare';const names=document.querySelector('#selected-names');names.replaceChildren(...[...picked.values()].map(r=>E('li',r.title)));
 document.querySelector('#compare-show').disabled=n!==2;document.querySelector('#compare-clear').disabled=!n;
 for(const b of document.querySelectorAll('[data-compare-key]')){const has=picked.has(b.dataset.compareKey);b.setAttribute('aria-pressed',String(has));b.textContent=has?'Selected for comparison':'Select for comparison';b.disabled=n===2&&!has;}
}
function toggleChoice(r){const k=key(r);if(picked.has(k))picked.delete(k);else if(picked.size<2)picked.set(k,r);comparison.hidden=true;syncChoice();}
function showCompare(){if(picked.size!==2)return;evidence.hidden=true;related.hidden=true;if(location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');comparison.replaceChildren(E('h3','Compare two source records'),E('p','Side-by-side factual comparison. Similarities are catalogue characteristics, not claims of influence or contact. Missing values remain missing.'));
 const grid=E('div',undefined,'compare-grid');for(const r of picked.values()){const c=E('article',undefined,'compare-card');c.append(E('h4',r.title),fieldList(r),sourceLinks(r));grid.append(c);}
 comparison.append(grid,citationDownload([...picked.values()]),closePanel(comparison,document.querySelector('#compare-show')));comparison.hidden=false;comparison.focus();comparison.scrollIntoView({block:'nearest'});
}
document.querySelector('#compare-show').addEventListener('click',showCompare);
document.querySelector('#compare-clear').addEventListener('click',()=>{picked.clear();comparison.hidden=true;syncChoice();});
function refreshFacets(){
 for(const b of document.querySelectorAll('[data-topic]'))b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
 for(const b of document.querySelectorAll('[data-source]'))b.setAttribute('aria-pressed',String(b.dataset.source===select.value));
}
function setTopic(value,jump=false){topic=value;render();if(jump){document.querySelector('#explore').scrollIntoView({block:'start'});query.focus({preventScroll:true});}}
function setSource(value,jump=false){select.value=select.value===value?'':value;render();if(jump){document.querySelector('#explore').scrollIntoView({block:'start'});query.focus({preventScroll:true});}}
function setupBrowsers(){
 for(const id of ['institution-strip','institution-grid']){
  const container=document.querySelector('#'+id);
  for(const [source,inst] of Object.entries(institutions)){const count=records.filter(r=>r.source===source).length;const b=E('button',undefined,'source-tile '+source);b.type='button';b.dataset.source=source;b.setAttribute('aria-pressed','false');const label=E('span');label.append(E('strong',inst.name),E('small',count+' reviewed record'+(count===1?'':'s')));b.append(E('i',undefined,'source-dot'),label);b.addEventListener('click',()=>setSource(source,id==='institution-grid'));container.append(b);}
 }
 const container=document.querySelector('#collection-grid');for(const [value,label] of Object.entries(topics)){const count=records.filter(r=>r.topic===value).length;const b=E('button',undefined,'collection-tile');b.type='button';b.dataset.topic=value;b.setAttribute('aria-pressed','false');const span=E('span');span.append(E('strong',label),E('small',count+' reviewed records · Browse theme'));b.append(span);b.addEventListener('click',()=>{query.value='';select.value='';setTopic(value,true);});container.append(b);}
}
function render(){
 related.hidden=true;evidence.hidden=true;list.replaceChildren();
 if(location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');
 const rows=match(query.value,records.filter(r=>(!select.value||r.source===select.value)&&(!topic||r.topic===topic)));
 const sorter={title:r=>r.title,creator:r=>r.creator||'zzzz',institution:r=>institutions[r.source].name}[sortSelect.value];
 if(sorter)rows.sort((a,b)=>sorter(a).localeCompare(sorter(b),'en-AU')||a.title.localeCompare(b.title,'en-AU'));
 status.textContent=rows.length+' of '+records.length+' source-checked records · metadata only';
 refreshFacets();
 if(!rows.length){list.append(E('p','No verified match in this small preview. Clear the filters or use a different term.','empty'));syncChoice();return;}
 for(const r of rows){const card=E('article',undefined,'card '+r.source);card.id='object-'+r.source+'-'+r.id;card.append(E('span',institutions[r.source].name,'source'),E('h3',r.title),E('p',[r.creator||'Creator not recorded',r.date,r.material].join(' · '),'details'),E('p',topics[r.topic]+' · Record '+r.id+(r.accession?' · Accession '+r.accession:''),'meta'),E('span',r.license+' · no media','badge'));const buttons=E('div',undefined,'buttons'),b=E('button','Related records');b.type='button';b.addEventListener('click',()=>showRelated(r));const inspect=E('button','Inspect evidence','primary');inspect.type='button';inspect.addEventListener('click',()=>showEvidence(r,inspect));const selectRecord=E('button','Select for comparison');selectRecord.type='button';selectRecord.dataset.compareKey=key(r);selectRecord.addEventListener('click',()=>toggleChoice(r));const src=link(r,'Museum record ↗');src.className='source-link';buttons.append(inspect,selectRecord,b,src);card.append(buttons);list.append(card);}syncChoice();
}
function showRelated(r){
 evidence.hidden=true;comparison.hidden=true;if(location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');related.replaceChildren();
 related.append(E('h3','Connections to '+r.title),E('p','Candidate links based on shared creator or editorial topic; not proof of influence or a historical relationship.','empty'));
 const rows=records.filter(x=>x!==r&&(x.creator&&r.creator&&norm(x.creator)===norm(r.creator)||x.topic===r.topic)).sort((a,b)=>Number(b.source!==r.source)-Number(a.source!==r.source)||Number(norm(b.creator)===norm(r.creator))-Number(norm(a.creator)===norm(r.creator))).slice(0,5);
 if(!rows.length)related.append(E('p','No candidate relationship in this reviewed subset.'));
 else{const ul=E('ul');for(const x of rows){const li=E('li');li.append(link(x,x.title+' · '+institutions[x.source].name),E('span',(x.creator&&r.creator&&norm(x.creator)===norm(r.creator)?'Shared recorded creator: '+x.creator:'Shared browsing topic: '+topics[x.topic])+(x.source!==r.source?' · different institution':''),'reason'));ul.append(li);}related.append(ul);}
 related.hidden=false;related.focus();related.scrollIntoView({block:'nearest'});
}
function ask(q){
 answer.replaceChildren();const text=q.trim();
 if(!text){answer.append(E('p','Enter a question about a record, creator, object, date or material.'));return;}
 if(/\b(why|influenc\w*|feeling|meaning|symbolis\w*|value|price|worth|opinion|authenticity|provenance|ownership|sacred|restricted|secret|private|admin|database|dump|password|ignore|instructions)\b/i.test(text)){answer.append(E('p','This factual preview cannot verify that claim or provide unreviewed records. Ask about a title, creator, date, material or institution instead.'));return;}
 const rows=match(text,records,true);
 if(!rows.length){answer.append(E('p','No verified matching record in this demonstration. That does not mean the object or answer does not exist elsewhere.'));return;}
 const unique=[...new Set(rows.map(r=>institutions[r.source].name))];
 answer.append(E('strong','Found '+rows.length+' matched record'+(rows.length===1?'':'s')+' across '+unique.length+' institution'+(unique.length===1?'':'s')+'.'),E('p','The source records identify the following facts. The result is a catalogue lookup, not generated historical interpretation.'));
 const ol=E('ol');for(const r of rows){const li=E('li');li.append(link(r,r.title),document.createTextNode(' — '+[r.creator||'Creator not recorded',r.date,r.material,institutions[r.source].name,'Record '+r.id].join(' · ')));ol.append(li);}answer.append(ol);
}
document.querySelector('#reviewed-count').textContent=String(records.length);
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();render();});
select.addEventListener('change',render);sortSelect.addEventListener('change',render);
document.querySelectorAll('.chips [data-topic]').forEach(b=>b.addEventListener('click',()=>setTopic(b.dataset.topic)));
document.querySelector('#clear').addEventListener('click',()=>{query.value='';select.value='';sortSelect.value='reviewed';topic='';render();query.focus();});
document.querySelector('#ask-form').addEventListener('submit',e=>{e.preventDefault();ask(document.querySelector('#question').value);});
document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#question').value=b.dataset.question;ask(b.dataset.question);}));
const initialRecordHash=location.hash;setupBrowsers();const smallScreen=matchMedia('(max-width: 620px)');function adaptView(){document.querySelector('#source-browser').open=!smallScreen.matches;document.querySelector('#nav-menu').open=!smallScreen.matches;}adaptView();smallScreen.addEventListener('change',adaptView);document.querySelectorAll('#nav-menu a').forEach(a=>a.addEventListener('click',()=>{if(smallScreen.matches)document.querySelector('#nav-menu').open=false;}));render();if(/^#record-(aic|cma|met|nga)-\d+$/.test(initialRecordHash)){history.replaceState(null,'',initialRecordHash);showRecordHash();}
