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
function render(){
  related.hidden=true;list.replaceChildren();
  const rows=match(query.value,records.filter(r=>(!select.value||r.source===select.value)&&(!topic||r.topic===topic)));
  status.textContent=rows.length+' of '+records.length+' source-checked records · metadata only';
  if(!rows.length){list.append(E('p','No verified match in this small preview. Clear the filters or use a different term.','empty'));return;}
  for(const r of rows){const card=E('article',undefined,'card');card.append(E('span',institutions[r.source].name,'source'),E('h3',r.title),E('p',[r.creator||'Creator not recorded',r.date,r.material].join(' · '),'details'),E('p','Record '+r.id+(r.accession?' · Accession '+r.accession:''),'meta'),E('span',r.license,'badge'));const buttons=E('div',undefined,'buttons'),b=E('button','Related records');b.type='button';b.addEventListener('click',()=>showRelated(r));buttons.append(link(r),b);card.append(buttons);list.append(card);}
}
function showRelated(r){
 related.replaceChildren();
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
 const rows=match(text,records,true).slice(0,6);
 if(!rows.length){answer.append(E('p','No verified matching record in this demonstration. That does not mean the object or answer does not exist elsewhere.'));return;}
 const unique=[...new Set(rows.map(r=>institutions[r.source].name))];
 answer.append(E('strong','Found '+rows.length+' matched record'+(rows.length===1?'':'s')+' across '+unique.length+' institution'+(unique.length===1?'':'s')+'.'),E('p','The source records identify the following facts. The result is a catalogue lookup, not generated historical interpretation.'));
 const ol=E('ol');for(const r of rows){const li=E('li');li.append(link(r,r.title),document.createTextNode(' — '+[r.creator||'Creator not recorded',r.date,r.material,institutions[r.source].name,'Record '+r.id].join(' · ')));ol.append(li);}answer.append(ol);
}
document.querySelector('#reviewed-count').textContent=String(records.length);
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();render();});
select.addEventListener('change',render);
document.querySelectorAll('[data-topic]').forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;document.querySelectorAll('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();}));
document.querySelector('#clear').addEventListener('click',()=>{query.value='';select.value='';topic='';document.querySelectorAll('[data-topic]').forEach(x=>x.setAttribute('aria-pressed',String(!x.dataset.topic)));render();query.focus();});
document.querySelector('#ask-form').addEventListener('submit',e=>{e.preventDefault();ask(document.querySelector('#question').value);});
document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#question').value=b.dataset.question;ask(b.dataset.question);}));
render();
