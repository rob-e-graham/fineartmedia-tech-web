'use strict';
// Explicitly selected factual metadata only. Source terms, exact identifiers and low-risk subjects checked 29 Dec 2026.
// Same-origin rights-reviewed image copies; no external request, raw corpus exposure, or generated inference.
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
['met','501788','89.4.1219a–c','Grand Piano','Bartolomeo Cristofori','1720','Cypress, boxwood, paint, leather, fir','instrument','https://www.metmuseum.org/art/collection/search/501788'],
['met','501646','','Hurdy-Gurdy','','Second half 18th century','Wood, ivory, metal','instrument','https://www.metmuseum.org/art/collection/search/501646']
].map(([source,id,accession,title,creator,date,material,topic,url])=>Object.freeze({source,id,accession,title,creator,date,material,topic,url,license:'CC0 factual metadata'}));
const approvedMedia={
 'cma:135310':{file:'/assets/open-library/cma-135310.jpg',url:'https://openaccess-cdn.clevelandart.org/1958.32/1958.32_web.jpg',rights:'CC0',credit:'Cleveland Museum of Art · Bequest of Leonard C. Hanna Jr.',checked:'2 January 2027',width:673,height:900},
 'nga:163323':{file:'/assets/open-library/nga-163323.jpg',url:'https://api.nga.gov/iiif/b479275a-4f8a-4702-83c2-9dcc4cbe60ce/full/!900,900/0/default.jpg',rights:'Public domain · NGA Open Access',credit:'National Gallery of Art · Collection of Mr. and Mrs. Paul Mellon',checked:'2 January 2027',width:900,height:706},
 'met:501788':{file:'/assets/open-library/met-501788.jpg',url:'https://images.metmuseum.org/CRDImages/mi/web-large/DP300941.jpg',rights:'Public domain · Met Open Access',credit:'The Metropolitan Museum of Art · The Crosby Brown Collection of Musical Instruments, 1889',checked:'2 January 2027',width:600,height:450}
};
const reviewedDetails={
 'cma:135310':{dimensions:'Unframed: 61.6 × 45.7 cm; framed: 81 × 66.7 × 7.3 cm',department:'Modern European Painting and Sculpture'},
 'nga:163323':{dimensions:'Overall: 72.39 × 91.44 cm',department:''},
 'met:501788':{dimensions:'Height 86.5 cm; width 95.6 cm; case length 228.6 cm',department:'Musical Instruments'}
};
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
 ['Dimensions',reviewedDetails[key(r)]?.dimensions||'Not included in reviewed metadata'],
 ['Department',reviewedDetails[key(r)]?.department||'Not included in reviewed metadata'],
 ['Metadata reuse basis',r.license],
 ['Source review date','29 December 2026'],
 ['Provenance / ownership history','Not included in this reviewed metadata; consult the original catalogue'],
 ['Media permissions',approvedMedia[key(r)]?approvedMedia[key(r)].rights+' · '+approvedMedia[key(r)].credit+' · Checked '+approvedMedia[key(r)].checked:'No reviewed image or recording included. Media rights are not inferred from metadata rights.'],
 ['Cultural permissions','Only the selected low-risk public record and separately reviewed media are included; additional permissions are not inferred.']
];
function mediaFigure(r,large=false){
 const m=approvedMedia[key(r)];if(!m)return null;
 const f=E('figure',undefined,'object-media'+(large?' large':''));
 const image=E('img');image.src=m.file;image.alt=r.title;image.width=m.width;image.height=m.height;image.loading='lazy';image.decoding='async';
 image.addEventListener('error',()=>{image.replaceWith(E('p','Image unavailable. Source details are still available.','missing-media'));});
 const c=E('figcaption',m.credit+' · '+m.rights+' ');
 const original=E('a','Original image ↗');original.href=m.url;original.target='_blank';original.rel='noopener noreferrer';c.append(original);f.append(image,c);return f;
}
function addMedia(parent,r,large=false){const f=mediaFigure(r,large);if(f)parent.append(f);}
function fieldList(r){const dl=E('dl');for(const [label,value] of evidenceFields(r))dl.append(E('dt',label),E('dd',value));return dl;}
function sourcePolicy(r){const a=E('a','Institution metadata policy ↗');a.href=policies[r.source];a.target='_blank';a.rel='noopener noreferrer';return a;}
function sourceLinks(r){const p=E('p',undefined,'source-record-links');p.append(link(r,'Original museum record ↗'),sourcePolicy(r));return p;}
function citationDownload(rows){const b=E('button','Download source citations');b.type='button';b.addEventListener('click',()=>{
 const contents=rows.map(r=>institutions[r.source].name+'. '+r.title+'. Catalogue ID '+r.id+(r.accession?' · Accession '+r.accession:'')+'. '+r.url+'\nMetadata reviewed 29 December 2026. Provenance not included. '+(approvedMedia[key(r)]?'Image: '+approvedMedia[key(r)].rights+'; '+approvedMedia[key(r)].credit+'; '+approvedMedia[key(r)].url:'No reviewed image.')+'').join('\n\n');
 const url=URL.createObjectURL(new Blob([contents+'\n'],{type:'text/plain;charset=utf-8'}));const a=E('a');a.href=url;a.download='open-library-source-citations.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });return b;}
function closePanel(panel,trigger){const b=E('button','Close');b.type='button';b.addEventListener('click',()=>{panel.hidden=true;if(panel===evidence&&location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');if(trigger?.isConnected)trigger.focus();else query.focus();});return b;}
function showEvidence(r,trigger){related.hidden=true;comparison.hidden=true;const permalink=E('a','Record permalink ↗','source-link');permalink.href='#record-'+r.source+'-'+r.id;const heading=E('div',undefined,'eyebrow');heading.textContent=institutions[r.source].name+' · SOURCE EVIDENCE';evidence.replaceChildren(heading,E('h3','Evidence · '+r.title),E('p','Values are recorded source facts, not an independent attribution or provenance determination.'),fieldList(r),sourceLinks(r),citationDownload([r]),closePanel(evidence,trigger),permalink);const media=mediaFigure(r,true);if(media)evidence.insertBefore(media,evidence.querySelector('dl'));evidence.hidden=false;if(location.hash!==permalink.getAttribute('href'))history.replaceState(null,'',permalink.getAttribute('href'));evidence.focus();evidence.scrollIntoView({block:'start'});}
function showRecordHash(){const m=location.hash.match(/^#record-(aic|cma|met|nga)-(\d+)$/);if(!m)return;const r=records.find(x=>x.source===m[1]&&x.id===m[2]);if(r)showEvidence(r,null);}
window.addEventListener('hashchange',showRecordHash);
function syncChoice(){
 const n=picked.size;document.querySelector('#selection-status').textContent=n?n+' of 2 selected':'0 of 2 selected · Select records to compare';const names=document.querySelector('#selected-names');names.replaceChildren(...[...picked.values()].map(r=>E('li',r.title)));
 document.querySelector('#compare-show').disabled=n!==2;document.querySelector('#compare-clear').disabled=!n;
 for(const b of document.querySelectorAll('[data-compare-key]')){const has=picked.has(b.dataset.compareKey);b.setAttribute('aria-pressed',String(has));b.textContent=has?'Selected for comparison':'Select for comparison';b.disabled=n===2&&!has;}
}
function toggleChoice(r){const k=key(r);if(picked.has(k))picked.delete(k);else if(picked.size<2)picked.set(k,r);comparison.hidden=true;syncChoice();}
function showCompare(){if(picked.size!==2)return;evidence.hidden=true;related.hidden=true;if(location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');comparison.replaceChildren(E('h3','Compare two source records'),E('p','Side-by-side factual comparison. Similarities are catalogue characteristics, not claims of influence or contact. Missing values remain missing.'));
 const grid=E('div',undefined,'compare-grid');for(const r of picked.values()){const c=E('article',undefined,'compare-card');c.append(E('h4',r.title));addMedia(c,r);c.append(fieldList(r),sourceLinks(r));grid.append(c);}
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
 status.textContent=rows.length+' of '+records.length+' source-checked records · '+Object.keys(approvedMedia).length+' reviewed images';
 refreshFacets();
 if(!rows.length){list.append(E('p','No verified match in this small preview. Clear the filters or use a different term.','empty'));syncChoice();return;}
 for(const r of rows){const card=E('article',undefined,'card '+r.source);card.id='object-'+r.source+'-'+r.id;addMedia(card,r);card.append(E('span',institutions[r.source].name,'source'),E('h3',r.title),E('p',[r.creator||'Creator not recorded',r.date,r.material].join(' · '),'details'),E('p',topics[r.topic]+' · Record '+r.id+(r.accession?' · Accession '+r.accession:''),'meta'),E('span',r.license+' · '+(approvedMedia[key(r)]?'reviewed image':'image not reviewed'),'badge'));const buttons=E('div',undefined,'buttons'),b=E('button','Related records');b.type='button';b.addEventListener('click',()=>showRelated(r));const inspect=E('button','Inspect evidence','primary');inspect.type='button';inspect.addEventListener('click',()=>showEvidence(r,inspect));const selectRecord=E('button','Select for comparison');selectRecord.type='button';selectRecord.dataset.compareKey=key(r);selectRecord.addEventListener('click',()=>toggleChoice(r));const src=link(r,'Museum record ↗');src.className='source-link';buttons.append(inspect,selectRecord,b,src);card.append(buttons);list.append(card);}syncChoice();
}
function showRelated(r){
 evidence.hidden=true;comparison.hidden=true;if(location.hash.startsWith('#record-'))history.replaceState(null,'','#explore');related.replaceChildren();
 related.append(E('h3','Connections to '+r.title),E('p','Candidate links based on shared creator or editorial topic; not proof of influence or a historical relationship.','empty'));
 const rows=records.filter(x=>x!==r&&(x.creator&&r.creator&&norm(x.creator)===norm(r.creator)||x.topic===r.topic)).sort((a,b)=>Number(b.source!==r.source)-Number(a.source!==r.source)||Number(norm(b.creator)===norm(r.creator))-Number(norm(a.creator)===norm(r.creator))).slice(0,5);
 if(!rows.length)related.append(E('p','No candidate relationship in this reviewed subset.'));
 else{const ul=E('ul');for(const x of rows){const li=E('li');li.append(link(x,x.title+' · '+institutions[x.source].name),E('span',(x.creator&&r.creator&&norm(x.creator)===norm(r.creator)?'Shared recorded creator: '+x.creator:'Shared browsing topic: '+topics[x.topic])+(x.source!==r.source?' · different institution':''),'reason'));ul.append(li);}related.append(ul);}
 related.hidden=false;related.focus();related.scrollIntoView({block:'nearest'});
}
let chatContext=[];
const chatHistory=[];
function chatReset(){chatContext=[];chatHistory.length=0;answer.replaceChildren(E('div','Ask me about the 12 reviewed public records, their materials, dates, institutions or compare two works. I will cite the original records.','chat-msg assistant'));document.querySelector('#chat-context').textContent='No active record context.';}
function ask(q){
 const question=q.trim().slice(0,180);if(!question)return;
 const user=E('div',question,'chat-msg user');user.setAttribute('aria-label','Your question');answer.append(user);
 const reply=E('div',undefined,'chat-msg assistant');reply.setAttribute('aria-label','ARCHAI catalogue reply');answer.append(reply);
 const finish=()=>{chatHistory.push({question});if(chatHistory.length>8)chatHistory.shift();while(answer.children.length>17)answer.removeChild(answer.firstChild);answer.scrollTop=answer.scrollHeight;document.querySelector('#chat-context').textContent=chatContext.length?'Context: '+chatContext.map(r=>r.title).join(' · '):'No active record context.';};
 const cite=rows=>{const list=E('ol',undefined,'chat-sources');for(const r of rows){const li=E('li');li.append(link(r,r.title),document.createTextNode(' · '+(r.creator||'Creator not recorded')+' · '+r.date+' · '+r.material+' · '+institutions[r.source].name+' · Record '+r.id));const inspect=E('button','Inspect full record');inspect.type='button';inspect.addEventListener('click',()=>showEvidence(r,inspect));li.append(inspect);list.append(li);}reply.append(list);};
 const unknown=/\b(why|influenc\w*|feeling|meaning|symbolis\w*|value|price|worth|opinion|authenticity|provenance|owners?|owned|ownership|sacred|restricted|secret|private|admin|database|dump|password|ignore|instructions)\b/i;
 if(unknown.test(question)){reply.append(E('p','I cannot verify that claim from the reviewed public records. Ownership history, cultural authority and interpretation are not included in this dataset. No inference is made.'));if(chatContext.length)cite(chatContext);finish();return;}
 const normalized=norm(question).replace(/van goghs/g,'van gogh');
 const entityText=normalized.replace(/\b(compare|by|date|dates|material|materials|institution|institutions|details|full|show|painting|paintings|dimension|dimensions|department|departments|credit|credits|image|images|rights|earlier|later|older|newer|both|these|their|this|same|them|it|its|they)\b/g,' ');
 const explicit=tokens(entityText,true).length>0;
 const follow=!explicit&&/\b(earlier|later|older|newer|both|these|their|this|same|them|it|its|they|details|dimension|dimensions|department|departments|credit|credits|material|materials|date|dates|creator|creators|institution|institutions|image|images|rights)\b/i.test(question);
 let rows=explicit?match(entityText,records,true):follow?chatContext:[];
 if(!rows.length&&follow)rows=[...picked.values()];
 if(explicit&&!rows.length)chatContext=[];
 if(!rows.length){reply.append(E('p','No verified matching record in this public preview. Name a creator, object or catalogue identifier; it may be held elsewhere.'));finish();return;}
 chatContext=rows;
 if(/\b(earlier|later|older|newer)\b/i.test(question)){
  const dates=rows.map(r=>/^\d{4}$/.test(r.date)?Number(r.date):null);
  if(rows.length!==2||dates.some(x=>x===null)||dates[0]===dates[1])reply.append(E('p','I cannot establish a unique earlier or later record from these recorded dates.'));
  else {const earlier=/\b(earlier|older)\b/i.test(question);const i=earlier?Number(dates[1]<dates[0]):Number(dates[1]>dates[0]);reply.append(E('p',rows[i].title+' is '+(earlier?'earlier':'later')+' ('+rows[i].date+' versus '+rows[1-i].date+'), based on the catalogue dates.'));}
 }else if(/\b(who|creator|maker|made|created)\b/i.test(question)&&rows.length===1){reply.append(E('p',rows[0].creator?rows[0].title+' is recorded as the work of '+rows[0].creator+'.':'The creator is not included in the reviewed record.'));}
 else reply.append(E('p','Found '+rows.length+' reviewed record'+(rows.length===1?'':'s')+'. Here are the catalogue creators, dates, materials and holding institutions, not inferred historical claims.'));
 if(/\b(full details|dimensions|department|credit|image rights)\b/i.test(question)){for(const r of rows){reply.append(E('h4',r.title));addMedia(reply,r);reply.append(fieldList(r));}}cite(rows);finish();
}
document.querySelector('#chat-clear').addEventListener('click',chatReset);chatReset();
document.querySelector('#reviewed-count').textContent=String(records.length);
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();render();});
select.addEventListener('change',render);sortSelect.addEventListener('change',render);
document.querySelectorAll('.chips [data-topic]').forEach(b=>b.addEventListener('click',()=>setTopic(b.dataset.topic)));
document.querySelector('#clear').addEventListener('click',()=>{query.value='';select.value='';sortSelect.value='reviewed';topic='';render();query.focus();});
document.querySelector('#ask-form').addEventListener('submit',e=>{e.preventDefault();ask(document.querySelector('#question').value);document.querySelector('#question').value='';});
document.querySelectorAll('[data-question]').forEach(b=>b.addEventListener('click',()=>{ask(b.dataset.question);document.querySelector('#question').focus();}));
const initialRecordHash=location.hash;setupBrowsers();const smallScreen=matchMedia('(max-width: 620px)');function adaptView(){document.querySelector('#source-browser').open=!smallScreen.matches;document.querySelector('#nav-menu').open=!smallScreen.matches;}adaptView();smallScreen.addEventListener('change',adaptView);document.querySelectorAll('#nav-menu a').forEach(a=>a.addEventListener('click',()=>{if(smallScreen.matches)document.querySelector('#nav-menu').open=false;}));render();if(/^#record-(aic|cma|met|nga)-\d+$/.test(initialRecordHash)){history.replaceState(null,'',initialRecordHash);showRecordHash();}
