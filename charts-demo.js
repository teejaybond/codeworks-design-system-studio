const examples = [
  ['bar','Vertical bars','Comparison','Compare values across categories.'],
  ['horizontal','Horizontal bars','Comparison','Compare categories with longer labels.'],
  ['stacked','Stacked bars','Comparison','Compare totals and their component series.'],
  ['line','Line chart','Trend','Track change across an ordered sequence.'],
  ['area','Area chart','Trend','Emphasize the magnitude of change over time.'],
  ['pie','Pie chart','Composition','Show a small number of parts of a whole.'],
  ['donut','Donut chart','Composition','Show proportions with a center total.'],
  ['histogram','Histogram','Distribution','Show frequencies for consecutive, equal-width bins.'],
  ['boxplot','Box plot','Distribution','Compare medians, quartiles and ranges.'],
  ['scatter','Scatter plot','Relationship','Explore the relationship between two numeric variables.'],
  ['bubble','Bubble chart','Relationship','Compare two coordinates and a third value through size.'],
  ['heatmap','Heatmap','Relationship','Compare intensity across a grid of coordinates.'],
  ['radar','Radar chart','Performance','Compare a profile across several dimensions.'],
  ['gauge','Gauge','Performance','Show a single percentage against a target scale.'],
  ['funnel','Funnel','Performance','Show counts through successive stages.'],
  ['waterfall','Waterfall','Trend','Show how positive and negative changes accumulate.']
];
const categories = ['Design','Engineering','Research','Operations','Support'];
const standard = [42,68,35,54,26];
function dataset(type, alternate = false) {
  const factor = alternate ? .72 : 1;
  if(type === 'stacked') return categories.slice(0,4).flatMap((label,i)=>[
    {label,series:'Completed',value:Math.round(standard[i]*.65*factor)},
    {label,series:'Pending',value:Math.round(standard[i]*.35*factor)}
  ]);
  if(type === 'scatter' || type === 'bubble') return [[12,24,14],[20,32,25],[26,20,12],[34,45,36],[42,38,20],[50,57,29]].map(([x,y,value],i)=>({label:'Project '+(i+1),x,y:Math.round(y*factor),value}));
  if(type === 'heatmap') return Array.from({length:20},(_,i)=>({label:'Day '+(i%5+1)+' / Week '+(Math.floor(i/5)+1),x:i%5+1,y:Math.floor(i/5)+1,value:Math.round((15+(i*17)%75)*factor)}));
  if(type === 'boxplot') return categories.slice(0,4).map((label,i)=>({label,low:8+i*3,q1:18+i*4,median:28+i*5,q3:40+i*4,high:53+i*7,value:28+i*5}));
  if(type === 'histogram') return ['0–9','10–19','20–29','30–39','40–49','50–59'].map((label,i)=>({label,value:Math.round([8,19,32,25,13,5][i]*factor)}));
  if(type === 'gauge') return [{label:'Target completion',value:alternate?62:84}];
  if(type === 'funnel') return ['Visited','Registered','Started','Completed'].map((label,i)=>({label,value:Math.round([100,74,48,31][i]*factor)}));
  if(type === 'waterfall') return ['Opening','New','Churn','Expansion','Adjustments'].map((label,i)=>({label,value:Math.round([50,24,-12,18,-6][i]*factor)}));
  if(type === 'line' || type === 'area') return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((label,i)=>({label,value:Math.round([22,36,28,49,42,31,39][i]*factor)}));
  return categories.map((label,i)=>({label,value:Math.round(standard[i]*factor)}));
}
let selected = 'bar';
const byId = id => document.getElementById(id);
function renderDetail() {
  const [type,name,category,description] = examples.find(e=>e[0]===selected);
  const mode=byId('period').value, data=mode==='empty'?[]:dataset(type,mode==='alternate');
  byId('chart-category').textContent=category; byId('chart-title').textContent=name;
  byId('chart-description').textContent=description;
  byId('chart-visual').innerHTML=DSCharts.chartMarkup(type,data,name);
  const keys=['label','value',...['series','x','y','low','q1','median','q3','high'].filter(k=>data.some(d=>d[k]!==undefined))];
  const table=byId('chart-table'); table.replaceChildren();
  const head=table.createTHead().insertRow();
  keys.forEach(k=>{const th=document.createElement('th'); th.scope='col'; th.textContent=k; head.append(th);});
  const body=table.createTBody(); data.forEach(d=>{const tr=body.insertRow();keys.forEach(k=>tr.insertCell().textContent=d[k]??'—');});
}
function renderGallery() {
  const gallery=byId('chart-gallery'), category=byId('category-filter').value;
  gallery.replaceChildren();
  examples.filter(e=>category==='All'||e[2]===category).forEach(([type,name,category,description])=>{
    const card=document.createElement('article'); card.className='panel chart-card';
    const preview=document.createElement('div'); preview.className='chart-card-preview'; preview.setAttribute('aria-hidden','true');
    preview.innerHTML=DSCharts.chartMarkup(type,dataset(type),name);
    const tag=document.createElement('small'); tag.textContent=category;
    const title=document.createElement('h3'); title.textContent=name;
    const desc=document.createElement('p'); desc.textContent=description;
    const button=document.createElement('button'); button.textContent='Explore chart'; button.type='button';
    button.onclick=()=>{selected=type;renderDetail();document.querySelector('.chart-detail').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});byId('chart-title').tabIndex=-1;byId('chart-title').focus({preventScroll:true});};
    card.append(preview,tag,title,desc,button);gallery.append(card);
  });
}
byId('period').onchange=renderDetail;
byId('category-filter').onchange=renderGallery;
renderDetail(); renderGallery();
