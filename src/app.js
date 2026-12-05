(function(){
const D=LEAGUE_DATA;
const SLOTS=12, ROUNDS=20;
const pad=n=>String(n).padStart(2,'0');
function pickNo(slot,round){ return round+'.'+pad(round%2===1?slot:(SLOTS+1-slot)); }
function parseBook(name){
  const b=D.books[name]; if(!b) return [];
  return b.picks.split(';').map((s,i)=>{
    const p=s.split('^');
    return {sport:p[0], entry:p[1], round:i+1, pick:pickNo(b.slot,i+1)};
  });
}
const rem=t=>+(t.e-t.p).toFixed(1);
const byRem=D.standings.slice().sort((a,b)=>rem(b)-rem(a));
const maxRem=Math.max.apply(null,D.standings.map(rem));

function statusOf(p){
  if(D.scored.indexOf(p.sport)>-1) return 'scored';
  if(D.eliminated[p.entry]) return 'out';
  return 'live';
}

function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}

function render(name){
  const me=D.standings.find(t=>t.n===name);
  const book=parseBook(name);
  const rankPts=D.standings.findIndex(t=>t.n===name)+1;
  const rankRem=byRem.findIndex(t=>t.n===name)+1;
  const leader=D.standings[0];
  const live=book.filter(p=>statusOf(p)==='live');
  const out=book.filter(p=>statusOf(p)==='out');
  const bySport={};
  live.forEach(p=>{(bySport[p.sport]=bySport[p.sport]||[]).push(p);});
  const liveSports=Object.keys(bySport).sort((a,b)=>bySport[b].length-bySport[a].length);

  document.getElementById('sub').textContent='Multi-sport draft league  ·  '+D.standings.length+' teams  ·  Updated '+D.asOf;
  document.getElementById('bigboard').href='https://omni-fantasy.web.app/BigBoard?league='+D.leagueKey;

  const drift=rankRem-rankPts;
  const driftTxt = drift>1 ? '<strong style="color:var(--red)">projected to fall</strong>' : drift<-1 ? '<strong style="color:var(--green)">projected to climb</strong>' : '<strong>roughly holding position</strong>';
  document.getElementById('verdict').innerHTML=
    '<strong style="color:var(--text)">'+esc(name)+'</strong> sits <strong>'+rankPts+'</strong> of '+D.standings.length+' on points and <strong>'+rankRem+
    '</strong> of '+D.standings.length+' on points still to come, so they are '+driftTxt+'. '+
    live.length+' live entries left across '+liveSports.length+' sport'+(liveSports.length===1?'':'s')+'.';

  document.getElementById('kpis').innerHTML=
    kpi(me.p,'Points ('+ord(rankPts)+')','var(--blue)')+
    kpi(rem(me),'Expected left ('+ord(rankRem)+')', rem(me)>=100?'var(--green)':rem(me)>=85?'var(--yellow)':'var(--red)')+
    kpi(name===leader.n?'Leader':'-'+(leader.p-me.p),'Behind leader', name===leader.n?'var(--green)':'var(--red)')+
    kpi(live.length,'Live entries','var(--blue)');

  // LIVE
  var h='';
  if(liveSports.length){
    h+='<div class="sec-lbl">Live entries by sport</div>';
    liveSports.forEach(sp=>{
      const arr=bySport[sp];
      h+='<div class="card b"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">'+
         '<span class="pill p-live">'+sp+'</span><strong style="color:var(--text)">'+arr.length+' entr'+(arr.length===1?'y':'ies')+'</strong></div>'+
         arr.map(p=>'<div style="padding:2px 0"><span style="color:var(--text)">'+esc(p.entry)+'</span> <span style="color:var(--text3)">'+p.pick+'</span></div>').join('')+
         '</div>';
    });
    const top=liveSports[0];
    h+='<div class="card g"><strong style="color:var(--green)">Biggest concentration: '+top+'</strong> with '+bySport[top].length+
       ' of '+live.length+' live entries. That sport carries a disproportionate share of this team’s remaining upside.</div>';
  } else {
    h+='<div class="card r"><strong style="color:var(--red)">No live entries.</strong> Every sport on this book has been scored or eliminated.</div>';
  }
  if(out.length){
    h+='<div class="sec-lbl">Eliminated</div>';
    out.forEach(p=>{
      const why=D.eliminated[p.entry];
      h+='<div class="card r"><span class="pill p-dead">'+p.sport+'</span> <strong style="color:var(--text)">'+esc(p.entry)+'</strong>'+(why?'<br>'+esc(why):'')+'</div>';
    });
  }
  const missing=D.live.filter(s=>!bySport[s]&&!book.some(p=>p.sport===s));
  if(missing.length) h+='<div class="card y"><strong style="color:var(--yellow)">No exposure at all in:</strong> '+missing.join(', ')+'. Those sports will score for other teams and not this one.</div>';
  document.getElementById('panel-live').innerHTML=h;

  // STANDINGS
  h='<div class="card b"><strong style="color:var(--text)">Two different questions.</strong> <strong>Points</strong> is where a team stands now. <strong>Left</strong> is expected minus current, meaning what the league model still projects from unscored sports. Sorting by Left is the honest read on direction.</div>';
  h+='<div class="sec-lbl">By points</div><table><thead><tr><th>#</th><th>Team</th><th class="num">Pts</th><th class="num">Exp</th><th class="num">Left</th><th style="width:28%">Upside left</th></tr></thead><tbody>';
  D.standings.forEach((t,i)=>{
    h+='<tr class="'+(t.n===name?'me':'')+'"><td class="num dim">'+(i+1)+'</td><td class="team-link" data-team="'+esc(t.n)+'">'+esc(t.n)+'</td>'+
       '<td class="num" style="font-weight:700;color:var(--text)">'+t.p+'</td><td class="num dim">'+t.e+'</td>'+
       '<td class="num" style="font-weight:700;color:'+(rem(t)>=100?'var(--green)':rem(t)>=85?'var(--yellow)':'var(--red)')+'">'+rem(t)+'</td>'+
       '<td><div class="bar"><i style="width:'+Math.round(rem(t)/maxRem*100)+'%"></i></div></td></tr>';
  });
  h+='</tbody></table>';
  h+='<div class="sec-lbl">Scored sports</div><div class="scroll"><table><thead><tr><th>Team</th>'+D.scored.map(s=>'<th class="num">'+s+'</th>').join('')+'</tr></thead><tbody>';
  D.standings.forEach(t=>{
    h+='<tr class="'+(t.n===name?'me':'')+'"><td class="team-link" data-team="'+esc(t.n)+'">'+esc(t.n)+'</td>'+D.scored.map(s=>{const v=t.s[s]||0;
      return '<td class="num" style="color:'+(v>=80?'var(--green)':v>=30?'var(--yellow)':v>0?'var(--text2)':'var(--text3)')+'">'+v+'</td>';}).join('')+'</tr>';
  });
  h+='</tbody></table></div>';
  document.getElementById('panel-standings').innerHTML=h;

  // BOOK
  h='<div class="legend"><span><span class="dot" style="background:var(--green)"></span>Live</span>'+
    '<span><span class="dot" style="background:var(--red)"></span>Eliminated</span>'+
    '<span><span class="dot" style="background:var(--text3)"></span>Final (points earned)</span></div>';
  h+='<table><thead><tr><th class="num">Pick</th><th>Sport</th><th>Entry</th><th class="num">Result</th></tr></thead><tbody>';
  var rr=(D.results&&D.results[name])||{};
  book.forEach(function(p){
    var cell;
    if(Object.prototype.hasOwnProperty.call(rr,p.pick)){
      var pts=rr[p.pick];
      cell='<span style="font-weight:700;color:'+(pts>0?'var(--green)':'var(--text3)')+'">'+pts+' pts</span>';
    } else if(D.eliminated[p.entry]){
      cell='<span class="pill p-dead">OUT</span>';
    } else {
      cell='<span class="pill p-live">LIVE</span>';
    }
    h+='<tr><td class="num dim">'+p.pick+'</td><td class="dim">'+p.sport+'</td><td style="color:var(--text)">'+esc(p.entry)+'</td><td class="num">'+cell+'</td></tr>';
  });
  h+='</tbody></table>';
  var booked=book.reduce(function(a,p){return a+(rr[p.pick]||0);},0);
  h+='<div class="card"><strong style="color:var(--text)">Points banked so far: '+booked+'.</strong> '+
     'Each row shows that entry\'s own result, taken straight from the league big board. LIVE entries have not been scored yet; OUT means eliminated with no points.</div>';
    const cnt={}; book.forEach(p=>{cnt[p.sport]=(cnt[p.sport]||0)+1;});
  const alloc=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(s=>s+' '+cnt[s]).join('  ·  ');
  h+='<div class="card"><strong style="color:var(--text)">Draft allocation.</strong> '+ROUNDS+' picks from slot '+D.books[name].slot+'.<br><span class="dim">'+alloc+'</span></div>';
  document.getElementById('panel-roster').innerHTML=h;

  // WATCH
  h='<div class="card b">There are no lineups, waivers or trades in this format. Every book is locked from draft day, so this is about knowing which events still matter and when.</div>';
  h+='<div class="sec-lbl">Remaining calendar</div><table><thead><tr><th>When</th><th>Sport</th><th>Event</th><th>This team</th></tr></thead><tbody>';
  const CAL=[
    {w:"Dec 7 2026",s:"NCAAF",e:"CFP selection and seeding"},
    {w:"Dec 2026 to Jan 2027",s:"NCAAF",e:"Bowls and the 12-team playoff"},
    {w:"Jan 19 2027",s:"NCAAF",e:"CFP National Championship"},
    {w:"Jan 2027",s:"NFL",e:"Playoffs begin"},
    {w:"Feb 8 2027",s:"NFL",e:"Super Bowl LXI"}
  ];
  CAL.forEach(c=>{
    const mine=(bySport[c.s]||[]).map(p=>p.entry).join(', ');
    h+='<tr><td class="dim" style="white-space:nowrap">'+c.w+'</td><td><span class="pill '+(mine?'p-live':'p-done')+'">'+c.s+'</span></td>'+
       '<td style="color:var(--text)">'+c.e+'</td><td class="'+(mine?'':'dim')+'">'+(mine?esc(mine):'no exposure')+'</td></tr>';
  });
  h+='</tbody></table>';
  h+='<div class="sec-lbl">Scoring</div><div class="card">Points are awarded by how far an entry advances: <strong style="color:var(--green)">80</strong>, <strong style="color:var(--yellow)">50</strong>, <strong style="color:var(--yellow)">30</strong>, <strong class="dim">20</strong>, or <strong style="color:var(--text3)">0</strong>. One 100 has been awarded in NHL.</div>';
  if(D.notes.WC) h+='<div class="card y"><strong style="color:var(--yellow)">Note on the World Cup.</strong> '+esc(D.notes.WC)+'</div>';
  document.getElementById('panel-watch').innerHTML=h;
  renderBigBoard(name);

  document.getElementById('foot').innerHTML='Data pulled from the Omnifantasy big board and standings on '+D.asOf+'. Static snapshot, no live connection.';
}
function renderBigBoard(name){
  var slotOwner={}; Object.keys(D.books).forEach(function(o){slotOwner[D.books[o].slot]=o;});
  var pad=function(n){return String(n).padStart(2,'0');};
  var booksCache={}; Object.keys(D.books).forEach(function(o){
    booksCache[o]=D.books[o].picks.split(';').map(function(x){return x.split('^');});});
  var h='<div class="card b"><strong style="color:var(--text)">The full draft, in order.</strong> All 240 picks, snake order. Your rows are highlighted. Result is the points that entry earned, or LIVE / OUT for sports not yet scored.</div>';
  h+='<div class="scroll"><table><thead><tr><th class="num">Pick</th><th>Team</th><th>Owner</th><th class="num">Pts</th></tr></thead><tbody>';
  for(var r=1;r<=20;r++){
    h+='<tr><td colspan="4" style="background:var(--bg3);color:var(--text2);font-size:11px;font-weight:700;letter-spacing:.5px;padding:5px 6px">ROUND '+r+'</td></tr>';
    for(var pos=1;pos<=12;pos++){
      var sl=(r%2===1)?pos:(13-pos);
      var o=slotOwner[sl]; if(!o) continue;
      var pick=r+'.'+pad(pos);
      var entry=(booksCache[o][r-1]||['',''])[1];
      var sport=(booksCache[o][r-1]||[''])[0];
      var rr=(D.results&&D.results[o])||{};
      var res;
      if(Object.prototype.hasOwnProperty.call(rr,pick)){ var pts=rr[pick]; res='<span style="font-weight:700;color:'+(pts>0?'var(--green)':'var(--text3)')+'">'+pts+'</span>'; }
      else if(D.eliminated[entry]){ res='<span class="pill p-dead">OUT</span>'; }
      else { res='<span class="pill p-live">LIVE</span>'; }
      h+='<tr class="'+(o===name?'me':'')+'"><td class="num dim">'+pick+'</td>'+
         '<td style="color:var(--text)"><span class="dim" style="font-size:11px">'+sport+'</span> '+esc(entry)+'</td>'+
         '<td class="team-link" data-team="'+esc(o)+'">'+esc(o)+'</td>'+
         '<td class="num">'+res+'</td></tr>';
    }
  }
  h+='</tbody></table></div>';
  document.getElementById('panel-board').innerHTML=h;
}
function kpi(v,l,c){return '<div class="kpi"><div class="v" style="color:'+c+'">'+v+'</div><div class="l">'+l+'</div></div>';}
function ord(n){const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);}

