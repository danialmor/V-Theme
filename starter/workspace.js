(function(){
 'use strict';
 const root=document.documentElement,$=id=>document.getElementById(id);
 function node(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
 function paint(d){root.dataset.theme=d.mode;root.dataset.vxt=d.id}
 Theme.onChange(paint);Theme.init({dark:'obsidian'});paint(Theme.current());
 $('palette').append(Theme.picker());
 $('mode').onclick=()=>Theme.mode(Theme.current().mode==='dark'?'light':'dark');
 $('direction').onclick=()=>root.dir=root.dir==='rtl'?'ltr':'rtl';
 $('expand').onclick=()=> $('expand').setAttribute('aria-expanded',root.classList.toggle('rx-open'));
 $('glass').onchange=e=>root.dataset.glass=e.target.value;
 let profile=ThemeDesign.current();
 ThemeDesign.apply(root,profile);
 for(const [key,choices] of Object.entries(ThemeDesign.choices)){
  const label=node('label',key),sel=document.createElement('select');
  for(const [id,title] of choices)sel.add(new Option(title,id));
  sel.value=profile[key];sel.onchange=()=>{profile[key]=sel.value;ThemeDesign.apply(root,profile)};
  label.append(sel);$('options').append(label)
 }
 const pages=[...$('sections').children];
 pages.forEach(btn=>btn.onclick=()=>pages.forEach(b=>{
  b.setAttribute('aria-pressed',String(b===btn));$(b.textContent.toLowerCase()).hidden=b!==btn
 }));
 const data=[['Harbor',78,72],['Orchard',58,64],['Summit',40,40]];
 let editing;
 function edit(i){
  editing=i;const values=data[i]||['',0,0];
  [...$('form').querySelectorAll('input')].forEach((input,j)=>input.value=values[j]);$('edit').showModal()
 }
 $('cancel').onclick=()=>$('edit').close();
 $('add').onclick=$('create').onclick=()=>edit(data.length);
 $('form').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);data[editing]=[f.get('project').trim(),+f.get('plan'),+f.get('actual')];
  $('edit').close();$('query').value='';render()
 };
 function render(){
  for(const id of ['metrics','bars','rows'])$(id).replaceChildren();
  const avg=i=>Math.round(data.reduce((s,r)=>s+r[i],0)/data.length)+'%';
  for(const [name,value] of [['Projects',data.length],['Average plan',avg(1)],['Average actual',avg(2)]]){
   const tile=node('div','');tile.className='card';tile.append(node('small',name),node('strong',value));$('metrics').append(tile)
  }
  data.forEach(([name,plan,actual],i)=>{
   const bar=node('button',''),track=node('progress','');track.max=100;track.value=actual;track.setAttribute('aria-label',name);
   bar.append(node('span',name),track,node('b',actual+'%'));bar.onclick=()=>edit(i);$('bars').append(bar);
   if(!name.toLowerCase().includes($('query').value.trim().toLowerCase()))return;
   const tr=node('tr',''),td=node('td',''),button=node('button','Edit');button.onclick=()=>edit(i);td.append(button);
   tr.append(node('td',name),node('td',plan+'%'),node('td',actual+'%'),td);$('rows').append(tr)
  });
  if(!$('rows').children.length){const td=node('td','No matching projects');td.colSpan=4;$('rows').appendChild(node('tr','')).append(td)}
 }
 $('query').oninput=render;render()
})();
