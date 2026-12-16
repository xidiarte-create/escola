'use strict';
const AulaTemporitzacio=(()=>{
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
 const clean=x=>String(x??'').replace(/\s+/g,' ').trim();
 // Extractive summary: no new activities or invented references.
 function brief(s){s=clean(s);const sentences=s.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g);if(!sentences||s.length<=330)return s;return sentences.slice(0,2).join(' ').trim();}
 function math(p){return p.sessions.map(s=>{const refs=Array.isArray(s.referencies)?s.referencies:[];const text=Array.isArray(s.referencies)?brief(s.descripcio.split('\nActivitats del dossier: ')[0])+'\nActivitats del dossier: '+(refs.join('; ')||'Sense exercicis nous assignats.'):brief(s.descripcio);return {numero:s.numero,text,refs};});}
 // Presentation only: keep the internal IDs in the SA and its data.
 // Use the original title/number when known; otherwise use the public activity/question number.
 function displayRows(rows,{original=false}={}){
  const labels=new Map();
  const fallback=id=>(id[0]==='P'?'Pregunta ':'Activitat ')+id.slice(1);
  for(const row of rows){
   for(const ref of [...(row.refs||[]),...(row.labels||[])]){
    const m=String(ref).trim().match(/^([AP][1-9]\d*)(?:\s*[·•:.—–-]\s*|\s+)?(.*)$/u);
    if(!m)continue;
    const [,id,raw]=m,title=raw.trim();
    if(!title){if(!labels.has(id))labels.set(id,{title:'',label:fallback(id)});continue;}
    const numbered=/^(?:(?:activitat|exercici|pregunta|tasca|fitxa)\s+(?:n[úu]m\.?\s*)?\d+|\d+[.)ºª:-](?:\s|$))/iu.test(title);
    labels.set(id,{title,label:original||numbered?title:fallback(id)+' · '+title});
   }
  }
  const re=/\b[AP][1-9]\d*\b/gu;
  function render(text){
   let result='',last=0;
   for(const match of text.matchAll(re)){
    const id=match[0],i=match.index;if(i<last)continue;
    result+=text.slice(last,i);last=i+id.length;
    if(id[0]==='A'&&/\b(?:paper|format|mida|full)\s+(?:de\s+)?$/iu.test(text.slice(Math.max(0,i-24),i))){result+=id;continue;}
    const known=labels.get(id),tail=text.slice(last);
    const sep=tail.match(/^(?:[ \t]*[·•:.—–-][ \t]*|[ \t]+)/u);
    const after=sep?tail.slice(sep[0].length):tail;
    const numbered=/^(?:(?:activitat|exercici|pregunta|tasca|fitxa)\s+(?:n[úu]m\.?\s*)?\d+|\d+[.)ºª:-](?:\s|$))/iu;
    if(sep&&known?.title&&after.toLocaleLowerCase('ca').startsWith(known.title.toLocaleLowerCase('ca'))){
     if(original||numbered.test(known.title)){last+=sep[0].length;continue;}
     result+=fallback(id);continue;
    }
    if(sep&&numbered.test(after)){last+=sep[0].length;continue;}
    if(sep&&/^[·•:—–-]/u.test(sep[0].trim())&&after.trim()&&!known?.title){result+=fallback(id);continue;}
    result+=known?.label||fallback(id);
   }
   return result+text.slice(last);
  }
  return rows.map(row=>({...row,text:render(String(row.text??''))}));
 }
 // One canonical 12-session sequence: shared by the SA and the Word planning.
 function language(p,ctx){
  if(Array.isArray(p.sessions)&&p.sessions.length===12)return p.sessions;
  const questions=ctx.preguntes||[], activities=ctx.activitats||[];
  const result=[];
  const add=(index,text,items=[])=>{const refs=items.map(a=>a.id);result.push({numero:result.length+1,text,refs,fases:[{index,minuts:45,ids:refs}]});};
  const title=clean(ctx.titol);
  const describe=a=>{const t=clean(a.enunciat||a.tipus||'Activitat');return a.id+' · '+(t.length>95?t.slice(0,92)+'…':t);};
  const distribute=(items,count,fn)=>{for(let i=0;i<count;i++)fn(items.slice(Math.ceil(i*items.length/count),Math.ceil((i+1)*items.length/count)),i);};
  add(0,'Presentar la lectura «'+title+'». Observar el títol, anticipar el contingut, activar coneixements previs i fer una primera lectura guiada. Compartir hipòtesis i aclarir vocabulari del text.');
  const readingSlots=Math.max(2,Math.min(5,Math.round(9*questions.length/Math.max(1,questions.length+activities.length))));
  const readingReview=['Rellegir el text i localitzar informació explícita; justificar oralment les respostes amb fragments de la lectura.','Revisar el sentit global, ordenar les idees principals i comentar les dificultats de comprensió.','Contrastar interpretacions del text amb un company i justificar-les.','Revisar vocabulari del text i explicar les paraules en context.','Reformular oralment el contingut de la lectura i comprovar la comprensió.'];
  distribute(questions,readingSlots,(items,i)=>add(1,items.length?'Rellegir «'+title+'» i resoldre les preguntes de comprensió indicades. Justificar les respostes amb el text i revisar-les.\n'+items.map(describe).join('\n'):readingReview[i],items));
  const activitySlots=9-readingSlots;
  const review=['Reprendre les activitats de llengua ja introduïdes amb modelatge i suport; explicar les instruccions i els procediments.','Revisar els exemples de les activitats de llengua, comparar estratègies i practicar els apartats que presenten dificultats.','Revisar les respostes de les activitats de llengua en parelles i justificar els canvis.','Consolidar els continguts de les activitats amb una nova revisió dels apartats menys assolits.','Practicar els continguts de les activitats de llengua amb suport del dossier teòric, si està disponible.','Comprovar els aprenentatges de les activitats de llengua i fer una correcció guiada.','Acabar i revisar les activitats de llengua pendents, explicant els errors i les rectificacions.'];
  distribute(activities,activitySlots,(items,i)=>add(1,items.length?'Treballar les activitats de llengua següents'+(items.some(a=>a.ampliacio)?' (inclou ampliació)':'')+'. Presentar un exemple, resoldre els apartats i fer una revisió formativa.\n'+items.map(describe).join('\n'):review[i],items));
  add(2,'Posar en comú les respostes de comprensió i les activitats de llengua. Identificar errors freqüents, rectificar-los i sintetitzar els continguts treballats al dossier.');
  add(3,'Aplicar els aprenentatges de la lectura i les activitats en una explicació oral o producció breu relacionada amb «'+title+'» (proposta complementària). Revisar el dossier i fer una autoavaluació final.');
  return result;
 }
 function fill(xml,rows,months){const doc=new DOMParser().parseFromString(xml,'application/xml'),body=doc.getElementsByTagNameNS(ns,'body')[0],kids=(e,n)=>Array.from(e.children).filter(x=>x.namespaceURI===ns&&x.localName===n),table=kids(body,'tbl')[0];if(!table)throw Error('La plantilla de temporització no conté la taula esperada.');const rs=kids(table,'tr');if(rs.length<2||kids(rs[1],'tc').length!==2)throw Error('Plantilla de temporització incorrecta.');const make=n=>doc.createElementNS(ns,'w:'+n),attr=(e,k,v)=>e.setAttributeNS(ns,'w:'+k,v);
 function put(tc,value,label){for(const p of kids(tc,'p'))p.remove();for(const line of String(value).split('\n')){const p=make('p'),pr=make('pPr'),jc=make('jc'),sp=make('spacing');attr(jc,'val',label?'center':'left');attr(sp,'after','60');pr.append(sp,jc);p.append(pr);const r=make('r'),rp=make('rPr'),font=make('rFonts'),size=make('sz'),color=make('color');for(const k of ['ascii','hAnsi','cs'])attr(font,k,label?'Cabin Sketch':'Arial');attr(size,'val',label?'24':'22');attr(color,'val','222222');rp.append(font,color,size);r.append(rp);const t=make('t');t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve');t.textContent=line;r.append(t);p.append(r);tc.append(p);}const cp=kids(tc,'tcPr')[0],va=cp&&kids(cp,'vAlign')[0];if(va)attr(va,'val','center');}
 const base=rs[1].cloneNode(true);for(const r of rs.slice(1))r.remove();for(const s of rows){const r=base.cloneNode(true),cells=kids(r,'tc');for(const h of Array.from(r.getElementsByTagNameNS(ns,'trHeight')))h.remove();const pr=kids(r,'trPr')[0],cs=pr&&kids(pr,'cantSplit')[0];if(cs)attr(cs,'val','1');put(cells[0],'SESSIÓ '+s.numero,true);put(cells[1],s.text,false);table.append(r);}if(clean(months)){const t=Array.from(body.getElementsByTagNameNS(ns,'t')).find(e=>e.textContent.includes('MESOS EN ELS QUALS'));if(t)t.textContent=clean(months);}return new XMLSerializer().serializeToString(doc);}
 function mount({button,host,get,error}){const b=document.getElementById(button),root=document.getElementById(host);let snapshot=null;const make=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e};function clear(){snapshot=null;root.hidden=true;root.replaceChildren();}async function download(){if(!snapshot)return;const current=snapshot;const controls=Array.from(root.querySelectorAll('textarea'));const rows=current.rows.map((r,i)=>({...r,text:controls[i].value.trim()||r.text}));try{const r=await fetch('plantilla-temporitzacio.docx',{cache:'no-cache'});if(!r.ok)throw Error('Falta la plantilla de temporització al repositori.');const entries=unzipStored(await r.arrayBuffer()),x=entries.find(e=>e.name==='word/document.xml');x.data=saEnc.encode(fill(saDec.decode(x.data),rows,root.querySelector('input').value));const url=URL.createObjectURL(packZip(entries)),a=make('a');a.href=url;a.download='Temporitzacio-'+current.title.replace(/[^\p{L}\p{N}]+/gu,'-').slice(0,65)+'.docx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}catch(e){error(e.message);}}b.onclick=()=>{try{const data=get();if(!data)return;clear();snapshot={...data,rows:displayRows(data.rows,{original:!!data.original})};root.append(make('h2','Temporització · '+data.title),make('p',data.rows.length+' sessions de 45 minuts · '+data.rows.length*45+' minuts'));const l=make('label','Mesos de desenvolupament (opcional)');const input=make('input');input.placeholder='Ex.: Gener i febrer';l.append(input);root.append(l,make('p',data.note||'Resum extret de la SA. Pots ajustar la redacció abans de descarregar; els canvis només afecten aquesta plantilla.'));const table=make('table');table.style.cssText='width:100%;border-collapse:collapse;table-layout:fixed';const tr=make('tr');for(const txt of ['SESSIONS','ACTIVITATS, RACONS, FITXES, ETC.']){const th=make('th',txt);th.style.cssText='border:1px solid #999;padding:8px;color:#a95245';tr.append(th);}tr.firstChild.style.width='22%';table.append(tr);for(const s of snapshot.rows){const row=make('tr'),a=make('td','SESSIÓ '+s.numero),c=make('td'),ta=make('textarea');ta.value=s.text;ta.rows=Math.max(3,Math.ceil(s.text.length/80));ta.setAttribute('aria-label','Descripció de la sessió '+s.numero);ta.style.cssText='width:100%;box-sizing:border-box;resize:vertical;font:inherit';for(const td of [a,c])td.style.cssText='border:1px solid #999;padding:8px;vertical-align:middle';c.append(ta);row.append(a,c);table.append(row);}const dl=make('button','Descarregar temporització en Word');dl.type='button';dl.onclick=download;root.append(table,dl);root.hidden=false;root.scrollIntoView({behavior:'smooth'});}catch(e){error(e.message);}};return {clear};}
 return {math,language,fill,mount,displayRows};})();
