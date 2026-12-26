const $=id=>document.getElementById(id);
const QUADS=[
 {key:'do',title:'★ DO FIRST',sub:'Urgent + Important — do these now.',u:1,i:1},
 {key:'schedule',title:'◷ SCHEDULE',sub:'Important, not urgent — plan a time.',u:0,i:1},
 {key:'delegate',title:'→ DELEGATE',sub:'Urgent, not important — hand it over or do it fast.',u:1,i:0},
 {key:'drop',title:'✕ DROP',sub:'Neither — let it go.',u:0,i:0}];
let tasks=[];try{tasks=JSON.parse(localStorage.getItem('era-eisenhower')||'[]');}catch(e){tasks=[];}
function save(){localStorage.setItem('era-eisenhower',JSON.stringify(tasks));}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function quadOf(t){return QUADS.find(q=>q.u===t.u&&q.i===t.i);}
function render(){$('board').innerHTML=QUADS.map(q=>{const list=tasks.filter(t=>quadOf(t).key===q.key);
  const open=list.filter(t=>!t.done).length;
  return '<div class="quad"><h3>'+q.title+' <span class="chip">'+open+' open</span></h3><p>'+q.sub+'</p>'+
   (list.length?list.map(t=>'<div class="task'+(t.done?' done':'')+'"><span>'+esc(t.text)+'</span>'+
    '<button class="btn ghost small" data-done="'+t.id+'">'+(t.done?'Undo':'✓')+'</button>'+
    '<button class="btn ghost small" data-del="'+t.id+'">✕</button></div>').join('')
    :'<div class="empty">No tasks here yet.</div>')+'</div>';}).join('');
 document.querySelectorAll('[data-done]').forEach(b=>b.onclick=()=>{const t=tasks.find(x=>x.id===+b.dataset.done);t.done=!t.done;save();render();});
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{tasks=tasks.filter(x=>x.id!==+b.dataset.del);save();render();});
 const doOpen=tasks.filter(t=>quadOf(t).key==='do'&&!t.done).length;
 const schedOpen=tasks.filter(t=>quadOf(t).key==='schedule'&&!t.done).length;
 if(tasks.length)$('status').textContent=doOpen?'Focus: clear your '+doOpen+' DO FIRST task(s), then protect time for '+schedOpen+' SCHEDULE task(s).'
  :'No urgent-important tasks open. Invest in your '+schedOpen+' SCHEDULE task(s) — that is where growth happens.';}
function add(text,u,i){tasks.push({id:Date.now()+Math.random(),text,u,i,done:false});save();render();}
$('addBtn').onclick=()=>{const text=$('task').value.trim();if(!text){$('status').className='status bad';$('status').textContent='Type a task first.';$('task').focus();return;}
 $('status').className='status ok';add(text,+$('urgent').value,+$('important').value);$('task').value='';$('task').focus();};
$('task').addEventListener('keydown',e=>{if(e.key==='Enter')$('addBtn').click();});
$('sampleBtn').onclick=()=>{[['Fix leaking tap today',1,1],['Plan next month budget',0,1],['Reply to routine messages',1,0],['Endless scrolling',0,0]]
 .forEach(s=>tasks.push({id:Date.now()+Math.random(),text:s[0],u:s[1],i:s[2],done:false}));save();render();};
$('clearDoneBtn').onclick=()=>{const n=tasks.filter(t=>t.done).length;tasks=tasks.filter(t=>!t.done);save();render();
 $('status').className='status';$('status').textContent=n?n+' completed task(s) cleared.':'No completed tasks to clear.';};
render();
