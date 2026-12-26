const dashboardCharts = new WeakMap();
const dashboardObserver = new ResizeObserver(entries => {
  entries.forEach(entry => {
    const state = dashboardCharts.get(entry.target);
    const width = Math.round(entry.contentRect.width);
    if (state && width > 0 && width !== state.width) drawDashboardTrend(entry.target, state, width);
  });
});
function drawDashboardTrend(container, state, width) {
  state.width = width;
  const ns = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs = {}, text = '') => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([key,value]) => node.setAttribute(key, value));
    if (text !== '') node.textContent = text;
    return node;
  };
  const {data,type,title,previous=[]} = state, w = Math.max(280,width), h = 265;
  const compact = n => new Intl.NumberFormat('en', {notation:'compact', maximumFractionDigits:1}).format(n);
  const max = Math.max(1,...data.map(d=>d.value),...previous.map(d=>d.value));
  const raw = max/4, power = 10**Math.floor(Math.log10(raw));
  const step = ([1,2,5,10].find(n=>n*power >= raw) ?? 10)*power;
  const upper = Math.ceil(max/step)*step;
  const left = Math.max(36,compact(upper).length*8+12), right = w-12, top=12, bottom=h-32;
  const x = i => left+(right-left)*(data.length<=1?.5:i/(data.length-1));
  const y = value => bottom-(bottom-top)*value/upper;
  const svg = make('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':title});
  const defs=make('defs'), gradient=make('linearGradient',{id:'dash-area-gradient',x1:'0',y1:'0',x2:'0',y2:'1'});
  gradient.append(make('stop',{offset:'0%','stop-color':'#7562ec','stop-opacity':'.30'}),
    make('stop',{offset:'100%','stop-color':'#7562ec','stop-opacity':'.025'}));
  defs.append(gradient);svg.append(defs);
  for(let value=0;value<=upper+step/100;value+=step) {
    const yy=y(value);
    svg.append(make('line',{x1:left,x2:right,y1:yy,y2:yy,stroke:'currentColor','stroke-opacity':'.17','stroke-dasharray':'3 5'}),
      make('text',{x:left-8,y:yy+4,fill:'currentColor','font-size':11,'text-anchor':'end'},compact(value)));
  }
  const points=data.map((d,i)=>x(i)+','+y(d.value)).join(' ');
  if(type==='area' && data.length) svg.append(make('polygon',{points:left+','+bottom+' '+points+' '+right+','+bottom,fill:'url(#dash-area-gradient)'}));
  if(previous.length && type!=='bar') svg.append(make('polyline',{
    points:previous.map((d,i)=>x(i)+','+y(d.value)).join(' '),fill:'none',stroke:'#94a3b8',
    'stroke-width':2,'stroke-dasharray':'5 5','stroke-linejoin':'round','stroke-linecap':'round'
  }));
  if(type!=='bar') svg.append(make('polyline',{points,fill:'none',stroke:'#6652df','stroke-width':2.8,'stroke-linejoin':'round','stroke-linecap':'round'}));
  const slot=(right-left)/Math.max(1,data.length), labelEvery=Math.max(1,Math.ceil(data.length/(w<500?5:10)));
  data.forEach((d,i)=>{
    if(type==='bar' && previous[i]) {
      const value=previous[i].value;
      const prior=make('rect',{x:left+slot*(i+.1),y:y(value),width:slot*.36,height:bottom-y(value),rx:3,fill:'#94a3b8',opacity:'.65'});
      prior.append(make('title',{},d.label+' previous: '+new Intl.NumberFormat('en').format(value)));svg.append(prior);
    }
    const mark=type==='bar'
      ? make('rect',{x:left+slot*(i+(previous.length?.5:.16)),y:y(d.value),width:slot*(previous.length?.38:.68),height:bottom-y(d.value),rx:4,fill:'#6652df'})
      : make('circle',{cx:x(i),cy:y(d.value),r:3.2,fill:'#6652df',stroke:'#fff','stroke-width':1.4});
    mark.append(make('title',{},d.label+': '+new Intl.NumberFormat('en').format(d.value)));svg.append(mark);
    if(i%labelEvery===0 || i===data.length-1) {
      if(i===data.length-1 && i%labelEvery!==0 && data.length>2 && (data.length-1)%labelEvery===1) return;
      svg.append(make('text',{x:type==='bar'?left+slot*(i+.5):x(i),y:h-8,fill:'currentColor','font-size':11,'text-anchor':'middle'},d.label));
    }
  });
  container.replaceChildren(svg);
}
function renderDashboardTrend(container,data,type,title,previous=[]) {
  let state=dashboardCharts.get(container);
  if(!state) { state={};dashboardCharts.set(container,state);dashboardObserver.observe(container); }
  Object.assign(state,{data,type,title,previous});
  drawDashboardTrend(container,state,Math.round(container.getBoundingClientRect().width)||500);
}