// init
const sel=document.getElementById('teamsel');
const names=D.standings.map(t=>t.n).slice().sort();
names.forEach(n=>{const o=document.createElement('option');o.value=n;o.textContent=n;sel.appendChild(o);});
function selectTeam(name){
  if(!D.books[name]) return;
  sel.value=name;
  try{localStorage.setItem('omni_team',name);}catch(e){}
  const u=new URL(location.href);u.searchParams.set('team',name);history.replaceState({},'',u);
  render(name);
}
const params=new URLSearchParams(location.search);
const initial=params.get('team')&&D.books[params.get('team')]?params.get('team'):(localStorage.getItem('omni_team')||'Jimmy Montchal');
sel.value=D.books[initial]?initial:names[0];
sel.addEventListener('change',()=>selectTeam(sel.value));
// delegated click: any team name in the standings tables switches the view
document.addEventListener('click',function(e){
  const cell=e.target.closest('.team-link');
  if(cell&&cell.dataset.team){ selectTeam(cell.dataset.team);
    document.getElementById('sub').scrollIntoView({behavior:'smooth',block:'start'}); }
});
document.querySelectorAll('.tb').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.tb').forEach(x=>x.classList.remove('on'));
  document.getElementById('panel-'+b.dataset.p).classList.add('on'); b.classList.add('on');}));
render(sel.value);
})();
