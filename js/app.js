{
const SK=[{bg:'#D0D5CE',ink:'#290907',tela:'perla'},{bg:'#57473A',ink:'#D0D5CE',tela:'cafe'},{bg:'#73A1B2',ink:'#290907',tela:'azul'},{bg:'#290907',ink:'#D0D5CE',tela:'noche'}];
const F=P.map((p,id)=>({...p,id})).filter(p=>p.dest).slice(0,4).map((p,i)=>({...p,...SK[i]}));
const LIQ={Fresca:'#6fa3b7','Cítrica':'#c9924c',Dulce:'#7d2a22',Amaderada:'#6e4a30',Floral:'#cf9f92'}; // el color del líquido indica el aroma
const LOGO = {"kas": ["M233.49 357.05L233.49 248.49L262.79 248.49L262.79 297.81L269.26 288.52L269.26 317.25L262.79 308.34L262.79 357.05Z", "M368.84 316.51L398.27 316.51L387.21 280.68C386.88 279.59 386.40 277.85 385.82 275.42C385.21 272.99 384.45 269.88 383.52 266.08C382.88 268.74 382.25 271.29 381.62 273.72C381.01 276.13 380.38 278.45 379.75 280.68ZZM333.95 337.98L364.84 248.49L401.91 248.49L432.83 337.98L404.60 337.98L404.49 337.61L362.46 337.61L362.36 337.98Z", "M336.36 357.05L343.04 337.71L371.43 337.71L365.81 357.05ZZM441.72 337.71L448.41 357.05L418.98 357.05L413.51 337.71Z", "M571.92 321.98L572.09 322.17L571.92 321.98ZZM582.74 331.79L582.74 331.79C583.47 332.28 584.20 332.74 584.93 333.16C589.20 335.62 593.45 336.86 597.70 336.86C601.65 336.86 604.92 335.79 607.45 333.67C608.15 333.08 608.76 332.46 609.26 331.79L637.65 331.79C636.03 338.74 632.62 344.63 627.41 349.43C619.85 356.44 609.75 359.93 597.15 359.93C589.58 359.93 582.70 358.64 576.47 356.09C570.27 353.51 564.30 349.48 558.58 343.99L565.98 331.79Z", "M565.42 321.98C569.08 326.11 572.68 329.38 576.24 331.79L559.48 331.79ZZM602.77 331.79C604.11 330.02 604.77 327.96 604.77 325.60C604.77 322.00 603.68 319.22 601.48 317.27C599.28 315.32 594.32 313.30 586.58 311.22C575.95 308.36 568.41 304.62 564.01 300.04C559.60 295.43 557.40 289.13 557.40 281.14C557.40 270.74 560.87 262.28 567.83 255.73C574.76 249.18 583.80 245.91 594.85 245.91C600.85 245.91 606.52 246.72 611.88 248.32C617.25 249.94 622.33 252.37 627.14 255.63L617.86 276.88C614.49 274.03 611.05 271.87 607.51 270.41C603.99 268.96 600.50 268.23 597.03 268.23C593.49 268.23 590.60 269.09 588.38 270.79C586.15 272.48 585.04 274.68 585.04 277.34C585.04 280.05 586.00 282.22 587.95 283.87C589.89 285.49 593.66 287.06 599.23 288.52L600.57 288.90C612.64 292.17 620.59 295.74 624.38 299.66C626.96 302.32 628.91 305.53 630.25 309.25C631.60 312.99 632.25 317.12 632.25 321.67C632.25 325.26 631.89 328.63 631.15 331.79Z", "M269.26 275.77L297.10 235.75L331.57 235.75L291.48 288.68L335.06 344.30L298.14 344.30L269.26 304.50Z"], "per": ["M208.50 352.37L208.50 357.07L228.78 357.07L228.78 353.88L221.16 353.88L221.16 352.37C221.16 349.19 219.39 347.62 216.15 347.62L213.51 347.62C210.27 347.62 208.50 349.19 208.50 352.37ZM211.40 352.37C211.40 351.36 211.86 350.81 213.31 350.81L216.35 350.81C217.80 350.81 218.26 351.36 218.26 352.37L218.26 353.88L211.40 353.88Z", "M211.40 342.96L211.40 337.45L208.50 337.45L208.50 346.14L228.78 346.14L228.78 337.45L225.88 337.45L225.88 342.96L219.94 342.96L219.94 338.58L217.04 338.58L217.04 342.96Z", "M228.78 325.58C228.02 325.90 227.30 325.93 226.31 325.93L223.19 325.93C221.07 325.93 219.54 326.45 218.87 328.04C218.20 326.62 216.84 325.96 214.76 325.96L213.16 325.96C210.04 325.96 208.50 327.37 208.50 330.68L208.50 335.49L228.78 335.49L228.78 332.30L220.52 332.30L220.52 331.20C220.52 329.75 221.22 329.11 223.10 329.11L226.29 329.11C227.94 329.11 228.25 329.00 228.78 328.82ZZM211.40 330.76C211.40 329.63 212.03 329.14 213.48 329.14L215.48 329.14C217.10 329.14 217.62 329.87 217.62 331.05L217.62 332.30L211.40 332.30Z", "M211.40 320.65L211.40 315.41L208.50 315.41L208.50 323.84L228.78 323.84L228.78 320.65L220.41 320.65L220.41 316.54L217.51 316.54L217.51 320.65Z", "M208.50 314.02L223.94 314.02C227.18 314.02 229.04 312.40 229.04 309.27C229.04 306.14 227.18 304.52 223.94 304.52L208.50 304.52L208.50 307.53L224.14 307.53C225.59 307.53 226.11 308.17 226.11 309.18C226.11 310.20 225.59 310.83 224.14 310.83L208.50 310.83Z", "M208.50 297.94L208.50 302.38L228.78 302.38L228.78 299.60L214.44 299.60L228.78 297.22L228.78 294.21L214.24 292.01L228.78 292.01L228.78 288.99L208.50 288.99L208.50 293.43L222.90 295.60Z", "M211.40 283.49L211.40 277.99L208.50 277.99L208.50 286.68L228.78 286.68L228.78 277.99L225.88 277.99L225.88 283.49L219.94 283.49L219.94 279.12L217.04 279.12L217.04 283.49Z", "M228.78 266.11C228.02 266.43 227.30 266.46 226.31 266.46L223.19 266.46C221.07 266.46 219.54 266.98 218.87 268.57C218.20 267.15 216.84 266.49 214.76 266.49L213.16 266.49C210.04 266.49 208.50 267.91 208.50 271.21L208.50 276.02L228.78 276.02L228.78 272.83L220.52 272.83L220.52 271.73C220.52 270.28 221.22 269.64 223.10 269.64L226.29 269.64C227.94 269.64 228.25 269.53 228.78 269.36ZZM211.40 271.30C211.40 270.17 212.03 269.67 213.48 269.67L215.48 269.67C217.10 269.67 217.62 270.40 217.62 271.59L217.62 272.83L211.40 272.83Z", "M228.78 264.37L228.78 261.19L208.50 261.19L208.50 264.37ZZM204.21 262.49L207.43 264.46L207.43 262.32L204.21 259.36Z", "M208.50 251.80L208.50 256.46L228.78 259.71L228.78 256.78L225.10 256.23L225.10 252.32L228.78 251.77L228.78 248.56ZZM212.09 254.29L222.35 252.76L222.35 255.83Z"], "o": ["M432.37 311.78C431.94 308.91 431.72 305.99 431.72 303.00C431.72 295.23 433.17 287.94 436.05 281.09C438.96 274.25 443.19 268.13 448.78 262.74C454.17 257.40 460.39 253.30 467.48 250.39C474.56 247.51 482.00 246.06 489.77 246.06C492.44 246.06 495.08 246.24 497.68 246.58L497.68 272.23C495.19 271.49 492.53 271.12 489.72 271.12C481.52 271.12 474.74 274.15 469.38 280.20C464.01 286.25 461.33 293.86 461.33 303.00C461.33 306.11 461.62 309.03 462.22 311.78Z", "M554.85 302.11L554.84 302.16C554.16 306.72 552.94 311.09 551.19 315.27C548.33 322.10 544.15 328.20 538.66 333.59C533.12 338.93 526.79 343.03 519.68 345.94C515.05 347.82 510.31 349.08 505.45 349.74L505.45 324.14C510.19 322.79 514.32 320.13 517.83 316.18C521.37 312.19 523.75 307.52 524.95 302.16L524.96 302.11Z", "M505.45 359.41C502.84 359.76 500.21 359.93 497.54 359.93C489.77 359.93 482.33 358.49 475.25 355.61C468.16 352.70 461.94 348.60 456.55 343.26C450.95 337.87 446.73 331.74 443.82 324.86C442.05 320.66 440.83 316.30 440.14 311.78L469.99 311.78C471.16 317.22 473.50 321.93 477.02 325.90C482.31 331.90 489.14 334.88 497.49 334.88C500.31 334.88 502.96 334.53 505.45 333.81Z", "M547.72 293.33C547.72 296.33 547.50 299.26 547.08 302.11L517.19 302.11C517.80 299.36 518.11 296.44 518.11 293.33C518.11 284.25 515.40 276.65 509.96 270.56C506.42 266.61 502.33 263.94 497.68 262.56L497.68 236.92C502.59 237.57 507.38 238.84 512.04 240.72C519.17 243.63 525.45 247.73 530.89 253.07C536.33 258.41 540.48 264.51 543.39 271.39C546.28 278.25 547.72 285.56 547.72 293.33"], "O": ["M318.31 291.03C317.58 286.21 317.22 281.28 317.22 276.24C317.22 263.16 319.65 250.88 324.51 239.33C329.41 227.82 336.53 217.50 345.95 208.42C355.03 199.43 365.52 192.52 377.45 187.62C389.39 182.76 401.92 180.33 415.01 180.33C419.50 180.33 423.94 180.62 428.33 181.21L428.33 224.40C424.13 223.16 419.66 222.53 414.92 222.53C401.11 222.53 389.69 227.65 380.65 237.83C371.61 248.02 367.09 260.85 367.09 276.24C367.09 281.48 367.59 286.41 368.59 291.03Z", "M524.64 274.74L524.63 274.83C523.48 282.51 521.42 289.87 518.47 296.91C513.65 308.42 506.62 318.70 497.37 327.78C488.03 336.77 477.37 343.68 465.40 348.58C457.60 351.74 449.60 353.88 441.42 354.98L441.42 311.86C449.40 309.58 456.36 305.10 462.28 298.45C468.25 291.72 472.24 283.85 474.27 274.83L474.29 274.74Z", "M441.42 371.27C437.03 371.86 432.59 372.16 428.10 372.16C415.01 372.16 402.48 369.73 390.54 364.87C378.60 359.96 368.12 353.06 359.04 344.06C349.62 334.98 342.50 324.67 337.60 313.07C334.62 306.00 332.56 298.65 331.40 291.03L381.68 291.03C383.65 300.19 387.60 308.13 393.52 314.82C402.43 324.92 413.94 329.95 428.01 329.95C432.76 329.95 437.23 329.35 441.42 328.15Z", "M512.62 259.96C512.62 265.01 512.27 269.94 511.55 274.74L461.20 274.74C462.23 270.12 462.75 265.19 462.75 259.96C462.75 244.65 458.19 231.86 449.02 221.59C443.06 214.93 436.16 210.44 428.33 208.12L428.33 164.92C436.60 166.02 444.67 168.16 452.52 171.33C464.54 176.23 475.11 183.14 484.28 192.13C493.44 201.13 500.43 211.40 505.34 223.00C510.20 234.55 512.62 246.87 512.62 259.96"]};
const $ = s => document.querySelector(s), nm = p => p.n.join(' ');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (x,a,b) => Math.min(b,Math.max(a,x));

document.querySelectorAll('[data-cut]').forEach(e=>{const t=e.textContent;e.className='cut';e.innerHTML=`<b>${t}</b><i aria-hidden="true">${t}</i>`});

/* ---------- Satín: una sola tela, teñida con los colores de la marca ---------- */
const TELA={mar:['#467284','#6f9dae','#a3c6d2'],vino:['#120201','#3a0d0a','#8f4238'],perla:['#aab1a8','#d3d8d1','#ffffff'],cafe:['#2b2019','#544437','#8a735f'],azul:['#527f91','#73A1B2','#c3dde5'],noche:['#0d0201','#2b0907','#6b2820']};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const gc=document.createElement('canvas'),gl=gc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});let U=null;
if(gl){
 const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;uniform vec2 r;uniform float t,s;uniform vec3 A,B,C;
 float H(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
 float h(vec2 p){vec2 q=p+vec2(n(p*.9+vec2(t*.10,s)),n(p*.8+vec2(s+5.2,-t*.08)))*1.5;float d=q.x*.8+q.y*1.25;
  float a=sin(d*2.3+n(q*.7+s)*4.);float b=sin(d*4.1-q.x*1.6+n(q*1.1+9.+t*.05)*3.);return a*.34+b*.13+n(q*1.7)*.16;}
 void main(){vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*1.55+s*3.;float e=.012,z=h(p);
  vec3 N=normalize(vec3((z-h(p+vec2(e,0)))/e,(z-h(p+vec2(0,e)))/e,1.25));
  vec3 L=normalize(vec3(-.55,.65,.75));float d=clamp(dot(N,L),0.,1.);float k=pow(clamp(dot(N,normalize(L+vec3(0,0,1))),0.,1.),22.);
  vec3 c=mix(A,B,smoothstep(.05,.8,d));c=mix(c,C,k*.62);c*=.93+.07*smoothstep(-.5,.5,z);
  c+=(H(gl_FragCoord.xy+t)-.5)*.022;gl_FragColor=vec4(c,1.);}`;
 const pr=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([k,c])=>{const o=gl.createShader(k);gl.shaderSource(o,c);gl.compileShader(o);gl.attachShader(pr,o)});
 gl.linkProgram(pr);
 if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  U={};['r','t','s','A','B','C'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 }
}
function satin(w,h,tela,t,s){ // pinta la tela en gc
 if(!U)return false;w=Math.round(w);h=Math.round(h);if(gc.width!==w||gc.height!==h){gc.width=w;gc.height=h}
 gl.viewport(0,0,w,h);gl.uniform2f(U.r,w,h);gl.uniform1f(U.t,t);gl.uniform1f(U.s,s);
 ['A','B','C'].forEach((k,i)=>gl.uniform3fv(U[k],rgb(TELA[tela][i])));gl.drawArrays(gl.TRIANGLES,0,3);return true;
}
const foto=(w,h,tela,s)=>satin(w,h,tela,0,s)?gc.toDataURL('image/jpeg',.88):'';

/* ---------- Portada: cortar el logo ---------- */
const cv=$('.hero canvas'), cx=cv.getContext('2d');
const shapes=[...LOGO.kas.map(d=>[new Path2D(d),'#F1F3F0']),...LOGO.per.map(d=>[new Path2D(d),'#290907']),...LOGO.o.map(d=>[new Path2D(d),'#290907'])];
const tela=document.createElement('canvas'),tx=tela.getContext('2d');let lista=false,seg=0;
function tejer(){const e=Math.min(1,900/Math.max(W,H));if(satin(W*e,H*e,'mar',seg,.4)){if(tela.width!==gc.width||tela.height!==gc.height){tela.width=gc.width;tela.height=gc.height}tx.drawImage(gc,0,0);lista=true}}
let W,H,M,pieces=[],raf=0,cuts=0;
const whole=()=>[{p:[[-3*W,-3*H],[4*W,-3*H],[4*W,4*H],[-3*W,4*H]],x:0,y:0,tx:0,ty:0}];
function size(ya){
 const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
 if(ya!==true&&r.width===W&&pieces.length&&Math.abs(r.height-H)<120)return;
 W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;
 const tall=W/H<.9,libre=$('.hero .txt').offsetTop-80-34, k=tall?Math.min(libre/436,W*.8/127):Math.min(W*.9/436,(H-250)/127);
 M={d,k,tall,cx:W/2,cy:tall?80+libre/2:(H-60)/2};
 pieces=whole();cuts=0;tejer();draw();
}
function draw(){
 const {d,k,tall}=M;cx.setTransform(d,0,0,d,0,0);cx.fillStyle='#73A1B2';cx.fillRect(0,0,W,H);
 for(const q of pieces){
  cx.save();cx.translate(q.x,q.y);cx.beginPath();q.p.forEach((a,i)=>i?cx.lineTo(...a):cx.moveTo(...a));cx.closePath();cx.clip();
  if(lista)cx.drawImage(tela,-W*.12,-H*.12,W*1.24,H*1.24);
  cx.translate(M.cx,M.cy);if(tall)cx.rotate(Math.PI/2);cx.scale(k,k);cx.translate(-421,-297.5);
  for(const [s,c] of shapes){cx.fillStyle=c;cx.fill(s)}
  cx.restore();
 }
}
function tick(){
 raf=0;let go=false;
 for(const q of pieces){const e=calm?1:.2;q.x+=(q.tx-q.x)*e;q.y+=(q.ty-q.y)*e;if(Math.abs(q.tx-q.x)+Math.abs(q.ty-q.y)>.2)go=true;else{q.x=q.tx;q.y=q.ty}}
 if(!go&&!cuts)pieces=whole();
 draw();if(go)raf=requestAnimationFrame(tick);
}
const run=()=>{raf=raf||requestAnimationFrame(tick)};
const area=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return Math.abs(s/2)};
function cut(a,b,fza){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)return;
 const u=[(b[0]-a[0])/L,(b[1]-a[1])/L],g=M.k*127*fza,out=[];
 for(const q of pieces){
  const side=v=>u[0]*(v[1]+q.ty-a[1])-u[1]*(v[0]+q.tx-a[0]),A=[],B=[];
  q.p.forEach((v,i)=>{const w=q.p[(i+1)%q.p.length],s=side(v),t=side(w);(s>=0?A:B).push(v);
   if(s*t<0){const r=s/(s-t),m=[v[0]+(w[0]-v[0])*r,v[1]+(w[1]-v[1])*r];A.push(m);B.push(m)}});
  [[A,1],[B,-1]].forEach(([p,z])=>{if(p.length>2&&area(p)>1)out.push({p,x:q.x,y:q.y,tx:q.tx+u[0]*g*z/2,ty:q.ty+u[1]*g*z/2})});
 }
 pieces=out;cuts++;run();
}
size();document.fonts.ready.then(()=>size(true));
let ult=0;
if(!calm)requestAnimationFrame(function ola(n){requestAnimationFrame(ola);if(n-ult<33||scrollY>H||document.hidden)return;seg+=Math.min(.1,(n-ult)/1000);ult=n;tejer();if(!raf)draw()});
// La portada se corta y se rearma sola. Cada corte: [x1,y1, x2,y2, fuerza] en proporción al logo (centro = 0,0)
const CORTES=[
 [[-.5,.42,.5,-.3,.13]],
 [[.12,-.6,.24,.6,.1],[-.5,-.14,.5,.1,.12]],
 [[-.5,-.2,.5,.3,-.13]],
 [[-.24,-.6,-.12,.6,-.1],[-.5,.22,.5,-.06,.12]]
];
const punto=(x,y)=>{const a=x*436*M.k,b=y*127*M.k;return M.tall?[M.cx-b,M.cy+a]:[M.cx+a,M.cy+b]};
const pausa=ms=>new Promise(f=>setTimeout(f,ms));
if(!calm)(async()=>{
 for(let i=0;;i=(i+1)%CORTES.length){
  await pausa(i?2600:1500);
  while(document.hidden||scrollY>H*.8)await pausa(500);
  for(const [a,b,c,d,z] of CORTES[i]){cut(punto(a,b),punto(c,d),z);await pausa(420)}
  await pausa(1500);
  pieces.forEach(q=>q.tx=q.ty=0);cuts=0;run(); // siempre vuelve al logo completo
 }
})();

/* ---------- Lociones destacadas ----------
   PC: avanzan con el scroll. Celular: la página baja normal y se pasa de una a otra deslizando de lado o con los botones. */
const sec=$('#lociones'),stage=$('.stage'),sv=$('.stage>svg');let SW,SH,capas=[],act=-1,cerca=0,fotos=null,ft='',mp=0,meta=0,anim=0;
const nota=(t,v,c)=>`<div><dt>${t}</dt><dd>${v}</dd><dd class="cuando">${c}</dd></div>`;
$('#infos').innerHTML=F.map(p=>`<article class="info" style="color:${p.ink};--n:${Math.max(nm(p).length,6)}"><div class="cab"><h3>${nm(p)}</h3><p class="tipo">${p.fam} <span aria-hidden="true">/</span> ${p.para}</p></div><div class="det"><p>${p.d}</p><dl>${nota('Salida',p.s,'Lo primero que se siente')}${nota('Corazón',p.c,'Aparece a los minutos')}${nota('Fondo',p.f,'Lo que queda en la piel')}</dl><button data-add="${p.id}" style="background:${p.ink};color:${p.bg}">Agregar al pedido</button></div></article>`).join('');
$('#nav').innerHTML=F.map((p,i)=>`<button data-go="${i}">${nm(p)}</button>`).join('');
const infos=[...document.querySelectorAll('.info')],navs=[...$('#nav').children],movil=()=>SW<800;
function build(){
 const r=sv.getBoundingClientRect();SW=r.width;SH=r.height;sv.setAttribute('viewBox',`0 0 ${SW} ${SH}`);
 const m=movil(),cl=m?'m':'d';let by=SH*.12,bh=SH*.8-76*.8,cx=SW*.72;
 if(m){const y=stage.getBoundingClientRect().top,ini=Math.max(...infos.map(e=>e.querySelector('.cab').getBoundingClientRect().bottom-y)),fin=Math.min(...infos.map(e=>e.querySelector('.det').getBoundingClientRect().top-y));bh=Math.max(120,fin-ini-20);by=ini+8;cx=SW/2}
 const bw=bh*320/520;
 if(ft!==cl){ft=cl;fotos=F.map((p,i)=>foto(m?620:1280,m?1100:800,p.tela,1.3+i*1.7));$('#pedido').style.backgroundImage=U?`url(${foto(m?620:1280,m?1300:900,'noche',9.1)})`:''}
 sv.innerHTML=F.map((p,i)=>`<g><rect width="${SW}" height="${SH}" fill="${p.bg}"/>${fotos[i]?`<image href="${fotos[i]}" width="${SW}" height="${SH}" preserveAspectRatio="xMidYMid slice"/>`:''}</g>`).join('')+F.map(p=>`<use href="#b${p.fr}" x="${cx-bw/2}" y="${by}" width="${bw}" height="${bh}" style="--l:${LIQ[p.fam]}"/>`).join('');
 const k=[...sv.children];capas=F.map((p,i)=>({fondo:k[i],frasco:k[i+F.length]}));
}
function pintar(p){ // p: posición entre lociones, 0 a 3
 capas.forEach((c,j)=>{const d=j-p,o=lim(1+Math.min(0,-d),0,1);
  c.fondo.style.display=o>0&&d>-1?'':'none';c.fondo.style.opacity=d<=0?1:o;
  c.frasco.style.display=Math.abs(d)<1?'':'none';c.frasco.setAttribute('transform',`translate(${(d*SW*.75).toFixed(1)} 0)`)});
 cerca=Math.round(p);const now=Math.abs(p-cerca)<.12?cerca:-1;
 if(now!==act){act=now;infos.forEach((e,j)=>e.classList.toggle('on',j===now))}
 navs.forEach((e,j)=>e.setAttribute('aria-current',j===cerca));$('#nav').style.setProperty('--i',F[cerca].ink);$('#nav').style.setProperty('--b',F[cerca].bg);sec.style.background=F[cerca].bg;
}
function scene(){
 if(movil())return pintar(mp);
 const pos=lim((scrollY-sec.offsetTop)/SH,0,F.length-1),i=Math.min(Math.floor(pos),F.length-2),f=lim((pos-i-.25)/.5,0,1);pintar(i+f*f*(3-2*f));
}
function ir(n){
 n=lim(n,0,F.length-1);if(!movil())return scrollTo({top:sec.offsetTop+n*SH+2});
 meta=n;cancelAnimationFrame(anim);
 (function paso(){mp+=(meta-mp)*(calm?1:.17);if(Math.abs(meta-mp)<.004)mp=meta;pintar(mp);tono();if(mp!==meta)anim=requestAnimationFrame(paso)})();
}
let dedo=null;
stage.addEventListener('pointerdown',e=>{if(movil()&&!e.target.closest('button'))dedo={x:e.clientX,p:mp,t:e.timeStamp}});
addEventListener('pointermove',e=>{if(!dedo)return;const dx=e.clientX-dedo.x;if(Math.abs(dx)<6&&!dedo.va)return;dedo.va=true;cancelAnimationFrame(anim);mp=lim(dedo.p-dx/(SW*.75),0,F.length-1);pintar(mp)});
const soltar=e=>{if(!dedo)return;const dx=e.clientX-dedo.x,d=dedo;dedo=null;if(d.va)ir(e.type==='pointerup'&&Math.abs(dx)>40?Math.round(d.p)-Math.sign(dx):Math.round(d.p))};
addEventListener('pointerup',soltar);addEventListener('pointercancel',soltar);
const hd=$('header');
function tono(){const y=scrollY+40,a=$('#inventario').offsetTop,b=$('#pedido').offsetTop;let c=y<sec.offsetTop+30||y>=a+30&&y<b+30;
 if(!c&&y>=sec.offsetTop+30&&y<a+30)c=F[cerca].ink==='#290907';hd.classList.toggle('claro',c)}
let vel=0,last=scrollY,sr=0;
function loop(){
 sr=0;const y=scrollY;vel=calm?0:vel*.82+lim((y-last)*.22,-26,26)*.18*2;last=y;if(Math.abs(vel)<.15)vel=0;
 document.documentElement.style.setProperty('--s',vel.toFixed(2));
 if(!movil())scene();
 tono();if(vel)sr=requestAnimationFrame(loop);
}
addEventListener('scroll',()=>{sr=sr||requestAnimationFrame(loop)},{passive:true});
addEventListener('resize',()=>{size();build();scene();tono()});
$('#nav').onclick=e=>{const b=e.target.closest('[data-go]');if(b)ir(+b.dataset.go)};
build();scene();tono();document.fonts.ready.then(()=>{build();scene()});

/* ---------- Inventario: búsqueda y filtros ---------- */
const fr=p=>`<svg viewBox="0 0 320 520" aria-hidden="true" style="--l:${LIQ[p.fam]}"><use href="#b${p.fr}" width="320" height="520"/></svg>`;
const step=(i,p)=>`<button data-q="${i}" data-d="-1" aria-label="Quitar ${nm(p)}">−</button><span class="num" data-i="${i}"></span><button data-q="${i}" data-d="1" aria-label="Agregar ${nm(p)}">+</button>`;
$('#grid').innerHTML=P.map((p,i)=>`<article class="card"><div class="fr">${fr(p)}${fr(p)}</div><div class="tx"><h3>${nm(p)}</h3><p>${p.fam}, ${p.para.toLowerCase()}</p></div><button data-q="${i}" data-d="1" aria-label="Agregar ${nm(p)} al pedido">Agregar</button><div class="qty" hidden>${step(i,p)}</div></article>`).join('');
const cards=[...$('#grid').children],sel={para:new Set,fam:new Set};
const uniq=k=>[...new Set(P.map(p=>p[k]))];
$('#filtros').innerHTML=[['para','Para'],['fam','Aroma']].map(([k,l])=>`<fieldset><legend>${l}</legend><div>${uniq(k).map(v=>`<button data-k="${k}" data-v="${v}" aria-pressed="false">${v}</button>`).join('')}</div></fieldset>`).join('');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const idx=P.map(p=>norm([nm(p),p.d,p.s,p.c,p.f,p.para,p.fam].join(' ')));
function filtrar(){
 const w=norm($('#buscar').value).split(/\s+/).filter(Boolean),nf=sel.para.size+sel.fam.size;let c=0;
 cards.forEach((e,i)=>{const p=P[i],ok=w.every(x=>/^\d+$/.test(x)?idx[i].split(' ').includes(x):idx[i].includes(x))&&['para','fam'].every(k=>!sel[k].size||sel[k].has(p[k]));e.hidden=!ok;c+=ok});
 $('#cuenta').textContent=c===P.length?`${c} lociones`:`${c} de ${P.length} lociones`;
 $('#vacio').hidden=c>0;$('#limpiar').hidden=!nf&&!w.length;$('#fbtn').textContent=nf?`Filtrar (${nf})`:'Filtrar';
}
$('#buscar').oninput=filtrar;
$('#buscar').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('#fbtn').onclick=()=>{const h=$('#filtros');h.hidden=!h.hidden;$('#fbtn').setAttribute('aria-expanded',!h.hidden)};
$('#filtros').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const s=sel[b.dataset.k],v=b.dataset.v,on=!s.has(v);on?s.add(v):s.delete(v);b.setAttribute('aria-pressed',on);filtrar()};
$('#limpiar').onclick=()=>{sel.para.clear();sel.fam.clear();$('#buscar').value='';document.querySelectorAll('#filtros [data-k]').forEach(b=>b.setAttribute('aria-pressed',false));filtrar();$('#buscar').focus({preventScroll:true})};
const irBuscar=()=>{$('#inventario').scrollIntoView();$('#buscar').focus({preventScroll:true})};
$('#irBuscar').onclick=e=>{e.preventDefault();irBuscar()};
addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();irBuscar()}});
filtrar();

/* ---------- Pedido ---------- */
let q=P.map(()=>0);try{const s=JSON.parse(localStorage.getItem('kaos'));if(Array.isArray(s)&&s.length===P.length)q=s.map(n=>lim(n|0,0,20))}catch{}
let listed='';
function order(){
 const t=q.reduce((a,b)=>a+b,0),n=$('#nombre').value.trim(),c=$('#ciudad').value.trim();
 const ids=P.map((p,i)=>i).filter(i=>q[i]),key=ids.join();$('#n').textContent=t;
 if(key!==listed||!t){listed=key;$('#lista').innerHTML=t?ids.map(i=>{const p=P[i];return `<li><div><h3>${nm(p)}</h3><p>${p.s}, ${p.c.toLowerCase()} y ${p.f.toLowerCase()}</p></div><div class="qty">${step(i,p)}</div></li>`}).join(''):'<li><p>Aún no has elegido ninguna.</p><a class="btn" href="#inventario">Ver lociones</a></li>'}
 document.querySelectorAll('.num').forEach(e=>e.textContent=q[e.dataset.i]);
 cards.forEach((e,i)=>{e.querySelector(':scope>button').hidden=q[i]>0;e.querySelector('.qty').hidden=!q[i]});
 const m=`Hola, Kaos.${n?` Soy ${n}`:''}${c?`${n?',':' Escribo'} de ${c}`:''}${n||c?'.':''} Quiero pedir:\n\n${P.map((p,i)=>q[i]?`${q[i]} × ${nm(p)}\n`:'').join('')}\n¿Me confirmas precio y envío?`;
 $('#msg').textContent=t?m:'Tu pedido está vacío. Agrega una loción y aquí se escribe solo el mensaje.';
 const a=$('#enviar');a.setAttribute('aria-disabled',!t);t?a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`:a.removeAttribute('href');
 try{localStorage.setItem('kaos',JSON.stringify(q))}catch{}
}
const add=(i,d,b)=>{q[i]=lim(q[i]+d,0,20);order();if(b){b.textContent=`En tu pedido: ${q[i]}`;clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='Agregar al pedido',1600)}};
$('#lista').onclick=$('#grid').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const card=b.closest('.card');add(+b.dataset.q,+b.dataset.d);if(card&&!b.offsetParent)[...card.querySelectorAll('button')].filter(x=>x.offsetParent).pop().focus()};
$('#infos').onclick=e=>{const b=e.target.closest('[data-add]');if(b)add(+b.dataset.add,1,b)};
$('#nombre').oninput=$('#ciudad').oninput=order;
order();
}
