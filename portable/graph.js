(function(root){
 'use strict';
 const LIMIT=1e100,MARGIN=1.3,MIN_HALF=2.5,BOX_HEIGHT=0.6,APPEAR=0.6,MORPH=0.35,VANISH=0.25,VIEW=0.45,POP=0.45,PULSE=1.2,PULSE_DELAY=0.15,PULSE_GAP=0.4,PULSES=3,MARCH=2.4,MARCH_SPEED=18,LIGHT_UP=0.5,LABEL_LIMIT=7,TEXT_HEIGHT=14,CHAR_WIDTH=7;
 const TILT_LOW=8,TILT_HIGH=82,TURN_SPEED=0.5,RETURN=0.5,SWAY=26,SWAY_TIME=2.2,LETTER_GAP=10,PLANE_FILL=0.7,LINE=2.5,REST_POSE=Object.freeze({turn:45,tilt:25});
 const INTRO_TWO='Cada equação é uma reta no plano. Preencha uma equação e ela aparece aqui, na cor do seu número.';
 const INTRO_THREE='Cada equação é um plano no espaço. Preencha uma equação e ele aparece aqui, na cor do seu número.';
 const WAITING='Pressione Enter em um dos campos para resolver e marcar a solução no gráfico.';
 const HUGE='Os valores são grandes demais para desenhar o gráfico; a resposta exata continua no resultado.';
 const COINCIDENT_LINES='As retas coincidem: cada ponto delas é uma solução.';
 const SHARED_LINE='Os planos se cruzam numa mesma reta: cada ponto dela é uma solução.';
 const COINCIDENT_PLANES='Os planos coincidem: cada ponto deles é uma solução.';
 const EVERYTHING_TWO='Todas as equações valem para qualquer ponto (0 = 0): o plano inteiro é solução.';
 const EVERYTHING_THREE='Todas as equações valem para qualquer ponto (0 = 0): o espaço inteiro é solução.';
 const PARALLEL_LINES='As retas são paralelas e nunca se cruzam: o sistema não tem solução.';
 const PARALLEL_PLANES='Os planos são paralelos e nunca se encontram: o sistema não tem solução.';
 const NO_COMMON_POINT='Não existe um ponto comum aos três planos: o sistema não tem solução.';
 const TURN_HINT='Arraste o gráfico para girar.';
 const GRAPH_NAME='Gráfico do sistema';
 const NEVER=-Infinity;
 const PALETTE=Object.freeze({fill:'rgb(17,16,16)',stroke:'rgb(53,49,55)',t:'rgb(50,46,55)',g:'rgb(36,33,39)',a:'rgb(99,92,107)',l:'rgb(170,165,177)',p:'rgb(26,24,29)',e:'rgb(64,59,69)',r0:'rgb(206,169,243)',r1:'rgb(125,211,192)',r2:'rgb(247,178,140)',m:'rgb(243,240,247)',u:'rgb(170,165,177)',s:'rgb(243,240,247)',h:'rgb(206,169,243)',o:'rgb(243,240,247)',b:'rgb(17,16,16)'});
 const CONTRAST_PALETTE=Object.freeze({fill:'Canvas',stroke:'CanvasText',t:'GrayText',g:'GrayText',a:'CanvasText',l:'CanvasText',p:'Canvas',e:'CanvasText',r0:'Highlight',r1:'LinkText',r2:'CanvasText',m:'CanvasText',u:'CanvasText',s:'CanvasText',h:'Highlight',o:'CanvasText',b:'Canvas'});
 const inkColor=(ink,contrast)=>(contrast?CONTRAST_PALETTE:PALETTE)[ink];
 const rowInk=row=>row===0?'r0':row===1?'r1':'r2';

 const min=(first,second)=>first!==first?second:second!==second?first:first<second?first:second;
 const max=(first,second)=>first!==first?second:second!==second?first:first>second?first:second;
 function clamp(value,low,high){
  let result=value;
  if(result<low)result=low;
  if(result>high)result=high;
  return result;
 }
 const clamp01=value=>value!==value?1:clamp(value,0,1);
 const integer=value=>Math.ceil(value)||0;
 function totalCmp(first,second){
  if(first<second)return -1;
  if(first>second)return 1;
  if(first===second){
   if(first!==0)return 0;
   const negativeFirst=Object.is(first,-0),negativeSecond=Object.is(second,-0);
   return negativeFirst===negativeSecond?0:negativeFirst?-1:1;
  }
  const nanFirst=first!==first,nanSecond=second!==second;
  return nanFirst===nanSecond?0:nanFirst?1:-1;
 }

 const add=(first,second)=>[first[0]+second[0],first[1]+second[1],first[2]+second[2]];
 const sub=(first,second)=>[first[0]-second[0],first[1]-second[1],first[2]-second[2]];
 const scale=(vector,amount)=>[vector[0]*amount,vector[1]*amount,vector[2]*amount];
 const dot=(first,second)=>first[0]*second[0]+first[1]*second[1]+first[2]*second[2];
 const cross=(first,second)=>[first[1]*second[2]-first[2]*second[1],first[2]*second[0]-first[0]*second[2],first[0]*second[1]-first[1]*second[0]];
 const lerp3=(first,second,amount)=>[first[0]+(second[0]-first[0])*amount,first[1]+(second[1]-first[1])*amount,first[2]+(second[2]-first[2])*amount];

 function plane(coefficients,constant){
  const [a,b,c]=coefficients,length=Math.sqrt(a*a+b*b+c*c);
  const drawable=length>0&&Number.isFinite(length)&&Number.isFinite(constant);
  if(!drawable)return null;
  const offset=constant/length;
  if(Math.abs(offset)>LIMIT)return null;
  return {normal:[a/length,b/length,c/length],offset};
 }
 const foot=entry=>scale(entry.normal,entry.offset);

 const sameTriple=(first,second)=>first===second||(!!first&&!!second&&first[0]===second[0]&&first[1]===second[1]&&first[2]===second[2]);
 const samePlane=(first,second)=>first===second||(!!first&&!!second&&first.offset===second.offset&&sameTriple(first.normal,second.normal));
 const sameRow=(first,second)=>first.kind===second.kind&&(first.kind==='drawn'?samePlane(first.plane,second.plane):first.kind==='impossible'?first.constant===second.constant:true);
 const sameRows=(first,second)=>first.length===second.length&&first.every((row,index)=>sameRow(row,second[index]));
 const sameStrings=(first,second)=>first.length===second.length&&first.every((text,index)=>text===second[index]);
 const sameVerdict=(first,second)=>first.kind===second.kind&&(first.kind==='point'?sameTriple(first.at,second.at)&&sameStrings(first.coordinates,second.coordinates):first.kind==='nothing'?first.rank===second.rank:true);
 const sameSketch=(first,second)=>first.dimension===second.dimension&&sameRows(first.rows,second.rows)&&sameVerdict(first.verdict,second.verdict);
 const sameBounds=(first,second)=>sameTriple(first.center,second.center)&&sameTriple(first.half,second.half);
 const copyRow=row=>row.kind==='drawn'?{kind:'drawn',plane:{normal:row.plane.normal.slice(),offset:row.plane.offset}}:{...row};
 const copyVerdict=verdict=>verdict.kind==='point'?{kind:'point',at:verdict.at?verdict.at.slice():null,coordinates:verdict.coordinates.slice()}:{...verdict};
 const copySketch=sketch=>({dimension:sketch.dimension,rows:sketch.rows.map(copyRow),verdict:copyVerdict(sketch.verdict)});

 function blank(dimension){
  const size=clamp(dimension,2,3);
  return {dimension:size,rows:Array.from({length:size},()=>({kind:'blank'})),verdict:{kind:'pending'}};
 }
 const sketchPlane=(sketch,row)=>{const entry=sketch.rows[row];return entry&&entry.kind==='drawn'?entry.plane:null;};
 const sketchHuge=sketch=>sketch.rows.some(row=>row.kind==='huge');
 const sketchTurns=sketch=>sketch.dimension===3&&!sketchHuge(sketch)&&sketch.rows.some(row=>row.kind==='drawn');
 const sketchPoint=sketch=>sketch.verdict.kind==='point'?sketch.verdict.at:null;
 const sketchCoordinates=sketch=>sketch.verdict.kind==='point'?sketch.verdict.coordinates:[];

 function numbered(rows){
  if(!rows.length)return '';
  if(rows.length===1)return `a equação ${rows[0]}`;
  return `as equações ${rows.slice(0,-1).join(', ')} e ${rows[rows.length-1]}`;
 }
 function caption(sketch){
  const text=verdictCaption(sketch);
  return sketchTurns(sketch)?`${text} ${TURN_HINT}`:text;
 }
 function verdictCaption(sketch){
  const three=sketch.dimension===3,rows=sketch.rows;
  const picked=wanted=>rows.map((row,index)=>wanted(row)?index+1:0).filter(Boolean);
  if(sketchHuge(sketch))return HUGE;
  const verdict=sketch.verdict;
  switch(verdict.kind){
   case 'pending':{
    const missing=picked(row=>row.kind==='blank'||row.kind==='partial');
    if(!missing.length||missing.length===rows.length)return three?INTRO_THREE:INTRO_TWO;
    return `Preencha ${numbered(missing)} para ver onde ${three?'os planos':'as retas'} se cruzam.`;
   }
   case 'waiting':return WAITING;
   case 'point':{
    const label=`(${verdict.coordinates.join(', ')})`;
    if(!verdict.at)return `A solução é ${label}, longe demais para caber no gráfico.`;
    if(three)return `Os três planos se cruzam em ${label}: esse ponto é a solução do sistema.`;
    return `As retas se cruzam em ${label}: esse ponto é a solução do sistema.`;
   }
   case 'line':{
    if(three)return SHARED_LINE;
    const trivial=picked(row=>row.kind==='trivial'),drawn=picked(row=>row.kind==='drawn');
    if(trivial.length===1&&drawn.length===1)return `A equação ${trivial[0]} vale para qualquer ponto (0 = 0), então toda a reta da equação ${drawn[0]} é solução.`;
    return COINCIDENT_LINES;
   }
   case 'plane':{
    const drawn=picked(row=>row.kind==='drawn');
    if(drawn.length===1)return `As outras equações valem para qualquer ponto (0 = 0), então todo o plano da equação ${drawn[0]} é solução.`;
    return COINCIDENT_PLANES;
   }
   case 'everything':return three?EVERYTHING_THREE:EVERYTHING_TWO;
   default:{
    const index=rows.findIndex(row=>row.kind==='impossible');
    if(index>=0)return `A equação ${index+1} diz que 0 = ${rows[index].constant}, o que nunca acontece: o sistema não tem solução.`;
    if(!three)return PARALLEL_LINES;
    if(verdict.rank<=1)return PARALLEL_PLANES;
    return NO_COMMON_POINT;
   }
  }
 }

 const pt=(x,y)=>({x,y});
 const lerpPt=(from,to,amount)=>pt(from.x+(to.x-from.x)*amount,from.y+(to.y-from.y)*amount);
 function distance(from,to){
  const dx=to.x-from.x,dy=to.y-from.y;
  return Math.sqrt(dx*dx+dy*dy);
 }
 const item=(shape,ink,alpha)=>({shape,ink,alpha});
 const dots=(spacing,radius)=>({kind:'dots',spacing,radius});
 const segment=(from,to,width)=>({kind:'segment',from,to,width});
 const polygon=points=>({kind:'polygon',points});
 const outline=(points,width)=>({kind:'outline',points,width});
 const disc=(center,radius)=>({kind:'disc',center,radius});
 const ring=(center,radius,width)=>({kind:'ring',center,radius,width});
 const label=(at,text,horizontal,vertical)=>({kind:'text',at,text,horizontal,vertical});

 const quantize=value=>Math.floor(value*100+0.5);
 const describePoints=points=>points.map(point=>`${quantize(point.x)},${quantize(point.y)}`).join(' ');
 function describeShape(shape){
  switch(shape.kind){
   case 'dots':return `D${quantize(shape.spacing)},${quantize(shape.radius)}`;
   case 'segment':return `S${quantize(shape.from.x)},${quantize(shape.from.y)},${quantize(shape.to.x)},${quantize(shape.to.y)},${quantize(shape.width)}`;
   case 'polygon':return `P${describePoints(shape.points)}`;
   case 'outline':return `O${describePoints(shape.points)}/${quantize(shape.width)}`;
   case 'disc':return `C${quantize(shape.center.x)},${quantize(shape.center.y)},${quantize(shape.radius)}`;
   case 'ring':return `R${quantize(shape.center.x)},${quantize(shape.center.y)},${quantize(shape.radius)},${quantize(shape.width)}`;
   default:return `T${quantize(shape.at.x)},${quantize(shape.at.y)},${shape.horizontal}${shape.vertical},${shape.text}`;
  }
 }
 const describe=items=>items.map(entry=>`${entry.ink}${Math.floor(entry.alpha*1000+0.5)}:${describeShape(entry.shape)}`).join(';');

 const easeOut=value=>{const rest=1-clamp01(value);return 1-rest*rest*rest;};
 function easeInOut(value){
  const amount=clamp01(value);
  if(amount<0.5)return 4*amount*amount*amount;
  const rest=-2*amount+2;
  return 1-rest*rest*rest/2;
 }
 function easeOutBack(value){
  const amount=clamp01(value),c1=1.70158,c3=c1+1,rest=amount-1;
  return 1+c3*rest*rest*rest+c1*rest*rest;
 }

 const swell=value=>{const amount=clamp01(value),rest=1-amount;return 16*amount*amount*rest*rest;};
 const remainder=(value,size)=>{const rest=value%size;return rest<0?rest+size:rest;};
 function wave(degrees){
  const quarter=Math.floor(degrees/90+0.5),angle=(degrees-quarter*90)*(Math.PI/180),square=angle*angle;
  const series=(first,start)=>{
   let term=first,sum=first;
   for(let step=0;step<8;step++){
    const next=start+2*step;
    term*=-square/(next*(next+1));
    sum+=term;
   }
   return sum;
  };
  const sine=series(angle,2),cosine=series(1,1),turns=remainder(quarter,4);
  return turns===0?[sine,cosine]:turns===1?[cosine,-sine]:turns===2?[-sine,-cosine]:[-cosine,sine];
 }

 function lerpPlane(from,to,amount){
  const flip=dot(from.normal,to.normal)<0,normal=flip?scale(to.normal,-1):to.normal,offset=flip?-to.offset:to.offset;
  const blended=lerp3(from.normal,normal,amount),length=Math.sqrt(dot(blended,blended));
  if(length<1e-9)return to;
  const mixed=from.offset+(offset-from.offset)*amount;
  return {normal:scale(blended,1/length),offset:mixed/length};
 }

 function nice(raw){
  if(raw!==raw||raw<=0||raw===Infinity)return 1;
  let power=1;
  while(power>raw)power/=10;
  while(power*10<=raw)power*=10;
  for(const multiple of [1,2,5])if(power*multiple>=raw)return power*multiple;
  return power*10;
 }

 const lerpBounds=(from,to,amount)=>({center:lerp3(from.center,to.center,amount),half:lerp3(from.half,to.half,amount)});
 const lowCorner=view=>sub(view.center,view.half);
 const highCorner=view=>add(view.center,view.half);

 function lineOf(first,second){
  const direction=cross(first.normal,second.normal),length=dot(direction,direction);
  if(length<1e-10)return null;
  const point=scale(add(scale(cross(second.normal,direction),first.offset),scale(cross(direction,first.normal),second.offset)),1/length);
  return [point,direction];
 }
 function solutionLine(dimension,planes){
  if(dimension===2){
   const entry=planes.find(Boolean);
   if(!entry)return null;
   return [foot(entry),[-entry.normal[1],entry.normal[0],0]];
  }
  for(let first=0;first<planes.length;first++)for(let second=first+1;second<planes.length;second++){
   const one=planes[first],two=planes[second];
   if(one&&two){
    const line=lineOf(one,two);
    if(line)return line;
   }
  }
  return null;
 }

 function bounds(sketch){
  const three=sketch.dimension===3,anchors=[[0,0,0]],planes=sketch.rows.map((_,row)=>sketchPlane(sketch,row));
  for(const entry of planes)if(entry)anchors.push(foot(entry));
  const point=sketchPoint(sketch);
  if(point)anchors.push(point);
  if(three&&sketch.verdict.kind==='line'){
   const line=solutionLine(3,planes);
   if(line)anchors.push(line[0]);
  }
  const low=anchors[0].slice(),high=anchors[0].slice();
  for(const anchor of anchors)for(let axis=0;axis<3;axis++){
   low[axis]=min(low[axis],anchor[axis]);
   high[axis]=max(high[axis],anchor[axis]);
  }
  const center=scale(add(low,high),0.5),extent=scale(sub(high,low),0.5);
  let half;
  if(three){
   const size=max(max(max(MIN_HALF,extent[0]*MARGIN),extent[2]*MARGIN),extent[1]*MARGIN/BOX_HEIGHT);
   half=[size,size*BOX_HEIGHT,size];
  }else half=[max(MIN_HALF,extent[0]*MARGIN),max(MIN_HALF,extent[1]*MARGIN),0];
  return {center:three?center:[center[0],center[1],0],half};
 }

 function clip(point,direction,low,high,axes){
  let start=-Infinity,end=Infinity;
  for(let axis=0;axis<axes;axis++){
   if(Math.abs(direction[axis])<1e-12){
    if(point[axis]<low[axis]||point[axis]>high[axis])return null;
    continue;
   }
   const first=(low[axis]-point[axis])/direction[axis],second=(high[axis]-point[axis])/direction[axis];
   start=max(start,min(first,second));
   end=min(end,max(first,second));
  }
  if(start!==start||end!==end||start>=end||!Number.isFinite(start)||!Number.isFinite(end))return null;
  return [add(point,scale(direction,start)),add(point,scale(direction,end))];
 }

 function pseudoAngle(x,y){
  if(y>=0)return x>=0?y/(x+y):1-x/(y-x);
  return x<0?2-y/(-x-y):3+x/(x-y);
 }

 function section(entry,low,high){
  const corner=index=>[index&1?high[0]:low[0],index&2?high[1]:low[1],index&4?high[2]:low[2]];
  const size=sub(high,low),tolerance=1e-9*dot(size,size),points=[];
  const push=candidate=>{
   const fresh=points.every(existing=>{const gap=sub(existing,candidate);return dot(gap,gap)>tolerance;});
   if(fresh)points.push(candidate);
  };
  for(const bit of [1,2,4])for(let index=0;index<8;index++){
   if(index&bit)continue;
   const start=corner(index),end=corner(index|bit),first=dot(entry.normal,start)-entry.offset,second=dot(entry.normal,end)-entry.offset;
   if(first===0)push(start);
   if(second===0)push(end);
   if((first<0&&second>0)||(first>0&&second<0))push(add(start,scale(sub(end,start),first/(first-second))));
  }
  if(points.length<3)return [];
  const count=points.length,center=scale(points.reduce((sum,point)=>add(sum,point),[0,0,0]),1/count),normal=entry.normal;
  const axis=Math.abs(normal[0])<=Math.abs(normal[1])&&Math.abs(normal[0])<=Math.abs(normal[2])?[1,0,0]:Math.abs(normal[1])<=Math.abs(normal[2])?[0,1,0]:[0,0,1];
  const projected=sub(axis,scale(normal,dot(axis,normal))),along=scale(projected,1/Math.sqrt(dot(projected,projected))),across=cross(normal,along);
  const keyed=points.map(point=>{const offset=sub(point,center);return [pseudoAngle(dot(offset,along),dot(offset,across)),point];});
  keyed.sort((first,second)=>totalCmp(first[0],second[0]));
  return keyed.map(entry=>entry[1]);
 }

 const lerpPose=(from,to,amount)=>({turn:from.turn+(to.turn-from.turn)*amount,tilt:from.tilt+(to.tilt-from.tilt)*amount});

 function makePiece(row,shown,low,high){
  const whole=section(shown.plane,low,high);
  if(!whole.length)return null;
  const middle=scale(whole.reduce((sum,point)=>add(sum,point),[0,0,0]),1/whole.length);
  return {row,shown,points:whole.map(point=>lerp3(middle,point,shown.progress)),seams:whole.map(()=>null)};
 }
 function splitPiece(piece,root,eye,slack){
  const plane=root.shown.plane,facing=dot(plane.normal,eye)<0?-1:1;
  const sides=piece.points.map(point=>{const side=facing*(dot(plane.normal,point)-plane.offset);return Math.abs(side)<=slack?0:side;});
  if(sides.every(side=>side>=0))return [null,piece];
  if(sides.every(side=>side<=0))return [piece,null];
  const half=(sign,seam)=>{
   const points=[],seams=[];
   piece.points.forEach((point,index)=>{
    const next=(index+1)%piece.points.length,here=sign*sides[index],there=sign*sides[next];
    if(here>=0){
     points.push(point);
     seams.push(here===0&&there<0?seam:piece.seams[index]);
    }
    if((here>0&&there<0)||(here<0&&there>0)){
     points.push(lerp3(point,piece.points[next],here/(here-there)));
     seams.push(here>0?seam:piece.seams[index]);
    }
   });
   return {...piece,points,seams};
  };
  const meet=min(piece.shown.alpha,root.shown.alpha)*min(piece.shown.progress,root.shown.progress);
  return [half(-1,0),half(1,meet)];
 }
 function stack(pieces,eye,slack,sorted){
  if(!pieces.length)return;
  const [root,...others]=pieces,behind=[],ahead=[];
  for(const piece of others){
   const [back,front]=splitPiece(piece,root,eye,slack);
   if(back)behind.push(back);
   if(front)ahead.push(front);
  }
  stack(behind,eye,slack,sorted);
  sorted.push(root);
  stack(ahead,eye,slack,sorted);
 }

 class Track{
  constructor(target=null){
   this.target=target;
   this.appear=NEVER;
   this.from=null;
   this.morph=NEVER;
   this.ghost=null;
   this.vanish=NEVER;
  }
  shown(now){
   if(this.target){
    const shownPlane=this.from&&now<this.morph+MORPH?lerpPlane(this.from,this.target,easeInOut((now-this.morph)/MORPH)):this.target;
    return {plane:shownPlane,progress:easeOut((now-this.appear)/APPEAR),alpha:1};
   }
   if(!this.ghost)return null;
   const fade=(now-this.vanish)/VANISH;
   return fade<1?{plane:this.ghost.plane,progress:this.ghost.progress,alpha:1-clamp01(fade)}:null;
  }
  busy(now){
   if(this.target)return now<this.appear+APPEAR||(this.from!==null&&now<this.morph+MORPH);
   return this.ghost!==null&&(now-this.vanish)/VANISH<1;
  }
  retarget(target,now,animate){
   if(samePlane(this.target,target))return;
   const shown=this.shown(now);
   if(!animate){
    Object.assign(this,new Track(target));
    return;
   }
   if(target){
    if(shown){
     if(!this.target)this.appear=NEVER;
     this.from=shown.plane;
     this.morph=now;
    }else{
     this.appear=now;
     this.from=null;
    }
    this.ghost=null;
    this.target=target;
   }else{
    this.ghost=shown?{plane:shown.plane,progress:shown.progress}:null;
    this.vanish=now;
    this.target=null;
    this.from=null;
   }
  }
 }

 class Marker{
  constructor(target=null){
   this.target=target;
   this.from=null;
   this.moved=NEVER;
   this.popped=NEVER;
   this.pulsed=NEVER;
   this.ghost=null;
   this.vanish=NEVER;
  }
  shown(now){
   if(this.target){
    const at=this.from&&now<this.moved+MORPH?lerp3(this.from,this.target,easeInOut((now-this.moved)/MORPH)):this.target;
    const grow=(now-this.popped)/POP;
    return {at,size:easeOutBack(grow),alpha:1,reveal:clamp01(grow)};
   }
   if(!this.ghost)return null;
   const fade=(now-this.vanish)/VANISH;
   return fade<1?{at:this.ghost,size:1,alpha:1-clamp01(fade),reveal:1-clamp01(fade)}:null;
  }
  rings(now){
   if(!this.target)return [];
   const rings=[];
   for(let index=0;index<PULSES;index++){
    const start=this.pulsed+PULSE_DELAY+index*PULSE_GAP,progress=(now-start)/PULSE;
    if(progress>=0&&progress<1){
     const rest=1-progress;
     rings.push([easeOut(progress),0.6*rest*rest]);
    }
   }
   return rings;
  }
  busy(now,contrast){
   if(this.target)return now<this.popped+POP||(this.from!==null&&now<this.moved+MORPH)||(!contrast&&now<this.pulsed+PULSE_DELAY+(PULSES-1)*PULSE_GAP+PULSE);
   return this.ghost!==null&&(now-this.vanish)/VANISH<1;
  }
  retarget(target,now,animate){
   if(sameTriple(this.target,target))return;
   const shown=this.shown(now);
   if(!animate){
    Object.assign(this,new Marker(target));
    return;
   }
   if(target){
    if(shown){
     if(!this.target)this.popped=NEVER;
     this.from=shown.at;
     this.moved=now;
    }else{
     this.from=null;
     this.popped=now;
    }
    this.pulsed=now;
    this.ghost=null;
    this.target=target;
   }else{
    this.ghost=shown?shown.at:null;
    this.vanish=now;
    this.target=null;
    this.from=null;
   }
  }
 }

 function textArea(at,horizontal,vertical,wide,tall){
  const left=horizontal==='s'?at.x:horizontal==='m'?at.x-wide/2:at.x-wide;
  const top=vertical==='s'?at.y:vertical==='m'?at.y-tall/2:at.y-tall;
  return {left,top,right:left+wide,bottom:top+tall};
 }
 const spanArea=(from,to,pad)=>({left:min(from.x,to.x)-pad,top:min(from.y,to.y)-pad,right:max(from.x,to.x)+pad,bottom:max(from.y,to.y)+pad});
 const grow=(area,pad)=>({left:area.left-pad,top:area.top-pad,right:area.right+pad,bottom:area.bottom+pad});
 const meets=(first,second)=>first.left<second.right&&second.left<first.right&&first.top<second.bottom&&second.top<first.bottom;
 function crossed(area,line){
  const side=(x,y)=>line[0]*x+line[1]*y-line[2];
  const corners=[side(area.left,area.top),side(area.right,area.top),side(area.left,area.bottom),side(area.right,area.bottom)];
  const above=corners.every(value=>value>0),below=corners.every(value=>value<0);
  return !above&&!below;
 }
 const blocks=(obstacles,area)=>obstacles.lines.some(line=>crossed(area,line))||obstacles.areas.some(other=>meets(area,other))||(obstacles.marker!==null&&meets(area,obstacles.marker));
 const cost=(obstacles,area)=>4*obstacles.lines.filter(line=>crossed(area,line)).length+4*obstacles.areas.filter(other=>meets(area,other)).length+(obstacles.marker!==null&&meets(area,obstacles.marker)?1:0);
 function choose(candidates,wide,tall,unit,obstacles){
  const area=([,[at,horizontal,vertical]])=>grow(textArea(at,horizontal,vertical,wide,tall),unit);
  const free=candidates.find(candidate=>!blocks(obstacles,area(candidate)));
  if(free)return free;
  let best=null,lowest=0;
  for(const candidate of candidates){
   const total=cost(obstacles,area(candidate));
   if(best===null||total<lowest){best=candidate;lowest=total;}
  }
  return best;
 }

 function screenTwo(stage,view){
  const aspect=stage.width/stage.height,halfHeight=max(view.half[1],view.half[0]/aspect),halfWidth=halfHeight*aspect;
  const screen={width:stage.width,height:stage.height,even:Math.floor(stage.unit)%2===0,halfHeight,left:view.center[0]-halfWidth,right:view.center[0]+halfWidth,bottom:view.center[1]-halfHeight,top:view.center[1]+halfHeight,axisX:null,axisY:null};
  screen.x=x=>(x-screen.left)/(screen.right-screen.left)*screen.width;
  screen.y=y=>(screen.top-y)/(screen.top-screen.bottom)*screen.height;
  screen.point=point=>pt(screen.x(point[0]),screen.y(point[1]));
  screen.snap=(value,limit)=>{const snapped=screen.even?Math.floor(value+0.5):Math.floor(value)+0.5;return snapped>=0&&snapped<=limit?snapped:null;};
  screen.line=target=>[target.normal[0]*(screen.right-screen.left)/screen.width,-target.normal[1]*(screen.top-screen.bottom)/screen.height,target.offset-target.normal[0]*screen.left-target.normal[1]*screen.top];
  if(screen.bottom<0&&screen.top>0)screen.axisY=screen.snap(screen.y(0),screen.height);
  if(screen.left<0&&screen.right>0)screen.axisX=screen.snap(screen.x(0),screen.width);
  return screen;
 }

 function xLabel(center,axis,text,stage,obstacles,fixed){
  const count=Array.from(text).length;
  if(count>LABEL_LIMIT)return null;
  const unit=stage.unit,tall=TEXT_HEIGHT*unit,wide=count*CHAR_WIDTH*unit,gap=4*unit,clear=8*unit;
  const below=[axis+gap+tall<=stage.height,axis+gap,'s'],above=[axis-gap-tall>=0,axis-gap,'e'];
  const [far,near]=center.y<axis?[below,above]:[above,below];
  const middle=stage.width>wide+4*unit?clamp(center.x,wide/2+2*unit,stage.width-wide/2-2*unit):stage.width/2;
  const pushed=(y,vertical)=>vertical==='s'?max(y,center.y+clear):min(y,center.y-clear);
  const place=choice=>{
   const side=choice.side==='s'?below:above,y=choice.reach===1?pushed(side[1],side[2]):side[1];
   let x;
   if(choice.reach<=1)x=choice.along==='m'?middle:choice.along==='s'?center.x+5*unit:center.x-5*unit;
   else if(choice.reach===2)x=choice.along==='s'?center.x+clear:center.x-clear;
   else x=choice.along==='s'?center.x+clear+7*unit:center.x-clear-7*unit;
   return [choice,[pt(x,y),choice.along,side[2]]];
  };
  if(fixed)return place(fixed);
  const east=center.x+5*unit+wide<=stage.width-2*unit,west=center.x-5*unit-wide>=2*unit;
  const candidates=[],push=(side,along,reach)=>candidates.push(place({side,along,reach}));
  if(far[0])push(far[2],'m',0);
  for(const [isFar,fits] of [[far[2],far[0]],[near[2],near[0]]]){
   if(!fits)continue;
   if(east)push(isFar,'s',0);
   if(west||!east)push(isFar,'e',0);
  }
  for(const [isFar,side] of [[far[2],far],[near[2],near]]){
   const moved=pushed(side[1],side[2]),fits=side[2]==='s'?moved+tall<=stage.height:moved-tall>=0;
   if(moved===side[1]||!fits)continue;
   push(isFar,'m',1);
   if(east)push(isFar,'s',1);
   if(west||!east)push(isFar,'e',1);
  }
  const eastClear=center.x+clear+wide<=stage.width-2*unit,westClear=center.x-clear-wide>=2*unit;
  for(const [isFar,fits] of [[far[2],far[0]],[near[2],near[0]]]){
   if(!fits)continue;
   if(eastClear)push(isFar,'s',2);
   if(westClear)push(isFar,'e',2);
  }
  for(const [isFar,fits] of [[far[2],far[0]],[near[2],near[0]]]){
   if(!fits)continue;
   if(center.x+clear+7*unit+wide<=stage.width-2*unit)push(isFar,'s',3);
   if(center.x-clear-7*unit-wide>=2*unit)push(isFar,'e',3);
  }
  return choose(candidates,wide,tall,unit,obstacles);
 }

 function yLabel(center,axis,text,stage,obstacles,fixed){
  const count=Array.from(text).length;
  if(count>LABEL_LIMIT)return null;
  const unit=stage.unit,tall=TEXT_HEIGHT*unit,wide=count*CHAR_WIDTH*unit,gap=5*unit,clear=8*unit;
  const west=[axis-gap-wide>=0,axis-gap,'e'],east=[axis+gap+wide<=stage.width,axis+gap,'s'];
  const [far,near]=center.x>axis?[west,east]:[east,west];
  const middle=stage.height>tall?clamp(center.y,tall/2,stage.height-tall/2):stage.height/2;
  const pushed=(x,horizontal,reach)=>horizontal==='s'?(reach===1?max(x,center.x+clear):max(x,center.x+clear+7*unit)):(reach===1?min(x,center.x-clear):min(x,center.x-clear-7*unit));
  const place=choice=>{
   const side=choice.side==='s'?east:west,x=choice.reach===1||choice.reach===2?pushed(side[1],side[2],choice.reach):side[1];
   let y;
   if(choice.reach===3)y=choice.along==='e'?center.y-clear:center.y+clear;
   else y=choice.along==='m'?middle:choice.along==='e'?center.y-3*unit:center.y+3*unit;
   return [choice,[pt(x,y),side[2],choice.along]];
  };
  if(fixed)return place(fixed);
  const up=center.y-3*unit-tall>=0,down=center.y+3*unit+tall<=stage.height;
  const candidates=[],push=(side,along,reach)=>candidates.push(place({side,along,reach}));
  if(far[0])push(far[2],'m',0);
  for(const [isFar,fits] of [[far[2],far[0]],[near[2],near[0]]]){
   if(!fits)continue;
   if(up)push(isFar,'e',0);
   if(down||!up)push(isFar,'s',0);
  }
  for(const reach of [1,2]){
   for(const [isFar,side] of [[far[2],far],[near[2],near]]){
    const moved=pushed(side[1],side[2],reach),fits=side[2]==='s'?moved+wide<=stage.width:moved-wide>=0;
    if(moved===side[1]||!fits)continue;
    push(isFar,'m',reach);
    if(up)push(isFar,'e',reach);
    if(down||!up)push(isFar,'s',reach);
   }
  }
  for(const [isFar,fits] of [[far[2],far[0]],[near[2],near[0]]]){
   if(!fits)continue;
   if(center.y-clear-tall>=0)push(isFar,'e',3);
   if(center.y+clear+tall<=stage.height)push(isFar,'s',3);
  }
  return choose(candidates,wide,tall,unit,obstacles);
 }

 function dashes(from,to,unit,alpha,items){
  const length=distance(from,to);
  if(length!==length||length<=0.5)return;
  const on=3*unit,period=6*unit;
  for(let start=0;start<length;start+=period){
   const end=min(start+on,length);
   items.push(item(segment(lerpPt(from,to,start/length),lerpPt(from,to,end/length),unit),'u',alpha));
  }
 }

 function march(from,to,phase,unit,contrast,items){
  const length=distance(from,to);
  if(length!==length||length<=0.5)return;
  const spacing=10*unit;
  let offset=phase%spacing;
  if(offset<0)offset+=spacing;
  for(;offset<=length;offset+=spacing){
   const center=lerpPt(from,to,offset/length);
   if(contrast)items.push(item(disc(center,3.2*unit),'b',1));
   items.push(item(disc(center,1.7*unit),'s',contrast?1:0.95));
  }
 }

 class Motion{
  constructor(){
   this.state=blank(2);
   this.tracks=[new Track(),new Track(),new Track()];
   this.marker=new Marker();
   this.view=null;
   this.viewFrom=null;
   this.viewStart=NEVER;
   this.setStart=NEVER;
   this.posed=REST_POSE;
   this.poseFrom=null;
   this.poseStart=NEVER;
   this.sway=NEVER;
  }
  sketch(){return this.state;}
  update(sketch,now,animate){
   if(sameSketch(sketch,this.state)&&this.view!==null)return;
   const next=copySketch(sketch),moving=animate&&this.view!==null&&next.dimension===this.state.dimension;
   if(!moving&&next.dimension!==this.state.dimension){
    this.tracks=[new Track(),new Track(),new Track()];
    this.marker=new Marker();
    this.sway=NEVER;
   }
   const huge=sketchHuge(next);
   this.tracks.forEach((track,row)=>track.retarget(huge?null:sketchPlane(next,row),now,moving));
   this.marker.retarget(huge?null:sketchPoint(next),now,moving);
   if(moving&&next.dimension===3&&this.marker.popped===now)this.sway=now;
   const target=huge?bounds(blank(next.dimension)):bounds(next);
   if(this.view===null||!sameBounds(this.view,target)){
    if(moving&&this.view!==null){
     this.viewFrom=this.shownView(now);
     this.viewStart=now;
    }else{
     this.viewFrom=null;
     this.viewStart=NEVER;
    }
    this.view=target;
   }
   const setChanged=next.verdict.kind!==this.state.verdict.kind||!sameRows(next.rows,this.state.rows);
   if(setChanged)this.setStart=moving?now:NEVER;
   this.state=next;
  }
  settle(){
   this.tracks=this.tracks.map(track=>new Track(track.target));
   this.marker=new Marker(this.marker.target);
   this.viewFrom=null;
   this.viewStart=NEVER;
   this.setStart=NEVER;
   this.poseFrom=null;
   this.poseStart=NEVER;
   this.sway=NEVER;
  }
  pose(now){
   const pose=this.poseFrom&&now<this.poseStart+RETURN?lerpPose(this.poseFrom,this.posed,easeInOut((now-this.poseStart)/RETURN)):{...this.posed};
   if(now<this.sway+SWAY_TIME)pose.turn-=SWAY*swell((now-this.sway)/SWAY_TIME);
   return pose;
  }
  turn(across,down,now){
   const pose=this.pose(now);
   this.posed={turn:remainder(pose.turn-TURN_SPEED*across,360),tilt:clamp(pose.tilt+TURN_SPEED*down,TILT_LOW,TILT_HIGH)};
   this.poseFrom=null;
   this.poseStart=NEVER;
   this.sway=NEVER;
  }
  straighten(now,animate){
   const from=this.pose(now);
   if(from.turn===REST_POSE.turn&&from.tilt===REST_POSE.tilt)return false;
   if(from.turn>REST_POSE.turn+180)from.turn-=360;
   this.posed=REST_POSE;
   this.poseFrom=animate?from:null;
   this.poseStart=animate?now:NEVER;
   this.sway=NEVER;
   return true;
  }
  shownView(now){
   const target=this.view??bounds(this.state);
   if(this.viewFrom&&now<this.viewStart+VIEW)return lerpBounds(this.viewFrom,target,easeInOut((now-this.viewStart)/VIEW));
   return target;
  }
  settling(contrast){
   const kind=this.state.verdict.kind;
   if(kind==='line')return MARCH;
   if(kind==='everything'&&!contrast)return LIGHT_UP;
   return 0;
  }
  busy(now,contrast){
   return (this.viewFrom!==null&&now<this.viewStart+VIEW)||(this.poseFrom!==null&&now<this.poseStart+RETURN)||now<this.sway+SWAY_TIME||this.tracks.some(track=>track.busy(now))||this.marker.busy(now,contrast)||now<this.setStart+this.settling(contrast);
  }
  scene(now,width,height,unit,contrast){
   if(width!==width||height!==height||width<=0||height<=0)return [];
   const stage={width,height,unit,contrast},items=[];
   const everything=this.state.verdict.kind==='everything'&&!sketchHuge(this.state);
   const fade=everything?clamp01((now-this.setStart)/LIGHT_UP):0;
   if(!contrast)items.push(item(dots(8*unit,0.9*unit),'t',1));
   if(everything)items.push(item(dots(8*unit,0.9*unit),'s',contrast?1:0.55*fade));
   const view=this.shownView(now),shown=[];
   for(let row=0;row<this.state.dimension;row++)shown.push(this.tracks[row].shown(now));
   const phase=MARCH_SPEED*unit*min(now-this.setStart,MARCH);
   if(this.state.dimension===3)this.sceneThree(now,stage,view,shown,phase,items);
   else this.sceneTwo(now,stage,view,shown,phase,items);
   return items;
  }
  spotItems(now,stage,center,alpha,size,items){
   const unit=stage.unit;
   if(!stage.contrast){
    items.push(item(disc(center,11*unit*max(size,0)),'h',0.2*alpha));
    for(const [growth,fade] of this.marker.rings(now))items.push(item(ring(center,(4+13*growth)*unit,1.5*unit),'h',fade*alpha));
   }
   const radius=4.25*unit*max(size,0);
   if(radius>0){
    items.push(item(disc(center,radius+1.75*unit),'b',stage.contrast?1:alpha));
    items.push(item(disc(center,radius),'o',stage.contrast?1:alpha));
   }
  }
  sceneTwo(now,stage,view,shown,phase,items){
   const {width,height,unit,contrast}=stage;
   const screen=screenTwo(stage,view),opaque=alpha=>contrast?1:alpha,step=nice(2*screen.halfHeight/5);
   for(let index=integer(screen.left/step);index*step<=screen.right;index++){
    const x=screen.snap(screen.x(index*step),width);
    if(index!==0&&x!==null)items.push(item(segment(pt(x,0),pt(x,height),unit),'g',1));
   }
   for(let index=integer(screen.bottom/step);index*step<=screen.top;index++){
    const y=screen.snap(screen.y(index*step),height);
    if(index!==0&&y!==null)items.push(item(segment(pt(0,y),pt(width,y),unit),'g',1));
   }
   const spot=this.marker.shown(now);
   const rest=this.planTwo(stage,screenTwo(stage,this.view??view),this.marker.target,null);
   const plan=this.planTwo(stage,screen,spot?spot.at:null,rest.choices);
   if(screen.axisY!==null&&plan.xLetter){
    const y=screen.axisY;
    items.push(item(segment(pt(0,y),pt(width,y),unit),'a',1));
    items.push(item(polygon([pt(width-unit,y),pt(width-7*unit,y-3.5*unit),pt(width-7*unit,y+3.5*unit)]),'a',1));
    items.push(item(label(plan.xLetter[0],'x','e',plan.xLetter[1]),'l',1));
   }
   if(screen.axisX!==null&&plan.yLetter){
    const x=screen.axisX;
    items.push(item(segment(pt(x,0),pt(x,height),unit),'a',1));
    items.push(item(polygon([pt(x,unit),pt(x-3.5*unit,7*unit),pt(x+3.5*unit,7*unit)]),'a',1));
    items.push(item(label(plan.yLetter[0],'y',plan.yLetter[1],'s'),'l',1));
   }
   const low=[screen.left,screen.bottom,0],high=[screen.right,screen.top,0];
   const segments=shown.map(entry=>{
    if(!entry)return null;
    const shownPlane=entry.plane,direction=[-shownPlane.normal[1],shownPlane.normal[0],0],line=clip(foot(shownPlane),direction,low,high,2);
    if(!line)return null;
    const start=screen.point(line[0]),end=screen.point(line[1]),middle=lerpPt(start,end,0.5);
    return [lerpPt(middle,start,entry.progress),lerpPt(middle,end,entry.progress),entry.alpha];
   });
   segments.forEach((entry,row)=>{if(entry)items.push(item(segment(entry[0],entry[1],LINE*unit),rowInk(row),opaque(entry[2])));});
   if(this.state.verdict.kind==='line'){
    const line=solutionLine(2,shown.map(entry=>entry?entry.plane:null));
    if(line){
     const clipped=clip(line[0],line[1],low,high,2);
     if(clipped)march(screen.point(clipped[0]),screen.point(clipped[1]),phase,unit,contrast,items);
    }
   }
   if(!spot)return;
   const center=screen.point(spot.at),guide=spot.reveal*spot.alpha;
   if(guide>0){
    if(screen.axisY!==null&&plan.xLabel){
     dashes(center,pt(center.x,screen.axisY),unit,opaque(0.85*guide),items);
     const placed=plan.xLabel[1];
     if(placed)items.push(item(label(placed[0],plan.xLabel[0],placed[1],placed[2]),'l',opaque(guide)));
    }
    if(screen.axisX!==null&&plan.yLabel){
     dashes(center,pt(screen.axisX,center.y),unit,opaque(0.85*guide),items);
     const placed=plan.yLabel[1];
     if(placed)items.push(item(label(placed[0],plan.yLabel[0],placed[1],placed[2]),'l',opaque(guide)));
    }
   }
   this.spotItems(now,stage,center,spot.alpha,spot.size,items);
  }
  planTwo(stage,screen,point,fixed){
   const {width,height,unit}=stage,tall=TEXT_HEIGHT*unit,letter=CHAR_WIDTH*unit;
   const lines=this.tracks.slice(0,this.state.dimension).filter(track=>track.target).map(track=>screen.line(track.target));
   const clear=area=>!lines.some(line=>crossed(grow(area,unit),line));
   const plan={choices:{xUnder:null,yWest:null,xLabel:null,yLabel:null},xLetter:null,yLetter:null,xLabel:null,yLabel:null},areas=[];
   if(screen.axisY!==null){
    const y=screen.axisY,over=pt(width-3*unit,y-5*unit),under=pt(width-3*unit,y+5*unit);
    const decided=y+5*unit+tall<=height&&(y-5*unit-tall<0||(!clear(textArea(over,'e','e',letter,tall))&&clear(textArea(under,'e','s',letter,tall))));
    const chosen=fixed&&fixed.xUnder!==null?fixed.xUnder:decided;
    const at=chosen?under:over,vertical=chosen?'s':'e';
    plan.choices.xUnder=chosen;
    plan.xLetter=[at,vertical];
    areas.push(textArea(at,'e',vertical,letter,tall));
    areas.push(spanArea(pt(width-7*unit,y-3.5*unit),pt(width-unit,y+3.5*unit),0));
    areas.push(spanArea(pt(0,y),pt(width,y),0.5*unit));
   }
   if(screen.axisX!==null){
    const x=screen.axisX,east=pt(x+6*unit,2*unit),west=pt(x-6*unit,2*unit);
    const decided=x-6*unit-letter>=0&&(x+6*unit+letter>width||(!clear(textArea(east,'s','s',letter,tall))&&clear(textArea(west,'e','s',letter,tall))));
    const chosen=fixed&&fixed.yWest!==null?fixed.yWest:decided;
    const at=chosen?west:east,horizontal=chosen?'e':'s';
    plan.choices.yWest=chosen;
    plan.yLetter=[at,horizontal];
    areas.push(textArea(at,horizontal,'s',letter,tall));
    areas.push(spanArea(pt(x-3.5*unit,unit),pt(x+3.5*unit,7*unit),0));
    areas.push(spanArea(pt(x,0),pt(x,height),0.5*unit));
   }
   if(!point)return plan;
   const center=screen.point(point),coordinates=sketchCoordinates(this.state);
   const coordinate=index=>index<coordinates.length&&coordinates[index]!=='0'?coordinates[index]:null;
   const textX=screen.axisY!==null?coordinate(0):null,textY=screen.axisX!==null?coordinate(1):null;
   const obstacles={lines,areas,marker:spanArea(center,center,6*unit)};
   if(textX!==null)obstacles.areas.push(spanArea(center,pt(center.x,screen.axisY),0.5*unit));
   if(textY!==null)obstacles.areas.push(spanArea(center,pt(screen.axisX,center.y),0.5*unit));
   if(textX!==null){
    const placed=xLabel(center,screen.axisY,textX,stage,obstacles,fixed?fixed.xLabel:null);
    if(placed){
     obstacles.areas.push(textArea(placed[1][0],placed[1][1],placed[1][2],Array.from(textX).length*CHAR_WIDTH*unit,tall));
     plan.choices.xLabel=placed[0];
    }
    plan.xLabel=[textX,placed?placed[1]:null];
   }
   if(textY!==null){
    const placed=yLabel(center,screen.axisX,textY,stage,obstacles,fixed?fixed.yLabel:null);
    plan.choices.yLabel=placed?placed[0]:null;
    plan.yLabel=[textY,placed?placed[1]:null];
   }
   return plan;
  }
  sceneThree(now,stage,view,shown,phase,items){
   const {width,height,unit,contrast}=stage;
   const opaque=alpha=>contrast?1:alpha,low=lowCorner(view),high=highCorner(view);
   const pose=this.pose(now),[turnSine,turnCosine]=wave(pose.turn),[tiltSine,tiltCosine]=wave(pose.tilt);
   const project=point=>[turnCosine*point[0]-turnSine*point[2],tiltSine*(turnSine*point[0]+turnCosine*point[2])-tiltCosine*point[1]];
   const back=low.slice(),front=high.slice();
   for(const [axis,facing] of [[0,turnSine],[2,turnCosine]])if(facing<0){
    back[axis]=high[axis];
    front[axis]=low[axis];
   }
   const corner=index=>[index&1?front[0]:back[0],index&2?front[1]:back[1],index&4?front[2]:back[2]];
   const padSide=12*unit,padTop=15*unit,padBottom=6*unit;
   const roomW=max(width-2*padSide,1),roomH=max(height-padTop-padBottom,1);
   const reach=Math.sqrt(view.half[0]*view.half[0]+view.half[2]*view.half[2]),rise=tiltSine*reach+tiltCosine*view.half[1];
   const zoom=min(roomW/(2*reach),roomH/(2*rise)),middle=project(view.center);
   const originX=padSide+roomW/2-zoom*middle[0],originY=padTop+roomH/2-zoom*middle[1];
   const screen=point=>{const [u,v]=project(point);return pt(originX+zoom*u,originY+zoom*v);};
   const panes=[[corner(0),corner(1),corner(5),corner(4)],[corner(0),corner(2),corner(6),corner(4)],[corner(0),corner(1),corner(3),corner(2)]];
   if(!contrast)for(const pane of panes)items.push(item(polygon(pane.map(screen)),'p',1));
   const step=nice(view.half[0]/2);
   const grid=(axis,span)=>{
    for(let index=integer(low[axis]/step);index*step<=high[axis];index++){
     const start=back.slice();
     start[axis]=index*step;
     const end=start.slice();
     end[span]=front[span];
     items.push(item(segment(screen(start),screen(end),unit),index===0?'a':'g',1));
    }
   };
   for(const [axis,span] of [[0,2],[2,0],[1,2],[2,1],[1,0],[0,1]])grid(axis,span);
   for(const pane of panes)items.push(item(outline(pane.map(screen),unit),'e',1));
   const beyond=(point,across,down)=>{
    const at=screen(point),gap=LETTER_GAP*unit/Math.sqrt(across*across+down*down);
    return pt(at.x+across*gap,at.y+down*gap);
   };
   const top=screen(corner(2));
   for(const [at,text,vertical] of [[beyond([high[0],low[1],0],turnCosine,tiltSine*turnSine),'x','m'],[beyond([0,low[1],high[2]],-turnSine,tiltSine*turnCosine),'z','m'],[pt(top.x,top.y-2*unit),'y','e']])items.push(item(label(at,text,'m',vertical),'l',1));
   const pieces=shown.map((entry,row)=>entry?makePiece(row,entry,low,high):null).filter(Boolean),sorted=[];
   const flat=piece=>piece.points.map(screen);
   const solved=this.state.verdict.kind==='plane'?pieces.find(piece=>sketchPlane(this.state,piece.row)):null;
   stack(pieces,[tiltCosine*turnSine,tiltSine,tiltCosine*turnCosine],1e-9*view.half[0],sorted);
   for(const piece of sorted){
    const points=flat(piece),alpha=piece.shown.alpha;
    if(!contrast)items.push(item(polygon(points),rowInk(piece.row),PLANE_FILL*alpha));
    piece.seams.forEach((seam,index)=>{
     if(seam!==null&&!(seam>0))return;
     const edge=segment(points[index],points[(index+1)%points.length],1.25*unit);
     items.push(seam===null?item(edge,rowInk(piece.row),opaque(0.95*alpha)):item(edge,'m',opaque(0.8*seam)));
    });
   }
   if(solved)items.push(item(outline(flat(solved),2*unit),'s',opaque(solved.shown.alpha)));
   if(this.state.verdict.kind==='line'){
    const line=solutionLine(3,shown.map(entry=>entry?entry.plane:null));
    if(line){
     const clipped=clip(line[0],line[1],low,high,3);
     if(clipped)march(screen(clipped[0]),screen(clipped[1]),phase,unit,contrast,items);
    }
   }
   const spot=this.marker.shown(now);
   if(!spot)return;
   const center=screen(spot.at),guide=spot.reveal*spot.alpha;
   if(guide>0){
    const floor=screen([spot.at[0],low[1],spot.at[2]]);
    dashes(center,floor,unit,opaque(0.85*guide),items);
    items.push(item(ring(floor,2.5*unit,unit),'u',opaque(0.85*guide)));
   }
   this.spotItems(now,stage,center,spot.alpha,spot.size,items);
  }
 }

 const api={LIMIT,MARGIN,MIN_HALF,BOX_HEIGHT,TILT_LOW,TILT_HIGH,TURN_SPEED,RETURN,SWAY,SWAY_TIME,REST_POSE,PLANE_FILL,LINE,TURN_HINT,APPEAR,MORPH,VANISH,VIEW,POP,PULSE,PULSE_DELAY,PULSE_GAP,PULSES,MARCH,MARCH_SPEED,LIGHT_UP,LABEL_LIMIT,TEXT_HEIGHT,CHAR_WIDTH,
  INTRO_TWO,INTRO_THREE,WAITING,HUGE,COINCIDENT_LINES,SHARED_LINE,COINCIDENT_PLANES,EVERYTHING_TWO,EVERYTHING_THREE,PARALLEL_LINES,PARALLEL_PLANES,NO_COMMON_POINT,GRAPH_NAME,
  PALETTE,CONTRAST_PALETTE,inkColor,plane,foot,blank,sameSketch,sketchPlane,sketchHuge,sketchTurns,sketchPoint,sketchCoordinates,caption,describe,nice,bounds,clip,section,lineOf,solutionLine,lerpPlane,wave,easeOut,easeInOut,easeOutBack,totalCmp,Motion};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.LinearGraph=api;
})(typeof globalThis!=='undefined'?globalThis:this);
