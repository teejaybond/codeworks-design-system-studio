(function(global) {
const chartColors = ['#5546d9','#087e83','#d97706','#db5273','#5184c5','#8b5cc7','#16a34a'];
const chartTypes = ['bar','horizontal','stacked','line','area','pie','donut','scatter','bubble','radar','heatmap','histogram','boxplot','waterfall','gauge','funnel'];
function chartColor(type, point, index, data = []) {
  if (['line','area','radar','gauge'].includes(type)) return chartColors[0];
  if (type === 'heatmap') return '#087e83';
  if (type === 'waterfall') return point.value >= 0 ? '#087e83' : '#db5273';
  if (type === 'stacked') {
    const groups = [...new Set(data.map(d => String(d.series ?? 'Value')))];
    return chartColors[Math.max(0, groups.indexOf(String(point.series ?? 'Value'))) % chartColors.length];
  }
  return chartColors[index % chartColors.length];
}
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => Number.isFinite(Number(v)) ? Number(v) : 0;
function chartMarkup(type, input, title = 'Chart') {
  const data = (Array.isArray(input) ? input : []).map(d => ({...d, label: String(d.label ?? ''), value: num(d.value)}));
  const color = i => chartColors[i % chartColors.length];
  let out = '';
  const el = (tag, attrs, body = '') => {
    const a = Object.entries(attrs).map(([k,v]) => ' '+k+'="'+escape(v)+'"').join('');
    out += '<'+tag+a+'>'+body+'</'+tag+'>';
  };
  const mark = (tag, attrs, label) => el(tag, attrs, '<title>'+escape(label)+'</title>');
  const line = (x1,y1,x2,y2,stroke='#aab5c5',extra={}) => el('line',{x1,y1,x2,y2,stroke,...extra});
  const text = (x,y,s,anchor='middle',extra={}) => el('text',{x,y,'text-anchor':anchor,fill:'currentColor','font-size':12,...extra},escape(s));
  const rect = (x,y,w,h,fill,label,rx=4) => mark('rect',{x,y,width:Math.max(0,w),height:Math.max(0,h),rx,fill},label);
  const circle = (x,y,r,fill,label) => mark('circle',{cx:x,cy:y,r,fill},label);
  const short = s => s.length > 12 ? s.slice(0,11)+'…' : s;
  const W=640,H=320,L=54,R=620,T=20,B=270, pw=R-L, ph=B-T;
  const positive = data.map(d => Math.max(0,d.value));
  const max = Math.max(1,...positive);
  const n = data.length;
  const x = i => L + pw*(n <= 1 ? .5 : i/(n-1));
  const y = v => B-ph*v/max;
  const grid = (upper=max, lower=0) => {
    for(let i=0;i<=4;i++){ const yy=B-ph*i/4; line(L,yy,R,yy,'#aab5c5',{'stroke-dasharray':'4 5',opacity:.45}); text(L-8,yy+4,Number((lower+(upper-lower)*i/4).toFixed(1)),'end'); }
  };
  const labels = (positions) => data.forEach((d,i) => { if(n <= 12 || i % Math.ceil(n/12) === 0) text(positions(i),B+22,short(d.label)); });
  if (!n) text(W/2,H/2,'No data available.');
  else if (type === 'pie' || type === 'donut' || type === 'gauge') {
    const total = positive.reduce((a,b)=>a+b,0);
    if(type === 'gauge') {
      const value = Math.min(100,positive[0]); const angle = Math.PI*(1-value/100);
      const endX = 320+120*Math.cos(angle), endY=205-120*Math.sin(angle);
      el('path',{d:'M 200 205 A 120 120 0 0 1 440 205',fill:'none',stroke:'#aab5c5','stroke-width':22,'stroke-linecap':'round',opacity:.5});
      if(value > 0) el('path',{d:'M 200 205 A 120 120 0 '+(value>100?1:0)+' 1 '+endX+' '+endY,fill:'none',stroke:color(0),'stroke-width':22,'stroke-linecap':'round'});
      text(320,198,value+'%','middle',{'font-size':38,'font-weight':700}); text(320,234,data[0].label);
    } else if(!total) text(W/2,H/2,'No positive values.');
    else {
      let angle = -Math.PI/2;
      const cx=320,cy=155,r=125;
      const point = a => [cx+r*Math.cos(a),cy+r*Math.sin(a)];
      positive.forEach((v,i) => {
        if(!v) return;
        const next=angle+2*Math.PI*v/total, [ax,ay]=point(angle), [bx,by]=point(next);
        if(v===total) circle(cx,cy,r,color(i),data[i].label+': '+v);
        else mark('path',{d:'M '+cx+' '+cy+' L '+ax+' '+ay+' A '+r+' '+r+' 0 '+(next-angle>Math.PI?1:0)+' 1 '+bx+' '+by+' Z',fill:color(i)},data[i].label+': '+v);
        angle=next;
      });
      if(type==='donut') { el('circle',{cx,cy,r:72,fill:'var(--chart-surface, white)'}); text(cx,cy+5,total,'middle',{'font-size':24,'font-weight':700}); }
    }
  } else if(type === 'horizontal' || type === 'funnel') {
    const slot=ph/n;
    data.forEach((d,i) => {
      const width=(type==='funnel'?pw*.8:pw)*positive[i]/max;
      const xx=type==='funnel'?(W-width)/2:L;
      if(type==='funnel') {
        const next = i+1 < n ? pw*.8*positive[i+1]/max : width*.65;
        const top=T+i*slot+slot*.06, bottom=top+slot*.88;
        mark('polygon',{points:[[(W-width)/2,top],[(W+width)/2,top],[(W+next)/2,bottom],[(W-next)/2,bottom]].map(p=>p.join(',')).join(' '),fill:color(i)},d.label+': '+d.value);
      } else rect(xx,T+i*slot+slot*.14,width,slot*.72,color(i),d.label+': '+d.value);
      if(type==='horizontal') text(L-8,T+i*slot+slot*.55,short(d.label),'end');
      else text(W/2,T+i*slot+slot*.55,d.label,'middle',{fill:'#fff','font-weight':700});
    });
  } else if(type === 'heatmap') {
    const xs=[...new Set(data.map((d,i)=>num(d.x ?? i)))].sort((a,b)=>a-b);
    const ys=[...new Set(data.map(d=>num(d.y ?? 0)))].sort((a,b)=>a-b);
    const cw=pw/xs.length, ch=ph/ys.length;
    xs.forEach((v,i)=>text(L+cw*(i+.5),B+22,v));
    ys.forEach((v,i)=>text(L-8,B-ch*(i+.5)+4,v,'end'));
    data.forEach((d,i)=>{
      const a=xs.indexOf(num(d.x ?? i)), b=ys.indexOf(num(d.y ?? 0));
      mark('rect',{x:L+a*cw+1,y:B-(b+1)*ch+1,width:Math.max(0,cw-2),height:Math.max(0,ch-2),rx:3,fill:'#087e83',opacity:.15+.85*positive[i]/max},d.label+': '+d.value);
    });
  } else if(type === 'scatter' || type === 'bubble') {
    const xs=data.map((d,i)=>num(d.x ?? i)), ys=data.map(d=>num(d.y ?? d.value));
    const xmin=Math.min(0,...xs), xmax=Math.max(xmin+1,...xs), ymin=Math.min(0,...ys), ymax=Math.max(ymin+1,...ys);
    const xx=v=>L+pw*(v-xmin)/(xmax-xmin), yy=v=>B-ph*(v-ymin)/(ymax-ymin);
    grid(ymax,ymin);
    for(let i=0;i<=4;i++) text(L+pw*i/4,B+22,Number((xmin+(xmax-xmin)*i/4).toFixed(1)));
    data.forEach((d,i)=>{
      const a=xx(xs[i]), b=yy(ys[i]);
      circle(a,b,type==='bubble'?Math.max(5,Math.min(22,Math.sqrt(positive[i])*2)):5,color(i),d.label+': '+xs[i]+', '+ys[i]);
    });
  } else if(type === 'radar') {
    const cx=320,cy=155,r=105;
    const pt=(i,v)=>[cx+r*v*Math.cos(2*Math.PI*i/n-Math.PI/2),cy+r*v*Math.sin(2*Math.PI*i/n-Math.PI/2)];
    if(n<3) text(W/2,H/2,'Radar requires at least 3 points.');
    else {
      for(let j=1;j<=4;j++) el('polygon',{points:data.map((_,i)=>pt(i,j/4).join(',')).join(' '),fill:'none',stroke:'#aab5c5',opacity:.6});
      data.forEach((d,i)=>{const [a,b]=pt(i,1), [c,e]=pt(i,1.2); line(cx,cy,a,b); text(c,e,short(d.label));});
      el('polygon',{points:positive.map((v,i)=>pt(i,v/max).join(',')).join(' '),fill:color(0),'fill-opacity':.22,stroke:color(0),'stroke-width':3});
    }
  } else if(type === 'boxplot') {
    const high=Math.max(1,...data.map(d=>num(d.high ?? d.value)));
    for(let i=0;i<=4;i++){const yy=B-ph*i/4; line(L,yy,R,yy,'#aab5c5',{'stroke-dasharray':'4 5',opacity:.45});text(L-8,yy+4,Number((high*i/4).toFixed(1)),'end');}
    const yy=v=>B-ph*num(v)/high, slot=pw/n;
    data.forEach((d,i)=>{const cx=L+slot*(i+.5), low=num(d.low), q1=num(d.q1), med=num(d.median), q3=num(d.q3), hi=num(d.high ?? d.value), w=slot*.48;
      line(cx,yy(low),cx,yy(hi),color(i)); line(cx-w/3,yy(low),cx+w/3,yy(low),color(i)); line(cx-w/3,yy(hi),cx+w/3,yy(hi),color(i));
      rect(cx-w/2,yy(q3),w,yy(q1)-yy(q3),color(i),d.label+' median '+med,2); line(cx-w/2,yy(med),cx+w/2,yy(med),'#fff',{'stroke-width':2});
    }); labels(i=>L+slot*(i+.5));
  } else if(type === 'waterfall') {
    let running=0; const spans=data.map(d=>{const start=running; running+=d.value; return [start,running];});
    const lo=Math.min(0,...spans.flat()), hi=Math.max(1,...spans.flat()), yy=v=>B-ph*(v-lo)/(hi-lo);
    grid(hi,lo); const slot=pw/n;
    spans.forEach(([a,b],i)=>{rect(L+slot*i+slot*.18,yy(Math.max(a,b)),slot*.64,Math.abs(yy(a)-yy(b)),b>=a?'#087e83':'#db5273',data[i].label+': '+data[i].value);
      if(i<n-1) line(L+slot*i+slot*.82,yy(b),L+slot*(i+1)+slot*.18,yy(b),'#aab5c5');});
    labels(i=>L+slot*(i+.5));
  } else {
    grid(); const slot=pw/n;
    if(type==='line' || type==='area') {
      const points=positive.map((v,i)=>x(i)+','+y(v)).join(' ');
      if(type==='area') el('polygon',{points:L+','+B+' '+points+' '+(n===1?x(0):R)+','+B,fill:color(0),'fill-opacity':.18});
      el('polyline',{points,fill:'none',stroke:color(0),'stroke-width':3,'stroke-linejoin':'round'});
      positive.forEach((v,i)=>circle(x(i),y(v),4,color(0),data[i].label+': '+v)); labels(x);
    } else if(type==='stacked') {
      const categories=[...new Set(data.map(d=>d.label))], groups=[...new Set(data.map(d=>String(d.series ?? 'Value')))];
      const sums=categories.map(c=>data.filter(d=>d.label===c).reduce((a,d)=>a+Math.max(0,d.value),0));
      const top=Math.max(1,...sums); out=''; grid(top);
      const slot=pw/categories.length;
      categories.forEach((c,i)=>{let sum=0;groups.forEach((g,j)=>{const v=data.filter(d=>d.label===c && String(d.series ?? 'Value')===g).reduce((a,d)=>a+Math.max(0,d.value),0);
        const height=ph*v/top; rect(L+slot*i+slot*.18,B-ph*(sum+v)/top,slot*.64,height,color(j),c+' '+g+': '+v,1);sum+=v;});
        text(L+slot*(i+.5),B+22,short(c));});
    } else {
      positive.forEach((v,i)=>rect(L+slot*i+(type==='histogram'?0:slot*.12),y(v),slot*(type==='histogram'?1:.76),B-y(v),color(i),data[i].label+': '+v,type==='histogram'?0:4));
      labels(i=>L+slot*(i+.5));
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" role="img" aria-label="'+escape(title)+'">'+out+'</svg>';
}

global.DSCharts = { chartMarkup, chartColors, chartTypes, chartColor };
})(globalThis);
