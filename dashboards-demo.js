const templates = {
  executive: {
    title:'Executive overview', description:'A consolidated view of workspace performance and priorities.',
    metrics:[['Revenue','$248,500','12.4%','up'],['Active projects','32','8.1%','up'],['Team members','84','4.2%','up'],['Completion','86%','2.3%','up']],
    trend:'Revenue trend', breakdown:'Revenue by team', records:'Priority projects', unit:'$',
    categories:['Product','Services','Support','Other'], shares:[46,28,17,9],
    rows:[['Northstar launch','Alex Morgan','Active','$48,000'],['Atlas migration','Sam Patel','Review','$32,500'],['Harbor platform','Jordan Lee','Active','$27,000'],['Aurora research','Taylor Kim','Planning','$18,000']]
  },
  operations: {
    title:'Operations dashboard', description:'Monitor service delivery, workload and operational health.',
    metrics:[['Open tickets','124','6.2%','down'],['Resolved','842','14.8%','up'],['Response time','2.4h','9.1%','down'],['SLA met','94%','1.8%','up']],
    trend:'Resolved tickets', breakdown:'Tickets by queue', records:'Service queue', unit:'',
    categories:['Support','Platform','Billing','Other'], shares:[41,32,18,9],
    rows:[['Access request','Morgan A.','Active','24'],['Service review','Pat Ellis','Review','18'],['Billing checks','Jamie Chen','Active','12'],['Queue audit','Robin K.','Planning','8']]
  },
  finance: {
    title:'Finance dashboard', description:'Track income, expenditure and financial performance.',
    metrics:[['Income','$248,500','12.4%','up'],['Expenses','$164,200','4.1%','up'],['Net balance','$84,300','9.8%','up'],['Collections','91%','3.2%','up']],
    trend:'Income trend', breakdown:'Income sources', records:'Recent transactions', unit:'$',
    categories:['Subscriptions','Services','Licenses','Other'], shares:[52,24,16,8],
    rows:[['Subscription batch','Finance','Active','$48,000'],['Service invoice','Accounts','Review','$32,500'],['License renewal','Finance','Active','$27,000'],['Credit review','Accounts','Planning','$1,800']]
  },
  project: {
    title:'Project portfolio', description:'Review delivery progress, milestones and project ownership.',
    metrics:[['Active projects','32','8.1%','up'],['On track','24','6.0%','up'],['At risk','4','2.0%','up'],['Completed','18','11.2%','up']],
    trend:'Milestones completed', breakdown:'Portfolio by team', records:'Project register', unit:'',
    categories:['Design','Engineering','Research','Operations'], shares:[24,42,19,15],
    rows:[['Northstar launch','Alex Morgan','Active','78%'],['Atlas migration','Sam Patel','Review','62%'],['Harbor platform','Jordan Lee','Active','91%'],['Aurora research','Taylor Kim','Planning','24%']]
  },
  analytics: {
    title:'Product analytics', description:'Understand adoption, engagement and acquisition channels.',
    metrics:[['Active users','18,420','16.3%','up'],['Sessions','42,650','12.1%','up'],['Conversion','4.8%','0.6%','up'],['Retention','68%','2.4%','up']],
    trend:'User engagement', breakdown:'Acquisition channels', records:'Feature usage', unit:'',
    categories:['Organic','Direct','Referral','Paid'], shares:[39,31,19,11],
    rows:[['Workspace search','Product','Active','82%'],['Reports','Product','Review','67%'],['Import flow','Growth','Active','54%'],['New onboarding','Growth','Planning','28%']]
  }
};
const el = id => document.getElementById(id);
const periodValues = {
  week: {
    executive:['$58,400','30','82','83%'], operations:['118','196','2.6h','92%'],
    finance:['$58,400','$38,600','$19,800','89%'], project:['30','22','5','5'],
    analytics:['4,380','10,240','4.5%','65%']
  },
  quarter: {
    executive:['$724,300','38','90','88%'], operations:['132','2,410','2.1h','96%'],
    finance:['$724,300','$482,100','$242,200','93%'], project:['38','28','5','46'],
    analytics:['51,260','128,400','5.1%','71%']
  }
};
const trendValues = {
  executive:[32,46,39,64], operations:[35,42,51,58], finance:[29,44,41,61],
  project:[24,38,32,49], analytics:[38,42,56,70]
};
const metricIcons = {
  executive:['wallet','layers','users','activity'], operations:['activity','check','clock','chart'],
  finance:['wallet','activity','chart','check'], project:['layers','check','activity','chart'],
  analytics:['users','activity','chart','check']
};
const trendMetric = {executive:0, operations:1, finance:0, project:3, analytics:0};
let currentRows = [];
function openRecord(row) {
  el('record-title').textContent=row[0];
  const details=el('record-detail');details.replaceChildren();
  ['Owner','Status','Value'].forEach((label,i)=>{
    const line=document.createElement('div'), dt=document.createElement('dt'), dd=document.createElement('dd');
    dt.textContent=label;dd.textContent=row[i+1];line.append(dt,dd);details.append(line);
  });
  el('record-dialog').showModal();
}
function renderAttention() {
  const list=el('attention-list');list.replaceChildren();
  const pending=currentRows.filter(row=>['Review','Planning'].includes(row[2]));
  if(!pending.length) { const p=document.createElement('p');p.textContent='Nothing needs attention.';list.append(p);return; }
  pending.forEach(row=>{
    const button=document.createElement('button');button.type='button';button.className='dash-attention-item';
    const marker=document.createElement('span');marker.className='dash-attention-marker '+row[2].toLowerCase();
    marker.textContent=row[2]==='Review'?'!':'·';
    const copy=document.createElement('span'), name=document.createElement('strong'), meta=document.createElement('small');
    name.textContent=row[0];meta.textContent=row[2]+' · '+row[1];copy.append(name,meta);
    const arrow=document.createElement('span');arrow.className='dash-attention-arrow';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
    button.append(marker,copy,arrow);button.onclick=()=>openRecord(row);list.append(button);
  });
}
function renderRecords() {
  const query=el('dashboard-search').value.toLowerCase().trim(), body=el('dashboard-records');
  const rows=currentRows.filter(r=>r.join(' ').toLowerCase().includes(query));
  body.replaceChildren();
  rows.forEach(row=>{
    const tr=document.createElement('tr');
    row.forEach((value,i)=>{const td=tr.insertCell(); if(i===2){const badge=document.createElement('span');badge.className='dashboard-status '+value.toLowerCase();badge.textContent=value;td.append(badge);} else td.textContent=value;});
    const button=document.createElement('button');button.textContent='View';button.type='button';
    button.setAttribute('aria-label','View '+row[0]);button.onclick=()=>openRecord(row);
    tr.insertCell().append(button);body.append(tr);
  });
  if(!rows.length){const td=body.insertRow().insertCell();td.colSpan=5;td.textContent='No matching records.';}
  el('record-count').textContent=rows.length+' records';
}
function renderDashboard() {
  const template=el('template').value, config=templates[template], range=el('range').value;
  const labels=range==='week'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:range==='quarter'?['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12']:['01','03','06','09','12','15','18','21','24','27','30'];
  const base=trendValues[template];
  const values=labels.map((_,i)=>{
    const position=i/(labels.length-1)*(base.length-1), left=Math.floor(position), fraction=position-left;
    return Math.round(base[left]+((base[left+1]??base[left])-base[left])*fraction+(i%3===1?3:0));
  });
  el('dashboard-title').textContent=config.title;el('dashboard-description').textContent=config.description;
  const trendIndex=trendMetric[template];
  el('trend-total').textContent=periodValues[range]?.[template]?.[trendIndex] ?? config.metrics[trendIndex][1];
  el('trend-title').textContent=config.trend;el('breakdown-title').textContent=config.breakdown;el('records-title').textContent=config.records;
  const metrics=el('dashboard-metrics');metrics.replaceChildren();
  config.metrics.forEach(([label,value,change,direction],i)=>{
    value=periodValues[range]?.[template]?.[i] ?? value;
    const card=document.createElement('section');card.className='dashboard-kpi';
    card.dataset.color=['violet','teal','blue','amber'][i];
    const top=document.createElement('div');top.className='dash-kpi-top';
    const icon=document.createElement('span');icon.className='dash-kpi-icon';
    icon.innerHTML='<svg class="dash-icon" aria-hidden="true"><use href="#di-'+metricIcons[template][i]+'"/></svg>';
    const spark=document.createElement('span');spark.className='dash-spark';
    const shapes=[[0,2,1,4,3,6,5,8,7,10],[0,1,3,2,5,4,7,6,9,10],[0,3,2,4,3,6,8,7,9,10],[0,2,3,2,5,7,6,8,9,10]];
    const points=shapes[i].map((v,j)=>[2+j*74/9,direction==='down'?3+2.1*v:24-2.1*v].join(',')).join(' ');
    spark.innerHTML='<svg viewBox="0 0 78 28" aria-hidden="true"><polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    top.append(icon,spark);
    const p=document.createElement('p');p.textContent=label;
    const strong=document.createElement('strong');strong.textContent=value;
    const bottom=document.createElement('div'), badge=document.createElement('span');badge.className='dashboard-change '+direction;
    if (['Expenses','At risk'].includes(label) && direction==='up') badge.classList.add('unfavorable');
    badge.textContent=(direction==='up'?'↑ ':'↓ ')+change;
    const small=document.createElement('small');small.textContent='vs previous period';
    bottom.append(badge,small);card.append(top,p,strong,bottom);metrics.append(card);
  });
  const total=Number(el('trend-total').textContent.replace(/[^0-9.]/g,'')) || 0;
  const weight=values.reduce((a,b)=>a+b,0);
  const trend=labels.map((label,i)=>({label,value:Math.round(total*values[i]/weight)}));
  const change=Number.parseFloat(config.metrics[trendIndex][2])/100 || 0;
  const direction=config.metrics[trendIndex][3];
  const previous=trend.map((d,i)=>({...d,value:Math.round(d.value/(1+(direction==='down'?-change:change))*(.96+(i%3)*.025))}));
  const showPrevious=el('compare-period').checked;
  renderDashboardTrend(el('dashboard-chart'),trend,el('visual-type').value,config.trend,showPrevious?previous:[]);
  document.querySelector('.dash-chart-key label').classList.toggle('is-muted',!showPrevious);
  const trendData=el('trend-data');trendData.replaceChildren();
  const list=document.createElement('dl');list.className='dash-trend-list';
  trend.forEach((d,i)=>{const row=document.createElement('div'), dt=document.createElement('dt'), dd=document.createElement('dd');
    dt.textContent=d.label;dd.textContent=new Intl.NumberFormat('en').format(d.value)+(showPrevious?' / '+new Intl.NumberFormat('en').format(previous[i].value):'');
    row.append(dt,dd);list.append(row);});trendData.append(list);
  const breakdown=config.categories.map((label,i)=>({label,value:config.shares[i]}));
  el('dashboard-donut').innerHTML=DSCharts.chartMarkup('donut',breakdown,config.breakdown);
  const donut=el('dashboard-donut').querySelector('svg');
  if(donut) {
    donut.setAttribute('viewBox','170 10 300 290');
    const center=donut.querySelector('text'); if(center) { center.textContent='100%';center.setAttribute('y','157'); }
    const caption=document.createElementNS('http://www.w3.org/2000/svg','text');
    caption.setAttribute('x','320');caption.setAttribute('y','178');caption.setAttribute('text-anchor','middle');
    caption.setAttribute('fill','currentColor');caption.setAttribute('font-size','13');caption.textContent='Total';donut.append(caption);
  }
  const legend=el('dashboard-legend');legend.replaceChildren();
  breakdown.forEach((d,i)=>{
    const li=document.createElement('li'), line=document.createElement('div'), dot=document.createElement('span'), value=document.createElement('strong');
    const color=DSCharts.chartColor('donut',d,i,breakdown);dot.style.background=color;value.textContent=d.value+'%';
    line.append(dot,document.createTextNode(d.label),value);
    const track=document.createElement('div'), fill=document.createElement('i');track.className='dash-share-track';track.setAttribute('aria-hidden','true');
    fill.style.width=d.value+'%';fill.style.background=color;track.append(fill);li.append(line,track);legend.append(li);
  });
  currentRows=config.rows;renderRecords();renderAttention();
  document.querySelector('.dash-breadcrumb strong').textContent=config.title;
  document.querySelectorAll('[data-template]').forEach(button=>{
    if(button.dataset.template===template) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
  });
}
el('template').onchange=()=>{el('dashboard-search').value='';renderDashboard();};
el('range').onchange=renderDashboard;el('visual-type').onchange=renderDashboard;el('dashboard-search').oninput=renderRecords;
el('compare-period').onchange=renderDashboard;
document.querySelectorAll('[data-template]').forEach(button=>button.onclick=()=>{
  el('template').value=button.dataset.template;el('template').dispatchEvent(new Event('change'));
  document.dispatchEvent(new Event('close-dashboard-nav'));
});
el('close-record').onclick=()=>el('record-dialog').close();
el('export-dashboard').onclick=()=>{
  const rows=[['Record','Owner','Status','Value'],...currentRows.filter(r=>r.join(' ').toLowerCase().includes(el('dashboard-search').value.toLowerCase().trim()))];
  const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})), a=document.createElement('a');
  a.href=url;a.download=el('template').value+'-dashboard.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
renderDashboard();
