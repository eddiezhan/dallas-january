import {analyze} from './model.mjs';
const el = id => document.getElementById(id);
const names = {ARI:'Arizona',ATL:'Atlanta',BAL:'Baltimore',BUF:'Buffalo',CAR:'Carolina',CHI:'Chicago',CIN:'Cincinnati',CLE:'Cleveland',DAL:'Dallas',DEN:'Denver',DET:'Detroit',GB:'Green Bay',HOU:'Houston',IND:'Indianapolis',JAX:'Jacksonville',KC:'Kansas City',LA:'Los Angeles Rams',LAC:'Los Angeles Chargers',LV:'Las Vegas Raiders',MIA:'Miami',MIN:'Minnesota',NE:'New England',NO:'New Orleans',NYG:'New York Giants',NYJ:'New York Jets',PHI:'Philadelphia',PIT:'Pittsburgh',SEA:'Seattle',SF:'San Francisco',TB:'Tampa Bay',TEN:'Tennessee',WAS:'Washington'};
const stages=['Missed playoffs','Wild card','Divisional round','Conference championship','Super Bowl','Super Bowl champion'];
function node(tag,text,cls) { const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n; }
try {
  const response=await fetch('seasons.json');if(!response.ok)throw Error('records unavailable');
  const rows=await response.json();const teams=[...new Set(rows.map(r=>r.team))].sort();
  for(const team of teams)el('team').add(new Option(names[team]||team,team));el('team').value='DAL';
  function render(){
    const team=el('team').value, t=Number(el('cut').value), a=analyze(rows,team,t), name=names[team]||team;
    const gap=Math.abs(a.shortfall).toFixed(1);
    el('headline').textContent=a.matched ? name+' reached the final four '+(a.actual===1?'once':a.actual+' times')+'.' : name+' has no matched seasons at this cutoff.';
    el('finding').textContent=a.matched ? 'At a '+Math.round(t*100)+'% win-rate cutoff, the records of comparable teams imply '+a.expected.toFixed(1)+' conference championship appearances. '+name+' finished '+gap+' '+(a.shortfall>=0?'below':'above')+' that baseline.' : 'Choose a lower win-rate cutoff to include more regular seasons.';
    el('seasons').textContent=a.matched;el('expected').textContent=a.expected.toFixed(1);el('actual').textContent=a.actual;
    const history=el('history');history.replaceChildren();
    for(const r of [...a.seasons].reverse()){
      const line=node('div','','season'), info=node('div',''), score=r.exit?' · '+r.exit[2]+'–'+r.exit[3]+' vs '+r.exit[1]:'';
      info.append(node('span',stages[r.stage]+score,'result'),node('small',r.peers ? r.advanced+' of '+r.peers+' record peers reached the final four' : 'No same-year record peer'));
      line.append(node('b',r.year),node('span',[r.w,r.l,...(r.t?[r.t]:[])].join('–')),info);history.append(line);
    }
    const sorted=teams.map(k=>({team:k,...analyze(rows,k,t)})).filter(x=>x.matched).sort((x,y)=>y.shortfall-x.shortfall||x.team.localeCompare(y.team));
    const max=Math.max(1,...sorted.map(x=>Math.abs(x.shortfall)));
    el('leaders').replaceChildren();el('remaining').replaceChildren();
    sorted.forEach((x,i)=>{const line=node('div','','rank'+(x.team===team?' sel':'')),rail=node('div','','rail'), bar=node('div','','fill');
      bar.style.width=(Math.abs(x.shortfall)*100/max)+'%';if(x.shortfall<0)bar.style.background='#668779';rail.append(bar);
      line.append(node('span',i+1),node('b',x.team),rail,node('span',(x.shortfall>0?'+':'')+x.shortfall.toFixed(1)));(i<8?el('leaders'):el('remaining')).append(line);
    });
    el('error').hidden=true;
  }
  el('team').onchange=render;el('cut').onchange=render;render();
} catch {el('error').textContent='The season data could not load. Reload this page or download the team seasons below.';}
