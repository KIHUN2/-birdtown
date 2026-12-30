/*! 버드 킹 (Bird King) © 2026. All rights reserved. 쓰인 공개 소프트웨어: three.js (MIT) */
(()=>{const Vt=globalThis,X=Math.hypot,I=(n,f,w)=>Math.max(f,Math.min(w,n)),x=(n,f)=>n+Math.random()*(f-n),C=(n,f,w)=>n+(f-n)*w,v=(n,f,w)=>(w=I((w-n)/(f-n),0,1),w*w*(3-2*w));Vt.__SEAX=n=>{const{T:f,scene:w,cam:A,pos:a,me:R,crew:it,keys:Gt,wave:T,P:ne}=n,$e=new f.V3(0,1,0),g=new f.V3,nt=new f.V3,_=new f.M4,oe=new f.Q,ae=new f.Euler(0,0,0,"YXZ"),re=new f.V3,D=n.coarse,St=R.g.scale.x;let z=null,Yt=null,Rt=null,Kt=null;const we=()=>{if(z){z.state==="suspended"&&z.resume();return}try{z=new(Vt.AudioContext||Vt.webkitAudioContext);const t=z.sampleRate*4,s=z.createBuffer(1,t,z.sampleRate),l=s.getChannelData(0);let c=0,p=0;for(let u=0;u<t;u++){const e=Math.random()*2-1;c=.985*c+e*.12,p=.9*p+e*.25,l[u]=(c+p*.5)*.7}for(let u=0;u<4e3;u++)l[u]=l[u]*u/4e3+l[t-4e3+u]*(1-u/4e3);Yt=s;const h=(u,e,i)=>{const o=z.createBufferSource(),r=z.createBiquadFilter(),y=z.createGain();return o.buffer=Yt,o.loop=!0,r.type="lowpass",r.frequency.value=u,r.Q.value=e,y.gain.value=i,o.connect(r),r.connect(y),y.connect(z.destination),o.start(0,Math.random()*3),{k:r,v:y}};Rt=h(520,.3,.1),Kt=h(900,.8,0)}catch{z=null}};for(const t of["pointerdown","keydown","touchend"])addEventListener(t,we,{passive:!0});const qt=()=>Vt.__MUTE,$=(t,s,l,c,p=.7,h="bandpass",u=0)=>{if(!z||qt())return;const e=z.createBufferSource(),i=z.createBiquadFilter(),o=z.createGain(),r=z.currentTime+u;e.buffer=Yt,i.type=h,i.Q.value=p,i.frequency.setValueAtTime(s,r),i.frequency.exponentialRampToValueAtTime(Math.max(30,l),r+t),o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(c,r+Math.min(.03,t*.2)),o.gain.exponentialRampToValueAtTime(1e-4,r+t),e.connect(i),i.connect(o),o.connect(z.destination),e.start(r,Math.random()*2,t+.05)},ot=(t,s,l="sine",c=0,p=900)=>{if(!z||qt())return;const h=z.createOscillator(),u=z.createBiquadFilter(),e=z.createGain(),i=z.currentTime+c,o=t[t.length-1][0];h.type=l,u.type="lowpass",u.frequency.value=p,t.forEach(([r,y],m)=>m?h.frequency.exponentialRampToValueAtTime(y,i+r):h.frequency.setValueAtTime(y,i+r)),e.gain.setValueAtTime(0,i),e.gain.linearRampToValueAtTime(s,i+o*.2),e.gain.linearRampToValueAtTime(s*.7,i+o*.7),e.gain.linearRampToValueAtTime(0,i+o),h.connect(u),u.connect(e),e.connect(z.destination),h.start(i),h.stop(i+o+.05)},k={splash:(t=.4)=>{$(.7,1500,300,t,.4),$(1.1,500,120,t*.8,.4,"lowpass",.04)},plop:()=>{$(.18,900,400,.22)},cry:(t=.12)=>{for(let s=0;s<3;s++)ot([[0,760],[.09,1180],[.26,820]],t,"sawtooth",s*.3,1900)},hit:()=>{$(.14,420,120,.5,.6,"lowpass"),$(.1,2600,1200,.12)},whale:()=>{ot([[0,130],[1.2,210],[2.4,170],[3.4,90]],.16,"triangle",0,420),ot([[0,262],[1.2,415],[2.4,345],[3.4,182]],.05,"sine",.04,800)},blow:()=>$(1.5,700,1500,.4,.5),thunder:()=>{$(3.4,240,40,.95,.3,"lowpass"),$(.5,900,200,.3,.5,"lowpass")},click:()=>{for(let t=0;t<6;t++)$(.03,5200,4800,.12,3,"bandpass",t*.05)}},at=(t,s,l,c)=>{const p=[],h=[],u=[],e=new f.Color;for(let o=0;o<=t;o++)for(let r=0;r<=s;r++){const y=o/t,m=r/s*6.28318,q=l(y,m);p.push(q[0],q[1],q[2]);const B=c(y,m,q);e.set(B[0]).lerp(new f.Color(B[1]),I(B[2],0,1)),h.push(e.r,e.g,e.b)}for(let o=0;o<t;o++)for(let r=0;r<s;r++){const y=o*(s+1)+r,m=y+s+1;u.push(y,m,y+1,m,m+1,y+1)}const i=new f.Geo;return i.setAttribute("position",new f.Attr(p,3)),i.setAttribute("color",new f.Attr(h,3)),i.setIndex(u),i.computeVertexNormals(),i},rt=(t=.35,s=.05)=>new f.Std({vertexColors:!0,roughness:t,metalness:s,side:f.Dbl}),V=(t,s,l,c,p)=>{const h=new f.Mesh(s,l);return h.castShadow=!0,c&&h.position.set(...c),p&&h.rotation.set(...p),t.add(h),h},N=(t,s,l,c,p,h,u=0)=>at(26,20,(e,i)=>{const o=s*Math.pow(Math.sin(Math.PI*Math.pow(C(.1,1,e),.72)),.7)*(1-e*.25);return[e*t,Math.sin(i)*l*(1-e*.85)*(o/s+.1)+u*e*e,Math.cos(i)*o*.5+c*e*e]},(e,i)=>[p,h,Math.sin(i)<0?.9:.1]),me=()=>{const t=new f.Group,s=13.5,l=rt(.5),c=i=>1.75*Math.pow(Math.sin(Math.PI*Math.pow(I(i,0,1),.66)*.965+.025),.7)*(1-.22*v(.45,1,i)),p=at(90,56,(i,o)=>{const r=Math.max(.02,c(i)),y=(i-.42)*s,m=Math.sin(o),q=m<0?1+.2*v(.5,.16,i)*v(0,.1,i):1,B=m<-.2&&i<.56?1-.035*Math.abs(Math.sin(o*17))*v(.56,.4,i):1;return[Math.cos(o)*r*(i>.7?1-.35*v(.7,1,i):1),m*r*.92*q*B+.35*v(.6,1,i),y*1]},(i,o)=>{const r=Math.sin(o),y=Math.sin(i*71+o*9)*.06,m=Math.max(0,Math.sin(i*53+o*5)*Math.sin(i*31-o*7)*Math.sin(o*11+i*17)-.35);return r>-.2?["#4c5964","#aab5b8",m*1.4+v(.5,1,r)*.12]:["#4c5964","#cfd6d8",i<.6?v(-.22,-.52,r+y)*.92-(r<-.3&&Math.abs(Math.sin(o*17))<.3?.25:0):v(-.75,-.98,r)*.4]});V(t,p,l),V(t,N(.62,1.5,.16,.7,"#4c5964","#4c5964"),l,[0,1.12,2.6],[0,0,Math.PI/2]);const h=rt(.6);for(let i=0;i<16;i++){const o=.05+i%8*.025,r=i<8?1:-1,y=new f.Mesh(new f.Sphere(.07,14,10),new f.Std({color:"#3a4650",roughness:.6}));y.position.set(r*c(o)*.55,c(o)*.74,(o-.42)*s),t.add(y)}const u=[];for(const i of[1,-1]){const o=new f.Group;o.position.set(i*1.15,-.55,-1.9);const r=V(o,N(4.6,1.25,.16,1.5,"#4c5964","#e4e8e8",-.5),l);i<0&&(r.scale.x=-1),t.add(o),u.push(o),V(t,new f.Sphere(.09,18,14),new f.Std({color:"#0c0e10",roughness:.12}),[i*1.18,-.12,-3.95])}const e=new f.Group;e.position.set(0,.35,s*.565);for(const i of[1,-1]){const o=V(e,N(2.7,1.9,.13,1.25,"#4c5964","#c9d0d2"),l,[0,0,0]);i<0&&(o.scale.x=-1)}return t.add(e),t.userData={F:u,tl:e},t.rotation.order="YXZ",t},ge=(t,s,l,c=1)=>{const p=new f.Group,h=rt(.22,.08),u=o=>.24*c*Math.pow(Math.sin(Math.PI*Math.pow(I(o,0,1),.66)*.98+.02),.86),e=c<1.2;V(p,at(56,32,(o,r)=>{const y=e&&o<.13,m=y?C(.018,.055,o/.13):Math.max(.008,u(e?(o-.06)/.94:o));return[Math.cos(r)*m*(1-.4*v(.7,1,o)),Math.sin(r)*m*1.04+(y?-.035:0)+.05*v(.7,1,o),(o-.45)*t]},(o,r)=>[s,l,v(.05,-.42,Math.sin(r)+Math.sin(o*9)*.12)*(o<.82?1:.3)]),h),V(p,N(.42*c,.46*c,.03*c,.26*c,s,s),h,[0,.2*c,0],[0,0,Math.PI/2]);for(const o of[1,-1]){const r=V(p,N(.42*c,.19*c,.025,.2*c,s,s,-.1),h,[o*.17*c,-.1*c,-.42*t*.5]);o<0&&(r.scale.x=-1),V(p,new f.Sphere(.018*c,12,10),new f.Std({color:"#0b0d10",roughness:.1}),[o*.155*c,.03,-.34*t])}const i=new f.Group;i.position.set(0,.05,t*.545);for(const o of[1,-1]){const r=V(i,N(.4*c,.27*c,.02,.2*c,s,s),h);o<0&&(r.scale.x=-1)}return p.add(i),p.userData={tl:i},p.rotation.order="YXZ",p},de=()=>{const t=new f.Group,s=4.2,l=rt(.45),c=h=>.5*Math.pow(Math.sin(Math.PI*Math.pow(I(h,0,1),.7)*.985+.02),.9);V(t,at(60,34,(h,u)=>{const e=Math.max(.02,c(h));return[Math.cos(u)*e*(1-.45*v(.7,1,h)),Math.sin(u)*e*.95-.06*v(.2,0,h),(h-.42)*s]},(h,u)=>["#51606b","#e3e6e4",v(-.05,-.25,Math.sin(u)+Math.sin(h*40)*.03)]),l),V(t,N(.95,.95,.05,.62,"#4a5862","#4a5862"),l,[0,.4,-.25],[0,0,Math.PI/2]);for(const h of[1,-1]){const u=V(t,N(1.15,.55,.05,.6,"#4a5862","#d9dddb",-.35),l,[h*.34,-.18,-.75]);h<0&&(u.scale.x=-1),V(t,new f.Sphere(.04,14,10),new f.Std({color:"#050607",roughness:.1}),[h*.27,.06,-1.42])}const p=new f.Group;return p.position.set(0,.02,s*.56),V(p,N(1.05,.5,.04,.55,"#4a5862","#4a5862"),l,[0,0,0],[0,0,1.25]),V(p,N(.62,.36,.04,.3,"#4a5862","#4a5862"),l,[0,0,0],[0,0,-1.2]),t.add(p),t.userData={tl:p},t.rotation.order="YXZ",t},be=at(24,16,(t,s)=>{const l=t<.8,c=l?.052*Math.pow(Math.sin(Math.PI*Math.pow(t/.8,.7)*.96+.04),.8):.004,p=l?c*1.55:C(.012,.075,(t-.8)/.2);return[Math.cos(s)*c,Math.sin(s)*p,(t-.45)*.42]},(t,s)=>["#2f5470","#e8eef0",v(.35,-.1,Math.sin(s))]),ze=at(30,20,(t,s)=>{const l=t<.82,c=l?.13*Math.pow(Math.sin(Math.PI*Math.pow(t/.82,.66)*.97+.03),.85):.008,p=l?c*1.35:C(.03,.22,(t-.82)/.18);return[Math.cos(s)*c,Math.sin(s)*p,(t-.45)*1.15]},(t,s)=>["#25506b","#f0efe6",Math.abs(Math.sin(s)-.12)<.13?0:v(.2,-.1,Math.sin(s))]),Dt=D?160:420,Lt=[],Bt=new f.Inst(new f.Sphere(.05,10,8),new f.Std({color:"#f4fbff",roughness:.1,transparent:!0,opacity:.85}),Dt);Bt.frustumCulled=!1,w.add(Bt);let ce=0;for(let t=0;t<Dt;t++)Lt.push({t:9,T:1,x:0,y:-99,z:0,a:0,b:0,c:0,s:1,g:9});const Q=(t,s,l,c,p,h=1,u=9.8)=>{for(let e=0;e<c;e++){const i=Lt[ce=(ce+1)%Dt],o=x(0,6.28),r=x(.1,1)*p*.55;Object.assign(i,{t:0,T:x(.6,1.3),x:t+Math.cos(o)*r*.15,y:s,z:l+Math.sin(o)*r*.15,a:Math.cos(o)*r,b:x(.5,1)*p,c:Math.sin(o)*r,s:x(.5,1.6)*h,g:u})}},Ft=[],ve=new f.Plane(2,2).rotateX(-Math.PI/2),Se=n.tex(128,128,t=>{const s=t.createRadialGradient(64,64,30,64,64,62);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.6,"rgba(255,255,255,.75)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,128,128)});for(let t=0;t<14;t++){const s=new f.Mesh(ve,new f.Basic({map:Se,transparent:!0,depthWrite:!1,opacity:0}));s.visible=!1,w.add(s),Ft.push({m:s,t:9})}let le=0;const fe=(t,s,l)=>{const c=Ft[le=(le+1)%Ft.length];c.t=0,c.s=l,c.m.visible=!0,c.m.position.set(t,T(t,s)+.06,s)},Y=(t,s=1)=>{Q(t.x,T(t.x,t.z)+.1,t.z,Math.round(26*s),3.6*Math.sqrt(s),.8+s*.3),fe(t.x,t.z,1.2+s),k.splash(.25+.16*s)},ct={c:w.fog.color.clone(),n:w.fog.near,f:w.fog.far},Xt=new f.Color("#0f5c73"),ke=new f.Color("#06283a"),Jt=n.sun.intensity;let d=0;const Te=w.userData.sea,Ae=n.waves.map(([t,s,l,c])=>`sin(p.x*${t.toFixed(4)}+p.z*${s.toFixed(4)}+t*${l.toFixed(3)})*${c.toFixed(3)}`).join("+"),lt=new f.Mesh(new f.Plane(150,150,90,90).rotateX(-Math.PI/2),new f.Shader({side:f.Dbl,fog:!1,uniforms:{t:n.U.t,o:{value:new f.V3},c:n.U.c,fc:{value:new f.V3}},vertexShader:`uniform float t; uniform vec3 o; varying vec3 w; void main(){ vec3 p = position + vec3(o.x, 0., o.z); p.y = ${Ae}; w = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float t; uniform vec3 c, fc; varying vec3 w; float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); } void main(){ vec3 V = normalize(w - c); vec2 p = w.xz; float n = vn(p * 1.1 + t * .6) * .6 + vn(p * 2.7 - t * .8) * .4; float up = clamp(V.y + (n - .5) * .32, 0., 1.); float win = smoothstep(.58, .80, up); vec3 col = mix(vec3(.02, .22, .30), vec3(.62, .90, .98), win); col += vec3(.7, .9, .9) * pow(smoothstep(.45, .95, n), 3.) * (.25 + win * .7); float d = length(w - c); gl_FragColor = vec4(col, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, smoothstep(8., 58., d)); }`}));lt.visible=!1,lt.frustumCulled=!1,w.add(lt);const kt=new f.Group,Ce=n.tex(64,256,(t,s,l)=>{for(let c=0;c<s;c++){const p=Math.pow(Math.sin(c/(s-1)*Math.PI),2),h=t.createLinearGradient(0,0,0,l);h.addColorStop(0,`rgba(255,255,255,${p*.8})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(c,0,1,l)}});for(let t=0;t<16;t++){const s=new f.Mesh(new f.Plane(x(.8,2.6),22),new f.Basic({map:Ce,transparent:!0,depthWrite:!1,opacity:.16,side:f.Dbl,fog:!1,color:"#bff3ff"}));s.material.blending=2,s.userData={a:x(0,6.28),r:x(4,26),k:x(.2,.6)},kt.add(s)}kt.visible=!1,w.add(kt);const jt=D?90:240,ft=new f.Inst(new f.Sphere(.018,8,6),new f.Basic({color:"#cfeef2",transparent:!0,opacity:.55}),jt),Pe=Array.from({length:jt},()=>[x(-14,14),x(-9,9),x(-14,14),x(.4,1.6)]);ft.frustumCulled=!1,ft.visible=!1,w.add(ft);const ht=t=>{d=t,lt.visible=kt.visible=ft.visible=t,Te.visible=!t,n.sky.visible=!t;const s=w.fog;t?(s.color.copy(Xt),s.near=1,s.far=44,w.background=Xt,n.sun.intensity=Jt*.55):(s.color.copy(ct.c),s.near=ct.n,s.far=ct.f,w.background=null,n.sun.intensity=Jt)},_t=D?70:170,pt=new f.Inst(be,rt(.18,.35),_t),Ie=Array.from({length:_t},(t,s)=>({a:x(0,6.28),r:x(1,5.5),y:x(-1,1),v:x(.5,1.1),k:x(.8,1.35),off:0})),ut=new f.Mesh(ze,rt(.2,.3));pt.frustumCulled=!1,w.add(pt,ut);const Mt=[];for(let t=170,s=0;t<ne-120;t+=x(210,300),s++)Mt.push({x:x(-55,55),z:-t,n:0,big:s%2,a:x(0,6)});const Ot=new f.Mesh(new f.Plane(22,22).rotateX(-Math.PI/2),new f.Basic({map:n.tex(256,256,t=>{const s=t.createRadialGradient(128,128,10,128,128,126);s.addColorStop(0,"rgba(6,34,48,.85)"),s.addColorStop(.6,"rgba(8,44,60,.5)"),s.addColorStop(1,"rgba(10,60,80,0)"),t.fillStyle=s,t.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1}));w.add(Ot);const Ve=Array.from({length:D?3:5},()=>{const t=n.bird("gull",.48);return t.fly(!0),t});let b=Mt[0],Ht=1;const Ge=()=>{let t=null,s=1e9;for(const l of Mt){if(l.n>11)continue;const c=X(l.x-a.x,l.z-a.z)+(l.z>a.z+30?200:0);c<s&&(s=c,t=l)}return t||Mt[Mt.length-1]},K=me();K.visible=!1,w.add(K);const G={on:0,x:0,y:-9,z:0,a:0,pit:0,st:"",t:0,blow:3},Et=Array.from({length:D?3:5},(t,s)=>{const l=ge(2.4,"#4c5c69","#dfe6e6");return l.visible=!1,w.add(l),{g:l,t:s*.5,s:s%2?1:-1,r:2.6+s*1.3,w:0}});let j=0,Ne=0;const W=de();W.visible=!1,w.add(W);const yt={on:0,t:0,a:0,r:20};let xt=0;const H=[],Re=()=>{const t=n.bird("gull",.6749999999999999);return t.g.traverse(s=>{if(!s.isMesh)return;s.geometry=s.geometry.clone();const l=s.geometry.attributes.color,c=new Float32Array(l.count*3);for(let p=0;p<l.count;p++)c[p*3]=l.getX(p)*.15+.012,c[p*3+1]=l.getY(p)*.11+.008,c[p*3+2]=l.getZ(p)*.075+.006;s.geometry.setAttribute("color",new f.Attr(c,3))}),t.fly(!0),t};let We=0,Tt=0;const Ut=D?220:620,E=new f.Inst(new f.Cyl(.008,.008,1,5),new f.Basic({color:"#cfdbe4",transparent:!0,opacity:.42}),Ut),qe=Array.from({length:Ut},()=>[x(-22,22),x(-14,16),x(-26,26),x(.8,1.3)]);E.frustumCulled=!1,E.visible=!1,w.add(E);let S=0,wt=0,tt=0,he=5,At=0,F=null;const et=new f.Mesh(new f.Cyl(.5,.5,60,28,1,!0),new f.Basic({color:"#ffb35e",transparent:!0,opacity:.34,side:f.Dbl,depthWrite:!1,fog:!1}));et.visible=!1,w.add(et);const Ze=n.fish,O={fish:0,saved:0,lost:0,whale:0,skua:0},U=[[70,()=>n.hint(D?"갈매기가 맴도는 곳에 물고기 떼가 있어요. 위에서 내리꽂아 봐요":"갈매기가 맴도는 곳에 물고기 떼가 있어요. 위에서 C를 눌러 내리꽂아요",7)],[640,()=>{j=46,Et.forEach(t=>t.g.visible=!0),k.click(),n.hint("돌고래들이 나란히 헤엄쳐요. 곁에서 낮게 날면 힘이 솟아요",6)}],[1080,()=>{for(let t=0;t<3;t++){const s=H[t]||(H[t]=Re());s.g.visible=!0,s.g.position.set(a.x+x(-20,20),a.y+14,a.z+30),s.hp=2,s.cd=2+t*1.3,s.st=0}k.cry(.16),n.hint(D?"도둑갈매기예요! 다가올 때 쪼거나, 물속으로 숨어요":"도둑갈매기예요! 다가올 때 C로 쪼거나, 물속으로 숨어요",7)}],[1560,()=>{Object.assign(G,{on:1,st:"far",t:0,x:I(a.x+26,-120,120),z:a.z-130,y:-7,a:0}),K.visible=!0,k.whale(),n.hint("어디선가 낮고 긴 노래가 들려요…",5)}],[2230,()=>{G.st!=="ride"?(wt=1,n.hint("먹구름이 몰려와요. 바람에 밀리지 않게 버텨요",6),k.thunder()):U.unshift([2500,U.S])}],[2430,()=>{wt&&it.length&&pe()}],[2920,()=>{wt=0,n.hint("구름이 걷혀요. 저 멀리 육지 냄새가 나요",6)}]];U.S=()=>{wt=1,n.hint("먹구름이 몰려와요. 바람에 밀리지 않게 버텨요",6),k.thunder()};const pe=()=>{const t=it.filter(s=>!s.out).pop();t&&(t.out=1,F={b:t,x:I(a.x+(Math.random()<.5?-1:1)*x(22,34),-160,160),z:a.z-x(24,40),y:a.y+2,vy:2,t:38,in:0},k.cry(.14),n.hint("번개에 놀란 막내 대원이 바다로 떨어졌어요! 빛기둥 아래로 가서 건져요",8),et.visible=!0)};let M="air",$t=0,L=9,mt=6,gt=null,Ct=new f.V3,dt=new f.V3,Nt=0,Pt=0,te={};const J=(t,s,l=5)=>{te[t]||(te[t]=1,n.hint(s,l))},ue=t=>{M="plunge",gt=t,k.cry(.05),$(.6,500,1700,.22)},Wt=(t=1)=>{Y(a,t),M="under",L=9.5,mt=Math.max(8,n.speed*.7),ht(!0),R.fly(!0),J("under",D?"물속이에요. 물고기를 쫓아가 물어요. 날갯짓을 누르면 물 위로 올라가요":"물속이에요. 방향키로 물고기를 쫓아가 물어요. Space로 물 위로 올라가요",7)},De=t=>{Y(a,.8),ht(!1),t?(M="air",a.y=T(a.x,a.z)+1.2,n.speed=12,n.pitch=.5):(M="swim",J("swim",D?"물에 떠서 쉬어요. 날갯짓을 누르면 날아올라요. 너무 오래 있으면 상어가 와요":"물에 떠서 쉬어요. ↑로 헤엄치고 Space로 날아올라요. 너무 오래 있으면 상어가 와요",7))},Zt=(t,s)=>{n.fish+=t,O.fish+=t,n.st+=4*t,k.plop(),n.beep(700,1300,.1,.03),(t>1||s)&&n.hint(s?`커다란 방어를 물었어요! 물고기 +${t}`:`물고기를 ${t}마리 낚았어요!`,3)},Be=(t,s,l,c,p)=>{const h=T(a.x,a.z);if(M==="air")return Nt=0,n.yaw=Math.atan2(Math.sin(n.yaw),Math.cos(n.yaw)),!s&&!yt.on&&(n.yaw+=I(-n.yaw*.8,-1.1,1.1)*t*(Math.abs(n.yaw)>1?1:.35)),Math.abs(n.yaw)>2&&a.z>-ne&&J("back","육지는 반대쪽이에요",3),Gt.ArrowDown||Gt.KeyS||n.joy.y>.5?Pt=a.y<h+1.2?Pt+t:0:Pt=0,Pt>.9&&!c&&(M="swim",n.pitch=0,Y(a,.4),Pt=0,J("swim",D?"물에 내려앉았어요. 날갯짓으로 날아오르고, 아래로 끌면 잠수해요":"물에 내려앉았어요. Space로 날아오르고, ↓를 누르면 잠수해요",6)),!1;if(n.rest=0,M==="plunge"){g.set(gt.x-a.x,h-1.5-a.y,gt.z-a.z);const u=X(g.x,g.z);if(n.yaw+=Math.atan2(Math.sin(Math.atan2(-g.x,-g.z)-n.yaw),Math.cos(Math.atan2(-g.x,-g.z)-n.yaw))*Math.min(1,t*9),n.pitch+=(-Math.atan2(-g.y,Math.max(.5,u))-n.pitch)*Math.min(1,t*8),n.speed+=(27-n.speed)*Math.min(1,t*2.4),g.normalize(),a.addScaledVector(g,n.speed*t),a.y<h+.3){const e=gt.s?(gt.h>9?3:2)+(Math.random()<.4?1:0):0;Wt(1.5),e&&(gt.s.n+=e,Zt(e))}return!0}if(M==="under"){n.yaw-=s*1.9*t,n.pitch+=(I(l*.95+(c?.9:0),-1,1.1)-n.pitch)*Math.min(1,t*4),mt+=((L<0?5:6.8)-mt)*Math.min(1,t*1.4);const u=Math.cos(n.pitch);return a.x-=Math.sin(n.yaw)*u*mt*t,a.z-=Math.cos(n.yaw)*u*mt*t,a.y+=(Math.sin(n.pitch)*mt+(c?2.4:0)+(L<0?3.5:0))*t,a.y=Math.max(a.y,h-13),L-=t,L<0?n.st-=t*12:n.st-=t*.6,L<2.5&&J("br"+(L<0?1:0),"숨이 차요! 물 위로 올라가요",3),a.y>h-.25&&n.pitch>-.1&&De(c||n.pitch>.55),a.x=I(a.x,-420,420),!0}if(M==="swim"){n.yaw-=s*1.5*t;const u=l>0?3.8:s?1.4:.5;return n.speed+=(u-n.speed)*Math.min(1,t*2),a.x-=Math.sin(n.yaw)*n.speed*t,a.z-=Math.cos(n.yaw)*n.speed*t,a.y=T(a.x,a.z)+.3*St,n.pitch=(T(a.x-Math.sin(n.yaw),a.z-Math.cos(n.yaw))-T(a.x,a.z))*.5,n.st+=t*(S>.5?7:13),c&&$t&&n.st<30?J("tired"+($t=2),"날개가 무거워요. 조금만 더 쉬어요",3):c?($t=0,M="air",a.y+=.7,n.speed=11,n.pitch=.5,R.fly(!0),Y(a,.5)):(Gt.ShiftLeft||Gt.ShiftRight||l<-.6)&&(a.y=h-.6,n.pitch=-.7,Wt(.5)),!0}if(M==="ride"){n.st+=t*14;const u=G;return a.set(u.x,u.y+1.42+.468*St,u.z-1.2),n.yaw=u.a,n.pitch=0,n.speed=0,c&&!n.talking&&u.t>1&&ee(),!0}return!1},ee=()=>{M="air",R.fly(!0),a.y+=1.5,n.pitch=.45,n.speed=13,G.st==="ride"&&(G.st="bye",G.t=0)},Fe=(t,s)=>M!=="air"?!0:n.st<=0?(M="swim",$t=1,n.pitch=0,Y(a,.4),n.hint("지쳐서 물에 떠 있어요. 힘이 차면 날아올라요. 상어를 조심해요",5),!0):t<-.3&&s>11?(Wt(1),!0):!1,Xe=()=>M==="air"&&X(b.x-a.x,b.z-a.z)<26&&a.y>3&&b.n<12,Me=()=>H.find(t=>t.g.visible&&t.hp>0&&t.g.position.distanceTo(a)<5.5),_e=()=>G.st==="up"&&M!=="ride"&&!d&&X(G.x-a.x,G.z-a.z)<24,ye=()=>M==="ride"?"":F&&F.in&&X(F.x-a.x,F.z-a.z)<5&&a.y<7?"건져 올리기":Me()&&M==="air"?"쪼기":_e()?"고래 등에 내려앉기":Xe()?"내리꽂기":"",Oe=()=>{const t=ye();if(t==="건져 올리기")se();else if(t==="쪼기"){if(Tt>0)return;Tt=.5;const s=Me();if(s.hp--,k.hit(),Q(s.g.position.x,s.g.position.y,s.g.position.z,10,2.2,.7,3),s.cd=2.6,s.st=0,s.kx=(s.g.position.x-a.x)*3,s.kz=(s.g.position.z-a.z)*3,s.hp<=0){s.gone=1,O.skua++;const l=H.filter(c=>c.hp>0).length;n.fish+=1,n.hint(l?"한 마리를 쫓아냈어요! 떨어뜨린 물고기를 챙겼어요":"도둑갈매기를 모두 쫓아냈어요!",3)}}else t==="고래 등에 내려앉기"?(M="ride",G.st="ride",G.t=0,R.fly(!1),k.plop(),setTimeout(xe,1500),n.hint(D?"고래 등에서 쉬어요. 날갯짓을 누르면 날아올라요":"고래 등에서 쉬어요. Space로 날아올라요",6)):t==="내리꽂기"&&ue({x:b.x,z:b.z,s:b,h:a.y})},se=()=>{const t=F;t&&(F=null,et.visible=!1,t.b.out=0,t.b.g.position.copy(a),t.b.g.rotation.set(0,0,0),O.saved++,n.st+=15,n.beep(880,1320,.18,.03),n.hint("막내 대원을 건져 올렸어요! 젖은 날개로 대장 곁에 꼭 붙어 날아요",6))},xe=()=>{if(M!=="ride")return;O.whale=1;const t={d:{n:"늙은 혹등고래",ship:"백 번째 겨울을 나는 중"}};n.talk(t,"작은 왕이구나. 네 할머니의 할머니가 날아가는 것도 보았단다. 바다는 왕을 몰라보지만, 지친 새는 알아보지. 무엇을 도와줄까?",[["노래를 들려주세요",()=>{k.whale(),setTimeout(k.whale,3600),n.st=100,O.song=1,n.hint("바다가 통째로 울려요. 온몸의 힘이 돌아왔어요",6)}],["물고기를 몰아 주실 수 있나요?",()=>{k.click();for(let s=0;s<5;s++)setTimeout(()=>{Q(G.x+x(-6,6),.3,G.z-x(4,10),12,5),Zt(1)},500+s*420)}],["폭풍을 피하는 길을 알려 주세요",()=>{U.S=()=>{};for(let s=U.length-1;s>=0;s--)U[s][0]>=2200&&U.splice(s,1);O.path=1,n.hint("“해를 왼쪽 날개에 두고 가렴. 구름은 네 뒤로 지나갈 게다.”",7)}]])},Ue=t=>{const s=-a.z;for(;U.length&&s>U[0][0];)U.shift()[1]();if(Tt-=t,M==="air"&&S>.05){At+=(Math.sin(n.time*.7)*.6+Math.sin(n.time*1.9+2)*.5-At)*t*1.5;const l=v(12,3,a.y-T(a.x,a.z));a.x+=At*S*t*C(7.5,2.6,l),a.y+=Math.sin(n.time*2.7)*S*t*C(2.2,.5,l),n.st-=S*t*C(1.7,.2,l)}n.ship&&(M="air",d&&ht(!1))},bt=t=>{const s=n.time,l=T(a.x,a.z);for(let e=0;e<Dt;e++){const i=Lt[e];if(i.t<i.T){i.t+=t,i.b-=i.g*t,i.x+=i.a*t,i.y+=i.b*t,i.z+=i.c*t;const o=i.s*(1-i.t/i.T*.7);_.makeScale(o,o,o).setPosition(i.x,i.y,i.z)}else _.makeScale(0,0,0);Bt.setMatrixAt(e,_)}Bt.instanceMatrix.needsUpdate=!0;for(const e of Ft)if(e.t<1.6){e.t+=t;const i=e.s*(.4+e.t*2.2);e.m.scale.set(i,1,i),e.m.material.opacity=.7*(1-e.t/1.6),e.t>=1.6&&(e.m.visible=!1)}M!=="under"&&M!=="plunge"&&(b=Ge());const c=Math.min(-3.4,l-3.4),p=Math.max(12,_t*(1-b.n/14));if(Ot.visible=!d&&b.n<12,Ot.position.set(b.x,.25+T(b.x,b.z)*.6,b.z),Ot.rotation.y=s*.1,pt.visible=X(b.x-a.x,b.z-a.z)<120,pt.visible){for(let e=0;e<_t;e++){const i=Ie[e];i.off>0&&(i.off-=t);const o=i.a+s*i.v*.55,r=Math.sin(s*.6+i.a*3),y=i.r*(1+.15*r),m=b.x+Math.cos(o)*y,q=b.z+Math.sin(o)*y,B=!d&&e%9===0?Math.max(0,Math.sin(s*1.7+e)):0;let Z=c+i.y*1.9+Math.sin(s+i.a)*.3,st=m,zt=q;if(d){const P=m-a.x,Qt=Z-a.y,It=q-a.z,vt=X(P,Qt,It);if(vt<3.2&&vt>.01){const ie=(3.2-vt)*.42;st+=P/vt*ie,Z+=Qt/vt*ie*.6,zt+=It/vt*ie}!i.off&&X(st-a.x+Math.sin(n.yaw)*.4,Z-a.y,zt-a.z+Math.cos(n.yaw)*.4)<.95&&(i.off=14,b.n++,Zt(1))}else B>0&&(Z=C(Z,T(m,q)+B*1.3-.5,v(0,.3,B)));i.off>0||e>p?_.makeScale(0,0,0):(ae.set(d?Math.sin(s*2+e)*.1:B?Math.cos(s*1.7+e)*.9:0,-o+Math.PI+Math.sin(s*9+e*2)*.16,0),_.compose(g.set(st,Z,zt),oe.setFromEuler(ae),re.setScalar(i.k*1.25))),pt.setMatrixAt(e,_)}pt.instanceMatrix.needsUpdate=!0}if(ut.visible=d&&b.big&&Ht,ut.visible){const e=s*.7,i=6.4+Math.sin(s*.4)*1.6;ut.position.set(b.x+Math.cos(e)*i,c-1.2+Math.sin(s*.5)*1.4,b.z+Math.sin(e)*i),ut.rotation.set(0,-e+Math.PI+Math.sin(s*7)*.1,0),ut.position.distanceTo(a)<1.5&&(Ht=0,b.big=0,n.st-=8,Zt(3,1),setTimeout(()=>Ht=1,9e3))}if(Ve.forEach((e,i)=>{e.g.visible=!d&&b.n<12;const o=s*.55+i*1.3,r=6+i*1.4,y=8+Math.sin(s*.8+i*2)*2.4+i,m=e.g.position;g.set(b.x+Math.cos(o)*r,y,b.z+Math.sin(o)*r),X(m.x-g.x,m.z-g.z)>60?m.copy(g):m.lerp(g,Math.min(1,t*2)),e.g.rotation.set(0,-o+Math.PI,.35),e.flap(t,6+i,.35)}),j>0){j-=t;let e=99;Et.forEach((i,o)=>{i.t+=t*.75;const r=i.t%1.9/1.9,y=Math.sin(r*Math.PI*2),m=Math.max(9,n.speed)+(i.t<3?6:0),q=-Math.sin(n.yaw),B=-Math.cos(n.yaw),Z=a.x+Math.cos(n.yaw)*i.s*i.r+q*(4+o*1.6),st=a.z-Math.sin(n.yaw)*i.s*i.r+B*(4+o*1.6),zt=T(Z,st)-.5+y*1.75,P=i.g;i.i||(i.i=1,P.position.set(Z-q*40,-3,st-B*40));const Qt=P.position.y;P.position.x+=(Z-P.position.x)*Math.min(1,t*2.2),P.position.z+=(st-P.position.z)*Math.min(1,t*2.2),P.position.y=j<3?Math.min(zt,-4+j):zt,P.rotation.set(Math.cos(r*Math.PI*2)*.72,n.yaw,Math.sin(i.t)*.12),P.userData.tl.rotation.x=Math.sin(s*9+o)*.45;const It=T(P.position.x,P.position.z);(Qt-It)*(P.position.y-It)<0&&j>3&&(Y(P.position,.35),o===0&&Math.random()<.4&&k.click()),e=Math.min(e,P.position.distanceTo(a))}),e<9&&M==="air"&&(n.st+=t*9,n.speed<17&&(n.speed+=t*5),J("dol","돌고래가 가른 바람을 타고 있어요. 힘이 차올라요",4)),j<=0&&Et.forEach(i=>i.g.visible=!1)}for(const e of H){if(!e.g.visible)continue;const i=e.g.position,o=i.distanceTo(a);if(e.cd-=t,e.life=(e.life||0)+t,e.life>48&&!e.gone&&(e.gone=1,e.kx=x(-8,8)),e.gone){i.y+=t*9,i.x+=(e.kx||5)*t,i.z+=12*t,e.gt=(e.gt||0)+t,e.g.rotation.set(.4,Math.atan2(-(e.kx||5),-12),0),e.flap(t,19,.8),e.gt>5&&(e.g.visible=!1);continue}(d||n.ship||M==="ride")&&(e.hide=(e.hide||0)+t,e.hide>5&&(e.gone=1,e.kx=x(-8,8),te.hid||J("hid","물속까지는 못 쫓아와요. 도둑갈매기가 포기했어요",4)));const r=H.indexOf(e),y=Math.sin(n.yaw),m=Math.cos(n.yaw);if(e.cd<0&&!e.st&&(e.st=1,e.lt=0,k.cry(.1)),e.st){e.lt+=t,g.copy(a);const q=Math.min(1,t*3.2);i.lerp(g,q),o<1.15&&!d&&(e.st=0,e.cd=x(3,5.5),k.hit(),Q(a.x,a.y,a.z,8,2,.6,3),n.st-=9,n.fish>0&&(n.fish-=1,n.hint("물고기를 낚아채 갔어요!",2))),e.lt>2.6&&(e.st=0,e.cd=x(2,4))}else g.set(a.x+y*(6+r*2)+Math.cos(n.yaw)*(r-1)*5,a.y+3+Math.sin(s*1.3+r)*1.2,a.z+m*(6+r*2)-Math.sin(n.yaw)*(r-1)*5),e.kx&&(i.x+=e.kx*t,i.z+=e.kz*t,e.kx*=1-t*3,e.kz*=1-t*3),i.lerp(g,Math.min(1,t*1.9));e.g.rotation.set(e.st?-.35:0,Math.atan2(-(a.x-i.x),-(a.z-i.z)),0),e.flap(t,e.st?17:10,.7)}if(G.on){const e=G;if(e.t+=t,e.st==="far")e.y=C(-7,.1,v(0,6,e.t))+T(e.x,e.z)*.35,e.z-=t*5,e.pit=C(.25,0,v(2,7,e.t)),e.t>6&&(e.st="up",e.t=0,k.blow(),Q(e.x,e.y+1.6,e.z-4.2,60,8,1.1,5),n.hint(D?"고래예요! 등에 내려앉을 수 있어요":"고래예요! 가까이 가서 C를 누르면 등에 내려앉아요",7));else if(e.st==="up"||e.st==="ride"){const i=e.st==="ride"?Math.min(12,3+e.t*1.6):I(n.speed*.8,4,9);e.z-=t*i,e.x+=(I(e.x,-60,60)-e.x)*t*.1,e.y=-.55+T(e.x,e.z)*.4+Math.sin(e.t*.9)*.16,e.pit=Math.sin(e.t*.9+1)*.035,(e.blow-=t)<0&&(e.blow=7,k.blow(),Q(e.x,e.y+1.6,e.z-4.2,50,7.5,1,5),Math.random()<.5&&k.whale()),(e.st==="up"&&(e.t>60||e.z-a.z>90)||e.st==="ride"&&e.t>30&&!n.talking)&&(e.st==="ride"&&(ee(),n.hint("고래가 숨을 크게 들이쉬어요. “잘 가렴, 작은 왕.”",5)),e.st="bye",e.t=0),e.st==="ride"&&Math.random()<t*14&&Q(e.x+x(-1.6,1.6),.1,e.z-6.4,2,2.4,.8)}else e.st==="bye"&&(e.z-=t*6,e.pit=-C(0,1.05,v(0,3.2,e.t)),e.y-=t*C(.2,3.4,v(1.2,4,e.t)),e.t>2.4&&!e.tk&&(e.tk=1,Y({x:e.x,z:e.z+7},5)),e.t>8&&(e.on=0,K.visible=!1));K.position.set(e.x,e.y,e.z),K.rotation.set(e.pit,e.a,0),K.userData.tl.rotation.x=Math.sin(e.t*1.7)*(e.st==="bye"?.5:.28),K.userData.F.forEach((i,o)=>{i.rotation.z=(o?1:-1)*(.35+Math.sin(e.t*.8)*.14)})}const h=(M==="swim"||M==="under")&&!n.ship;if(xt=h?xt+t:Math.max(0,xt-t*3),!yt.on&&xt>11&&(Object.assign(yt,{on:1,t:0,a:x(0,6.28),r:24}),W.visible=!0,ot([[0,70],[.5,62]],.3,"triangle",0,300),ot([[0,78],[.5,70]],.3,"triangle",.7,300),n.hint(D?"상어 지느러미예요! 날갯짓으로 빨리 날아올라요":"상어 지느러미예요! Space로 빨리 날아올라요",5)),yt.on){const e=yt;e.t+=t,h&&e.t<14?(e.r=Math.max(e.t>4.6?0:8,e.r-t*(e.t>4.6?9:4.2)),e.a+=t*(e.r>3?.8:0)):(e.r+=t*11,e.out=1);const i=a.x+Math.cos(e.a)*e.r,o=a.z+Math.sin(e.a)*e.r;if(!e.out||e.r<60){const r=d?Math.min(l-.8,C(a.y,l-1.2,I(e.r/12,0,1))):T(i,o)-.62,y=W.position.x,m=W.position.z;W.position.set(i,r,o),X(i-y,o-m)>.001&&(W.rotation.y=Math.atan2(-(i-y),-(o-m))),W.rotation.z=Math.sin(s*2.4)*.06,W.userData.tl.rotation.y=Math.sin(s*7)*.5}if(h&&e.r<1.2&&!e.bit){e.bit=1,e.t=15,k.hit(),Y(a,2.4),n.st-=38;const r=Math.min(n.fish,2);n.fish-=r,d&&ht(!1),M="air",R.fly(!0),a.y=l+2.2,n.pitch=.6,n.speed=12,xt=0,n.hint(`상어에게 물릴 뻔했어요! 꼬리깃을 잃고 겨우 날아올랐어요${r?`. 물고기 -${r}`:""}`,5)}e.r>50&&(e.on=e.out=e.bit=0,W.visible=!1,xt=0)}if(S+=((wt?1:0)-S)*Math.min(1,t*.5),n.U.st.value=S,d||(w.fog.near=C(ct.n,40,S),w.fog.far=C(ct.f,620,S),w.fog.color.copy(ct.c).lerp(nt.x===9?Xt:bt.g=bt.g||new f.Color("#75818b"),S),n.sun.intensity=Jt*C(1,.35,S)),E.visible=S>.25&&!d,E.visible){for(let e=0;e<Ut;e++){const i=qe[e];i[1]-=t*24*i[3],i[0]+=At*t*5,i[1]<-14&&(i[1]+=30,i[0]=x(-22,22),i[2]=x(-26,26)),e>Ut*S?_.makeScale(0,0,0):_.compose(g.set(A.position.x+i[0],A.position.y+i[1],A.position.z+i[2]),oe.setFromAxisAngle(nt.set(0,0,1),-At*.22),re.set(1,i[3]*1.2,1)),E.setMatrixAt(e,_)}E.instanceMatrix.needsUpdate=!0}if(S>.6&&(he-=t)<0&&(he=x(4,9),tt=1,setTimeout(k.thunder,x(300,1400))),tt=Math.max(0,tt-t*2.6),n.R.toneMappingExposure=1.05*C(1,.84,S)+(tt>.55||tt>.1&&tt<.3?tt*1.5:0),F){const e=F,i=e.b.g;if(e.t-=t,e.in)i.position.set(e.x,T(e.x,e.z)+.2+Math.sin(s*3)*.05,e.z),i.rotation.set(Math.sin(s*2)*.2,s*.4,Math.sin(s*2.6)*.25),e.b.fly(!0),e.b.flap(t,15,.9),Math.random()<t*5&&Q(e.x,i.position.y,e.z,3,2,.6),X(e.x-a.x,e.z-a.z)<2.6&&a.y<i.position.y+2.4&&se();else{e.vy-=9*t,e.y+=e.vy*t;const o=i.position;o.x+=(e.x-o.x)*Math.min(1,t*2),o.z+=(e.z-o.z)*Math.min(1,t*2),o.y=e.y,i.rotation.set(s*5,s*3,s*4),e.y<T(o.x,o.z)&&(e.in=1,e.x=o.x,e.z=o.z,Y(o,1))}et.position.set(e.x,30,e.z),et.material.opacity=.26+Math.sin(s*5)*.1,F&&e.t<0&&(F=null,et.visible=!1,i.visible=!1,it.splice(it.indexOf(e.b),1),O.lost++,ot([[0,392],[.9,330],[2,262]],.1,"sine"),n.hint("파도가 막내 대원을 삼켰어요. 아무도 말을 하지 않아요",7))}if(M==="under"||M==="plunge"?(R.fly(!0),M==="plunge"?(R.M.openR.rotation.z=1.25,R.M.openL.rotation.z=-1.25):R.flap(t,7,.45),R.g.rotation.set(n.pitch*.9,n.yaw,0)):(M==="swim"||M==="ride")&&(R.fly(!1),R.g.rotation.set(M==="swim"?n.pitch:0,n.yaw,Math.sin(s*1.6)*(M==="swim"?.07:.02)),M==="swim"&&n.speed>1.5&&Math.random()<t*5&&fe(a.x,a.z,.5)),M==="air"&&!(Tt>0)||M==="air"?0:1){const e=M==="ride",i=M==="swim",o=e?11+St*2:M==="plunge"?6.5:i?3.6+St*2.6:3.1+St*2.6,r=e?4.6:M==="plunge"?3.4:i?1.5:.8-n.pitch*1.6,y=n.yaw+(e?.55+Math.sin(s*.15)*.3:0);g.set(a.x+Math.sin(y)*o,a.y+r,a.z+Math.cos(y)*o),d?g.y=Math.min(g.y,T(g.x,g.z)-.55):g.y=Math.max(g.y,T(g.x,g.z)+.8),nt.set(a.x-Math.sin(n.yaw)*(e?2:4),a.y+(d?n.pitch*3:.3),a.z-Math.cos(n.yaw)*(e?2:4)),Nt||(Nt=1,Ct.copy(A.position),dt.copy(n.look),d&&(Ct.copy(g),dt.copy(nt))),d&&!bt.u&&(Ct.copy(g),dt.copy(nt)),bt.u=d,Ct.lerp(g,1-Math.exp(-t*(d?6:4))),dt.lerp(nt,1-Math.exp(-t*7)),A.position.copy(Ct),A.lookAt(dt),n.look.copy(dt)}else Nt=0,bt.u=0,Tt>.3&&(R.g.position.x-=Math.sin(n.yaw)*.3,R.g.position.z-=Math.cos(n.yaw)*.3);if(d){lt.material.uniforms.o.value.set(Math.round(A.position.x),0,Math.round(A.position.z)),kt.children.forEach(i=>{const o=i.userData,r=o.a;i.position.set(Math.round(A.position.x/8)*8+Math.cos(r)*o.r,l-10,Math.round(A.position.z/8)*8+Math.sin(r)*o.r),i.rotation.set(0,Math.atan2(A.position.x-i.position.x,A.position.z-i.position.z),.22),i.material.opacity=.2+.14*Math.sin(s*o.k+r*3)});for(let i=0;i<jt;i++){const o=Pe[i],r=A.position.x+((o[0]-A.position.x)%28+42)%28-14,y=A.position.z+((o[2]-A.position.z)%28+42)%28-14,m=A.position.y+((o[1]+s*.12-A.position.y)%18+27)%18-9;_.makeScale(o[3],o[3],o[3]).setPosition(r,m,y),ft.setMatrixAt(i,_)}ft.instanceMatrix.needsUpdate=!0;const e=I((l-a.y)/14,0,1);w.fog.color.copy(Xt).lerp(ke,e),w.background=w.fog.color;{const i=w.fog.color,o=r=>r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055;lt.material.uniforms.fc.value.set(o(i.r),o(i.g),o(i.b))}Math.random()<t*3&&Q(a.x,a.y+.2,a.z,1,.4,.6,-2.4);for(const i of it)i.out||(i.g.visible=!1)}else for(const e of it)e.g.visible=!0;if(Rt){const e=z.currentTime;Rt.k.frequency.setTargetAtTime(d?170:520+S*500,e,.15),Rt.v.gain.setTargetAtTime(qt()?0:(d?.2:I(.17-(a.y-l)*.004,.05,.17)+S*.2)*(.8+.2*Math.sin(s*.7)),e,.3),Kt.k.frequency.setTargetAtTime(500+n.speed*55+S*300,e,.2),Kt.v.gain.setTargetAtTime(qt()||d?0:M==="air"?I((n.speed-9)/60,0,.2)+S*.1:S*.08,e,.25)}};return{move:Be,touch:Fe,act:ye,go:Oe,pre:Ue,post:bt,key:()=>{},label:()=>M==="under"?`숨 <b>${Math.max(0,Math.ceil(L))}</b> · 체력`:"체력",end:t=>{try{O.lost&&(t.flock=Math.max(0,(t.flock||0)-O.lost),t.kd&&(t.kd=t.kd.slice(0,t.flock)),t.pp&&(t.pp=t.pp.slice(0,t.flock))),sessionStorage.setItem("bk-sea-res",JSON.stringify(O))}catch{}d&&ht(!1)},hint:()=>{},dbg:{get mode(){return M},set mode(t){M=t,d&&t!=="under"&&ht(!1)},W0:G,K0:yt,RES:O,SC:Mt,EV:U,get sch(){return b},get storm(){return S},set storm(t){wt=t,S=t},get fallen(){return F},drop:pe,enter:Wt,skuas:H,save:se,speak:xe,dive:ue,hop:ee}}}})();
/*! 버드 킹 (Bird King) © 2026. All rights reserved. 무단 복제·배포·개작을 금합니다. 지도 데이터: © OpenStreetMap contributors (ODbL) · Overture Maps Foundation. 쓰인 공개 소프트웨어의 허락 내용은 LICENSES.txt */(()=>{var en="170",fh=0,Hs=1,mh=2,Ws=1,Xs=2,ur=3,Er=0,Ot=1,It=2,Tr=0,Qr=1,js=2,qs=3,Ys=4,gh=5,Ur=100,_h=101,vh=102,xh=103,Mh=104,yh=200,Sh=201,Eh=202,Th=203,tn=204,rn=205,bh=206,wh=207,Ah=208,Rh=209,Ch=210,Ph=211,Lh=212,Ih=213,Dh=214,an=0,nn=1,sn=2,ei=3,on=4,ln=5,hn=6,un=7,Js=0,Uh=1,Nh=2,br=0,Oh=1,Fh=2,zh=3,Zs=4,Bh=5,kh=6,Vh=7,$s=300,ti=301,ri=302,cn=303,dn=304,sa=306,oa=1e3,Nr=1001,pn=1002,Vt=1003,Gh=1004,la=1005,ir=1006,fn=1007,Or=1008,cr=1009,Ks=1010,Qs=1011,Ui=1012,mn=1013,Fr=1014,ar=1015,Ni=1016,gn=1017,_n=1018,ii=1020,eo=35902,to=1021,ro=1022,$t=1023,io=1024,ao=1025,ai=1026,ni=1027,vn=1028,xn=1029,no=1030,Mn=1031,yn=1033,ha=33776,ua=33777,ca=33778,da=33779,Sn=35840,En=35841,Tn=35842,bn=35843,wn=36196,An=37492,Rn=37496,Cn=37808,Pn=37809,Ln=37810,In=37811,Dn=37812,Un=37813,Nn=37814,On=37815,Fn=37816,zn=37817,Bn=37818,kn=37819,Vn=37820,Gn=37821,pa=36492,Hn=36494,Wn=36495,so=36283,Xn=36284,jn=36285,qn=36286,fa=2300,Yn=2301,Jn=2302,oo=2400,lo=2401,ho=2402,Hh=3200,Wh=3201,uo=0,Xh=1,wr="",Gt="srgb",si="srgb-linear",ma="linear",ct="srgb",oi=7680,co=519,jh=512,qh=513,Yh=514,po=515,Jh=516,Zh=517,$h=518,Kh=519,fo=35044,mo="300 es",dr=2e3,ga=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let r=t.slice(0);for(let i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zn=Math.PI/180,$n=180/Math.PI;function hi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dt[e&255]+Dt[e>>8&255]+Dt[e>>16&255]+Dt[e>>24&255]+"-"+Dt[t&255]+Dt[t>>8&255]+"-"+Dt[t>>16&15|64]+Dt[t>>24&255]+"-"+Dt[r&63|128]+Dt[r>>8&255]+"-"+Dt[r>>16&255]+Dt[r>>24&255]+Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Pt(e,t,r){return Math.max(t,Math.min(r,e))}function Qh(e,t){return(e%t+t)%t}function Kn(e,t,r){return(1-r)*e+r*t}function Oi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Bt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Me=class Zl{constructor(t=0,r=0){Zl.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Pt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*i-s*a+t.x,this.y=n*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class $l{constructor(t,r,i,a,n,s,o,l,h){$l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h)}set(t,r,i,a,n,s,o,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=r,u[4]=n,u[5]=l,u[6]=i,u[7]=s,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],f=i[5],_=i[8],g=a[0],m=a[3],p=a[6],T=a[1],M=a[4],b=a[7],B=a[2],R=a[5],C=a[8];return n[0]=s*g+o*T+l*B,n[3]=s*m+o*M+l*R,n[6]=s*p+o*b+l*C,n[1]=h*g+u*T+c*B,n[4]=h*m+u*M+c*R,n[7]=h*p+u*b+c*C,n[2]=d*g+f*T+_*B,n[5]=d*m+f*M+_*R,n[8]=d*p+f*b+_*C,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return r*s*u-r*o*h-i*n*u+i*o*l+a*n*h-a*s*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*s-o*h,d=o*l-u*n,f=h*n-s*l,_=r*c+i*d+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=c*g,t[1]=(a*h-u*i)*g,t[2]=(o*i-a*s)*g,t[3]=d*g,t[4]=(u*r-a*l)*g,t[5]=(a*n-o*r)*g,t[6]=f*g,t[7]=(i*l-h*r)*g,t[8]=(s*r-i*n)*g,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(Qn.makeScale(t,r)),this}rotate(t){return this.premultiply(Qn.makeRotation(-t)),this}translate(t,r){return this.premultiply(Qn.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qn=new et;function go(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _a(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function eu(){let e=_a("canvas");return e.style.display="block",e}var _o={};function Fi(e){e in _o||(_o[e]=!0,console.warn(e))}function tu(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}function ru(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function iu(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var nt={enabled:!0,workingColorSpace:si,spaces:{},convert:function(e,t,r){return this.enabled===!1||t===r||!t||!r||(this.spaces[t].transfer===ct&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b)),this.spaces[t].primaries!==this.spaces[r].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ct&&(e.r=ui(e.r),e.g=ui(e.g),e.b=ui(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===wr?ma:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,r){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function pr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ui(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var vo=[.64,.33,.3,.6,.15,.06],xo=[.2126,.7152,.0722],Mo=[.3127,.329],yo=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),So=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[si]:{primaries:vo,whitePoint:Mo,transfer:ma,toXYZ:yo,fromXYZ:So,luminanceCoefficients:xo,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:vo,whitePoint:Mo,transfer:ct,toXYZ:yo,fromXYZ:So,luminanceCoefficients:xo,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var ci,au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ci===void 0&&(ci=_a("canvas")),ci.width=e.width,ci.height=e.height;let r=ci.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=pr(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(pr(t[r]/255)*255):t[r]=pr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nu=0,Eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(es(i[n].image)):a.push(es(i[n]))}else a=es(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function es(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?au.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,Yt=class Ka extends li{constructor(t=Ka.DEFAULT_IMAGE,r=Ka.DEFAULT_MAPPING,i=Nr,a=Nr,n=ir,s=Or,o=$t,l=cr,h=Ka.DEFAULT_ANISOTROPY,u=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=hi(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case Nr:t.x=t.x<0?0:1;break;case pn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case Nr:t.y=t.y<0?0:1;break;case pn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=$s,Yt.DEFAULT_ANISOTROPY=1;var Et=class Kl{constructor(t=0,r=0,i=0,a=1){Kl.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*r+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*r+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*r+s[7]*i+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],u=s[1],c=s[5],d=s[9],f=s[2],_=s[6],g=s[10];if(Math.abs(l-u)<.01&&Math.abs(h-f)<.01&&Math.abs(d-_)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(o+c+g-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let p=(o+1)/2,T=(c+1)/2,M=(g+1)/2,b=(l+u)/4,B=(h+f)/4,R=(d+_)/4;return p>T&&p>M?p<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(p),a=b/i,n=B/i):T>M?T<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(T),i=b/a,n=R/a):M<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),i=B/n,a=R/n),this.set(i,a,n,r),this}let m=Math.sqrt((_-d)*(_-d)+(h-f)*(h-f)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(_-d)/m,this.y=(h-f)/m,this.z=(u-l)/m,this.w=Math.acos((o+c+g-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this.w=Math.max(t.w,Math.min(r.w,this.w)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this.w=Math.max(t,Math.min(r,this.w)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ou=class extends li{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let i={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ir,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);let a=new Yt(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];let n=r.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,i=e.textures.length;r<i;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class extends ou{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},To=class extends Yt{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lu=class extends Yt{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nr=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],u=r[i+3],c=a[n+0],d=a[n+1],f=a[n+2],_=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(s===1){e[t+0]=c,e[t+1]=d,e[t+2]=f,e[t+3]=_;return}if(u!==_||o!==c||l!==d||h!==f){let g=1-s,m=o*c+l*d+h*f+u*_,p=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let b=Math.sqrt(T),B=Math.atan2(b,m*p);g=Math.sin(g*B)/b,s=Math.sin(s*B)/b}let M=s*p;if(o=o*g+c*M,l=l*g+d*M,h=h*g+f*M,u=u*g+_*M,g===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=b,l*=b,h*=b,u*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],u=a[n],c=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*u+o*d-l*c,e[t+1]=o*f+h*c+l*u-s*d,e[t+2]=l*f+h*d+s*c-o*u,e[t+3]=h*f-s*u-o*c-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),u=s(a/2),c=o(r/2),d=o(i/2),f=o(a/2);switch(n){case"XYZ":this._x=c*h*u+l*d*f,this._y=l*d*u-c*h*f,this._z=l*h*f+c*d*u,this._w=l*h*u-c*d*f;break;case"YXZ":this._x=c*h*u+l*d*f,this._y=l*d*u-c*h*f,this._z=l*h*f-c*d*u,this._w=l*h*u+c*d*f;break;case"ZXY":this._x=c*h*u-l*d*f,this._y=l*d*u+c*h*f,this._z=l*h*f+c*d*u,this._w=l*h*u-c*d*f;break;case"ZYX":this._x=c*h*u-l*d*f,this._y=l*d*u+c*h*f,this._z=l*h*f-c*d*u,this._w=l*h*u+c*d*f;break;case"YZX":this._x=c*h*u+l*d*f,this._y=l*d*u+c*h*f,this._z=l*h*f-c*d*u,this._w=l*h*u-c*d*f;break;case"XZY":this._x=c*h*u-l*d*f,this._y=l*d*u-c*h*f,this._z=l*h*f+c*d*u,this._w=l*h*u+c*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],u=t[10],c=r+s+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-i)*d}else if(r>s&&r>u){let d=2*Math.sqrt(1+r-s-u);this._w=(h-o)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+l)/d}else if(s>u){let d=2*Math.sqrt(1+s-r-u);this._w=(a-l)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-r-s);this._w=(n-i)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,a=this._z,n=this._w,s=n*e._w+r*e._x+i*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=r,this._y=i,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*r+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),u=Math.sin((1-t)*h)/l,c=Math.sin(t*h)/l;return this._w=n*u+this._w*c,this._x=r*u+this._x*c,this._y=i*u+this._y*c,this._z=a*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class Ql{constructor(t=0,r=0,i=0){Ql.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(bo.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(bo.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,s=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*i),u=2*(o*r-n*a),c=2*(n*i-s*r);return this.x=r+l*h+s*c-o*u,this.y=i+l*u+o*h-n*c,this.z=a+l*c+n*u-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,s=r.x,o=r.y,l=r.z;return this.x=a*l-n*o,this.y=n*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ts.copy(this).projectOnVector(t),this.sub(ts)}reflect(t){return this.sub(ts.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Pt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ts=new I,bo=new nr,Br=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Kt):Kt.fromBufferAttribute(a,n),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),va.copy(r.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zi),xa.subVectors(this.max,zi),di.subVectors(e.a,zi),pi.subVectors(e.b,zi),fi.subVectors(e.c,zi),Ar.subVectors(pi,di),Rr.subVectors(fi,pi),kr.subVectors(di,fi);let t=[0,-Ar.z,Ar.y,0,-Rr.z,Rr.y,0,-kr.z,kr.y,Ar.z,0,-Ar.x,Rr.z,0,-Rr.x,kr.z,0,-kr.x,-Ar.y,Ar.x,0,-Rr.y,Rr.x,0,-kr.y,kr.x,0];return!rs(t,di,pi,fi,xa)||(t=[1,0,0,0,1,0,0,0,1],!rs(t,di,pi,fi,xa))?!1:(Ma.crossVectors(Ar,Rr),t=[Ma.x,Ma.y,Ma.z],rs(t,di,pi,fi,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fr=[new I,new I,new I,new I,new I,new I,new I,new I],Kt=new I,va=new Br,di=new I,pi=new I,fi=new I,Ar=new I,Rr=new I,kr=new I,zi=new I,xa=new I,Ma=new I,Vr=new I;function rs(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){Vr.fromArray(e,n);let o=a.x*Math.abs(Vr.x)+a.y*Math.abs(Vr.y)+a.z*Math.abs(Vr.z),l=t.dot(Vr),h=r.dot(Vr),u=i.dot(Vr);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var hu=new Br,Bi=new I,is=new I,ki=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):hu.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bi.subVectors(e,this.center);let t=Bi.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Bi,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bi.copy(e.center).add(is)),this.expandByPoint(Bi.copy(e.center).sub(is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mr=new I,as=new I,ya=new I,Cr=new I,ns=new I,Sa=new I,ss=new I,uu=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){as.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(as);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ya),s=Cr.dot(this.direction),o=-Cr.dot(ya),l=Cr.lengthSq(),h=Math.abs(1-n*n),u,c,d,f;if(h>0)if(u=n*o-s,c=n*s-o,f=a*h,u>=0)if(c>=-f)if(c<=f){let _=1/h;u*=_,c*=_,d=u*(u+n*c+2*s)+c*(n*u+c+2*o)+l}else c=a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c=-a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;else c<=-f?(u=Math.max(0,-(-n*a+s)),c=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l):c<=f?(u=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+l):(u=Math.max(0,-(n*a+s)),c=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+l);else c=n>0?-a:a,u=Math.max(0,-(n*c+s)),d=-u*u+c*(c+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(as).addScaledVector(ya,c),d}intersectSphere(e,t){mr.subVectors(e.center,this.origin);let r=mr.dot(this.direction),i=mr.dot(mr)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,c=this.origin;return l>=0?(r=(e.min.x-c.x)*l,i=(e.max.x-c.x)*l):(r=(e.max.x-c.x)*l,i=(e.min.x-c.x)*l),h>=0?(a=(e.min.y-c.y)*h,n=(e.max.y-c.y)*h):(a=(e.max.y-c.y)*h,n=(e.min.y-c.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),u>=0?(s=(e.min.z-c.z)*u,o=(e.max.z-c.z)*u):(s=(e.max.z-c.z)*u,o=(e.min.z-c.z)*u),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,r,i,a){ns.subVectors(t,e),Sa.subVectors(r,e),ss.crossVectors(ns,Sa);let n=this.direction.dot(ss),s;if(n>0){if(i)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Cr.subVectors(this.origin,e);let o=s*this.direction.dot(Sa.crossVectors(Cr,Sa));if(o<0)return null;let l=s*this.direction.dot(ns.cross(Cr));if(l<0||o+l>n)return null;let h=-s*Cr.dot(ss);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class Gs{constructor(t,r,i,a,n,s,o,l,h,u,c,d,f,_,g,m){Gs.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,u,c,d,f,_,g,m)}set(t,r,i,a,n,s,o,l,h,u,c,d,f,_,g,m){let p=this.elements;return p[0]=t,p[4]=r,p[8]=i,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=c,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gs().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,a=1/mi.setFromMatrixColumn(t,0).length(),n=1/mi.setFromMatrixColumn(t,1).length(),s=1/mi.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),u=Math.cos(n),c=Math.sin(n);if(t.order==="XYZ"){let d=s*u,f=s*c,_=o*u,g=o*c;r[0]=l*u,r[4]=-l*c,r[8]=h,r[1]=f+_*h,r[5]=d-g*h,r[9]=-o*l,r[2]=g-d*h,r[6]=_+f*h,r[10]=s*l}else if(t.order==="YXZ"){let d=l*u,f=l*c,_=h*u,g=h*c;r[0]=d+g*o,r[4]=_*o-f,r[8]=s*h,r[1]=s*c,r[5]=s*u,r[9]=-o,r[2]=f*o-_,r[6]=g+d*o,r[10]=s*l}else if(t.order==="ZXY"){let d=l*u,f=l*c,_=h*u,g=h*c;r[0]=d-g*o,r[4]=-s*c,r[8]=_+f*o,r[1]=f+_*o,r[5]=s*u,r[9]=g-d*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let d=s*u,f=s*c,_=o*u,g=o*c;r[0]=l*u,r[4]=_*h-f,r[8]=d*h+g,r[1]=l*c,r[5]=g*h+d,r[9]=f*h-_,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,_=o*l,g=o*h;r[0]=l*u,r[4]=g-d*c,r[8]=_*c+f,r[1]=c,r[5]=s*u,r[9]=-o*u,r[2]=-h*u,r[6]=f*c+_,r[10]=d-g*c}else if(t.order==="XZY"){let d=s*l,f=s*h,_=o*l,g=o*h;r[0]=l*u,r[4]=-c,r[8]=h*u,r[1]=d*c+g,r[5]=s*u,r[9]=f*c-_,r[2]=_*c-f,r[6]=o*u,r[10]=g*c+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,du)}lookAt(t,r,i){let a=this.elements;return Ht.subVectors(t,r),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Pr.crossVectors(i,Ht),Pr.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Pr.crossVectors(i,Ht)),Pr.normalize(),Ea.crossVectors(Ht,Pr),a[0]=Pr.x,a[4]=Ea.x,a[8]=Ht.x,a[1]=Pr.y,a[5]=Ea.y,a[9]=Ht.y,a[2]=Pr.z,a[6]=Ea.z,a[10]=Ht.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],f=i[13],_=i[2],g=i[6],m=i[10],p=i[14],T=i[3],M=i[7],b=i[11],B=i[15],R=a[0],C=a[4],F=a[8],S=a[12],E=a[1],P=a[5],k=a[9],W=a[13],X=a[2],$=a[6],Y=a[10],oe=a[14],j=a[3],ge=a[7],ye=a[11],He=a[15];return n[0]=s*R+o*E+l*X+h*j,n[4]=s*C+o*P+l*$+h*ge,n[8]=s*F+o*k+l*Y+h*ye,n[12]=s*S+o*W+l*oe+h*He,n[1]=u*R+c*E+d*X+f*j,n[5]=u*C+c*P+d*$+f*ge,n[9]=u*F+c*k+d*Y+f*ye,n[13]=u*S+c*W+d*oe+f*He,n[2]=_*R+g*E+m*X+p*j,n[6]=_*C+g*P+m*$+p*ge,n[10]=_*F+g*k+m*Y+p*ye,n[14]=_*S+g*W+m*oe+p*He,n[3]=T*R+M*E+b*X+B*j,n[7]=T*C+M*P+b*$+B*ge,n[11]=T*F+M*k+b*Y+B*ye,n[15]=T*S+M*W+b*oe+B*He,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+n*l*c-a*h*c-n*o*d+i*h*d+a*o*f-i*l*f)+g*(+r*l*f-r*h*d+n*s*d-a*s*f+a*h*u-n*l*u)+m*(+r*h*c-r*o*f-n*s*c+i*s*f+n*o*u-i*h*u)+p*(-a*o*u-r*l*c+r*o*d+a*s*c-i*s*d+i*l*u)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],T=c*m*h-g*d*h+g*l*f-o*m*f-c*l*p+o*d*p,M=_*d*h-u*m*h-_*l*f+s*m*f+u*l*p-s*d*p,b=u*g*h-_*c*h+_*o*f-s*g*f-u*o*p+s*c*p,B=_*c*l-u*g*l-_*o*d+s*g*d+u*o*m-s*c*m,R=r*T+i*M+a*b+n*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=T*C,t[1]=(g*d*n-c*m*n-g*a*f+i*m*f+c*a*p-i*d*p)*C,t[2]=(o*m*n-g*l*n+g*a*h-i*m*h-o*a*p+i*l*p)*C,t[3]=(c*l*n-o*d*n-c*a*h+i*d*h+o*a*f-i*l*f)*C,t[4]=M*C,t[5]=(u*m*n-_*d*n+_*a*f-r*m*f-u*a*p+r*d*p)*C,t[6]=(_*l*n-s*m*n-_*a*h+r*m*h+s*a*p-r*l*p)*C,t[7]=(s*d*n-u*l*n+u*a*h-r*d*h-s*a*f+r*l*f)*C,t[8]=b*C,t[9]=(_*c*n-u*g*n-_*i*f+r*g*f+u*i*p-r*c*p)*C,t[10]=(s*g*n-_*o*n+_*i*h-r*g*h-s*i*p+r*o*p)*C,t[11]=(u*o*n-s*c*n-u*i*h+r*c*h+s*i*f-r*o*f)*C,t[12]=B*C,t[13]=(u*g*a-_*c*a+_*i*d-r*g*d-u*i*m+r*c*m)*C,t[14]=(_*o*a-s*g*a-_*i*l+r*g*l+s*i*m-r*o*m)*C,t[15]=(s*c*a-u*o*a+u*i*l-r*c*l-s*i*d+r*o*d)*C,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,u=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+i,u*l-a*s,0,h*l-a*o,u*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,u=s+s,c=o+o,d=n*h,f=n*u,_=n*c,g=s*u,m=s*c,p=o*c,T=l*h,M=l*u,b=l*c,B=i.x,R=i.y,C=i.z;return a[0]=(1-(g+p))*B,a[1]=(f+b)*B,a[2]=(_-M)*B,a[3]=0,a[4]=(f-b)*R,a[5]=(1-(d+p))*R,a[6]=(m+T)*R,a[7]=0,a[8]=(_+M)*C,a[9]=(m-T)*C,a[10]=(1-(d+g))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements,n=mi.set(a[0],a[1],a[2]).length(),s=mi.set(a[4],a[5],a[6]).length(),o=mi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Qt.copy(this);let l=1/n,h=1/s,u=1/o;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,r.setFromRotationMatrix(Qt),i.x=n,i.y=s,i.z=o,this}makePerspective(t,r,i,a,n,s,o=dr){let l=this.elements,h=2*n/(r-t),u=2*n/(i-a),c=(r+t)/(r-t),d=(i+a)/(i-a),f,_;if(o===dr)f=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===ga)f=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=dr){let l=this.elements,h=1/(r-t),u=1/(i-a),c=1/(s-n),d=(r+t)*h,f=(i+a)*u,_,g;if(o===dr)_=(s+n)*c,g=-2*c;else if(o===ga)_=n*c,g=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},mi=new I,Qt=new ot,cu=new I(0,0,0),du=new I(1,1,1),Pr=new I,Ea=new I,Ht=new I,wo=new ot,Ao=new nr,sr=class eh{constructor(t=0,r=0,i=0,a=eh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],c=a[2],d=a[6],f=a[10];switch(r){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wo,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Ao.setFromEuler(this),this.setFromQuaternion(Ao,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pu=0,Co=new I,gi=new nr,gr=new ot,Ta=new I,Vi=new I,fu=new I,mu=new nr,Po=new I(1,0,0),Lo=new I(0,1,0),Io=new I(0,0,1),Do={type:"added"},gu={type:"removed"},_i={type:"childadded",child:null},os={type:"childremoved",child:null},Wt=class Qa extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qa.DEFAULT_UP.clone();let t=new I,r=new sr,i=new nr,a=new I(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ot},normalMatrix:{value:new et}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Qa.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return gi.setFromAxisAngle(t,r),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,r){return gi.setFromAxisAngle(t,r),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Lo,t)}rotateZ(t){return this.rotateOnAxis(Io,t)}translateOnAxis(t,r){return Co.copy(t).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Lo,t)}translateZ(t){return this.translateOnAxis(Io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?Ta.copy(t):Ta.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Vi,Ta,this.up):gr.lookAt(Ta,Vi,this.up),this.quaternion.setFromRotationMatrix(gr),a&&(gr.extractRotation(a.matrixWorld),gi.setFromRotationMatrix(gr),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Do),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(gu),os.child=t,this.dispatchEvent(os),os.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gr.multiply(t.parent.matrixWorld)),t.applyMatrix4(gr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Do),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];n(t.shapes,c)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),c=s(t.shapes),d=s(t.skeletons),f=s(t.animations),_=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=a,i;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}};Wt.DEFAULT_UP=new I(0,1,0),Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var er=new I,_r=new I,ls=new I,vr=new I,vi=new I,xi=new I,Uo=new I,hs=new I,us=new I,cs=new I,ds=new Et,ps=new Et,fs=new Et,Gi=class Ii{constructor(t=new I,r=new I,i=new I){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),er.subVectors(t,r),a.cross(er);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){er.subVectors(a,r),_r.subVectors(i,r),ls.subVectors(t,r);let s=er.dot(er),o=er.dot(_r),l=er.dot(ls),h=_r.dot(_r),u=_r.dot(ls),c=s*h-o*o;if(c===0)return n.set(0,0,0),null;let d=1/c,f=(h*l-o*u)*d,_=(s*u-o*l)*d;return n.set(1-f-_,_,f)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,vr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,vr.x),l.addScaledVector(s,vr.y),l.addScaledVector(o,vr.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return ds.setScalar(0),ps.setScalar(0),fs.setScalar(0),ds.fromBufferAttribute(t,r),ps.fromBufferAttribute(t,i),fs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ds,n.x),s.addScaledVector(ps,n.y),s.addScaledVector(fs,n.z),s}static isFrontFacing(t,r,i,a){return er.subVectors(i,r),_r.subVectors(t,r),er.cross(_r).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return er.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),er.cross(_r).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Ii.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Ii.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;vi.subVectors(a,i),xi.subVectors(n,i),hs.subVectors(t,i);let l=vi.dot(hs),h=xi.dot(hs);if(l<=0&&h<=0)return r.copy(i);us.subVectors(t,a);let u=vi.dot(us),c=xi.dot(us);if(u>=0&&c<=u)return r.copy(a);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),r.copy(i).addScaledVector(vi,s);cs.subVectors(t,n);let f=vi.dot(cs),_=xi.dot(cs);if(_>=0&&f<=_)return r.copy(n);let g=f*h-l*_;if(g<=0&&h>=0&&_<=0)return o=h/(h-_),r.copy(i).addScaledVector(xi,o);let m=u*_-f*c;if(m<=0&&c-u>=0&&f-_>=0)return Uo.subVectors(n,a),o=(c-u)/(c-u+(f-_)),r.copy(a).addScaledVector(Uo,o);let p=1/(m+g+d);return s=g*p,o=d*p,r.copy(i).addScaledVector(vi,s).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},No={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},ba={h:0,s:0,l:0};function ms(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var tt=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=r,nt.toWorkingColorSpace(this,i),this}setHSL(e,t,r,i=nt.workingColorSpace){if(e=Qh(e,1),t=Pt(t,0,1),r=Pt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=ms(n,a,e+1/3),this.g=ms(n,a,e),this.b=ms(n,a,e-1/3)}return nt.toWorkingColorSpace(this,i),this}setStyle(e,t=Gt){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let r=No[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return nt.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Pt(Ut.r*255,0,255))*65536+Math.round(Pt(Ut.g*255,0,255))*256+Math.round(Pt(Ut.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ut.copy(this),t);let r=Ut.r,i=Ut.g,a=Ut.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let u=n-s;switch(l=h<=.5?u/(n+s):u/(2-n-s),n){case r:o=(i-a)/u+(i<a?6:0);break;case i:o=(a-r)/u+2;break;case a:o=(r-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Gt){nt.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,r=Ut.g,i=Ut.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(ba);let r=Kn(Lr.h,ba.h,t),i=Kn(Lr.s,ba.s,t),a=Kn(Lr.l,ba.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new tt;tt.NAMES=No;var _u=0,Hi=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=hi(),this.name="",this.blending=Qr,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tn,this.blendDst=rn,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(r.blending=this.blending),this.side!==Er&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==tn&&(r.blendSrc=this.blendSrc),this.blendDst!==rn&&(r.blendDst=this.blendDst),this.blendEquation!==Ur&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ei&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==co&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(r.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wa=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=Js,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tt=new I,Aa=new Me,Ft=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=fo,this.updateRanges=[],this.gpuType=ar,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Oi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Bt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),i=Bt(i,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fo&&(e.usage=this.usage),e}},Oo=class extends Ft{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Fo=class extends Ft{constructor(e,t,r){super(new Uint32Array(e),t,r)}},ht=class extends Ft{constructor(e,t,r){super(new Float32Array(e),t,r)}},vu=0,Jt=new ot,gs=new Wt,Mi=new I,Xt=new Br,Wi=new Br,Rt=new I,Nt=class th extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(go(t)?Fo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new et().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jt.makeRotationFromQuaternion(t),this.applyMatrix4(Jt),this}rotateX(t){return Jt.makeRotationX(t),this.applyMatrix4(Jt),this}rotateY(t){return Jt.makeRotationY(t),this.applyMatrix4(Jt),this}rotateZ(t){return Jt.makeRotationZ(t),this.applyMatrix4(Jt),this}translate(t,r,i){return Jt.makeTranslation(t,r,i),this.applyMatrix4(Jt),this}scale(t,r,i){return Jt.makeScale(t,r,i),this.applyMatrix4(Jt),this}lookAt(t){return gs.lookAt(t),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ht(i,3))}else{for(let i=0,a=r.count;i<a;i++){let n=t[i];r.setXYZ(i,n.x,n.y,n.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Xt.setFromBufferAttribute(n),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Xt.min,Wi.min),Xt.expandByPoint(Rt),Rt.addVectors(Xt.max,Wi.max),Xt.expandByPoint(Rt)):(Xt.expandByPoint(Wi.min),Xt.expandByPoint(Wi.max))}Xt.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)Rt.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Rt));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Rt.fromBufferAttribute(o,h),l&&(Mi.fromBufferAttribute(t,h),Rt.add(Mi)),a=Math.max(a,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new I,l[F]=new I;let h=new I,u=new I,c=new I,d=new Me,f=new Me,_=new Me,g=new I,m=new I;function p(F,S,E){h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,S),c.fromBufferAttribute(i,E),d.fromBufferAttribute(n,F),f.fromBufferAttribute(n,S),_.fromBufferAttribute(n,E),u.sub(h),c.sub(h),f.sub(d),_.sub(d);let P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(c,-f.y).multiplyScalar(P),m.copy(c).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(P),o[F].add(g),o[S].add(g),o[E].add(g),l[F].add(m),l[S].add(m),l[E].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,S=T.length;F<S;++F){let E=T[F],P=E.start,k=E.count;for(let W=P,X=P+k;W<X;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new I,b=new I,B=new I,R=new I;function C(F){B.fromBufferAttribute(a,F),R.copy(B);let S=o[F];M.copy(S),M.sub(B.multiplyScalar(B.dot(S))).normalize(),b.crossVectors(R,S);let E=b.dot(l[F])<0?-1:1;s.setXYZW(F,M.x,M.y,M.z,E)}for(let F=0,S=T.length;F<S;++F){let E=T[F],P=E.start,k=E.count;for(let W=P,X=P+k;W<X;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let a=new I,n=new I,s=new I,o=new I,l=new I,h=new I,u=new I,c=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(r,_),n.fromBufferAttribute(r,g),s.fromBufferAttribute(r,m),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=r.count;d<f;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),s.fromBufferAttribute(r,d+2),u.subVectors(s,n),c.subVectors(a,n),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)Rt.fromBufferAttribute(t,r),Rt.normalize(),t.setXYZ(r,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u),f=0,_=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=h[f++]}return new Ft(d,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new th,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let u=0,c=h.length;u<c;u++){let d=h[u],f=t(d,i);l.push(f)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let f=h[c];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(r));let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(r))}let n=t.morphAttributes;for(let h in n){let u=[],c=n[h];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(r));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let c=s[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zo=new ot,Gr=new uu,Ra=new ki,Bo=new I,Ca=new I,Pa=new I,La=new I,_s=new I,Ia=new I,ko=new I,Da=new I,st=class extends Wt{constructor(e=new Nt,t=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){Ia.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],u=a[o];h!==0&&(_s.fromBufferAttribute(u,e),n?Ia.addScaledVector(_s,h):Ia.addScaledVector(_s.sub(t),h))}t.add(Ia)}return t}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ra.copy(r.boundingSphere),Ra.applyMatrix4(a),Gr.copy(e.ray).recast(e.near),!(Ra.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Ra,Bo)===null||Gr.origin.distanceToSquared(Bo)>(e.far-e.near)**2))&&(zo.copy(a).invert(),Gr.copy(e.ray).applyMatrix4(zo),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,_=c.length;f<_;f++){let g=c[f],m=n[g.materialIndex],p=Math.max(g.start,d.start),T=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let M=p,b=T;M<b;M+=3){let B=s.getX(M),R=s.getX(M+1),C=s.getX(M+2);i=Ua(this,m,e,r,l,h,u,B,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),_=Math.min(s.count,d.start+d.count);for(let g=f,m=_;g<m;g+=3){let p=s.getX(g),T=s.getX(g+1),M=s.getX(g+2);i=Ua(this,n,e,r,l,h,u,p,T,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,_=c.length;f<_;f++){let g=c[f],m=n[g.materialIndex],p=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=p,b=T;M<b;M+=3){let B=M,R=M+1,C=M+2;i=Ua(this,m,e,r,l,h,u,B,R,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=f,m=_;g<m;g+=3){let p=g,T=g+1,M=g+2;i=Ua(this,n,e,r,l,h,u,p,T,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function xu(e,t,r,i,a,n,s,o){let l;if(t.side===Ot?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===Er,o),l===null)return null;Da.copy(o),Da.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(Da);return h<r.near||h>r.far?null:{distance:h,point:Da.clone(),object:e}}function Ua(e,t,r,i,a,n,s,o,l,h){e.getVertexPosition(o,Ca),e.getVertexPosition(l,Pa),e.getVertexPosition(h,La);let u=xu(e,t,r,i,Ca,Pa,La,ko);if(u){let c=new I;Gi.getBarycoord(ko,Ca,Pa,La,c),a&&(u.uv=Gi.getInterpolatedAttribute(a,o,l,h,c,new Me)),n&&(u.uv1=Gi.getInterpolatedAttribute(n,o,l,h,c,new Me)),s&&(u.normal=Gi.getInterpolatedAttribute(s,o,l,h,c,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new I,materialIndex:0};Gi.getNormal(Ca,Pa,La,d.normal),u.face=d,u.barycoord=c}return u}var Hr=class rh extends Nt{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],c=[],d=0,f=0;_("z","y","x",-1,-1,i,r,t,s,n,0),_("z","y","x",1,-1,i,r,-t,s,n,1),_("x","z","y",1,1,t,i,r,a,s,2),_("x","z","y",1,-1,t,i,-r,a,s,3),_("x","y","z",1,-1,t,r,i,a,n,4),_("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(c,2));function _(g,m,p,T,M,b,B,R,C,F,S){let E=b/C,P=B/F,k=b/2,W=B/2,X=R/2,$=C+1,Y=F+1,oe=0,j=0,ge=new I;for(let ye=0;ye<Y;ye++){let He=ye*P-W;for(let Ye=0;Ye<$;Ye++){let N=Ye*E-k;ge[g]=N*T,ge[m]=He*M,ge[p]=X,h.push(ge.x,ge.y,ge.z),ge[g]=0,ge[m]=0,ge[p]=R>0?1:-1,u.push(ge.x,ge.y,ge.z),c.push(Ye/C),c.push(1-ye/F),oe+=1}}for(let ye=0;ye<F;ye++)for(let He=0;He<C;He++){let Ye=d+He+$*ye,N=d+He+$*(ye+1),ie=d+(He+1)+$*(ye+1),Pe=d+(He+1)+$*ye;l.push(Ye,N,Pe),l.push(N,ie,Pe),j+=6}o.addGroup(f,j,S),f+=j,d+=oe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yi(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone():Array.isArray(a)?t[r][i]=a.slice():t[r][i]=a}}return t}function zt(e){let t={};for(let r=0;r<e.length;r++){let i=yi(e[r]);for(let a in i)t[a]=i[a]}return t}function Mu(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Vo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nt.workingColorSpace}var yu={clone:yi,merge:zt},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tr=class extends Hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Go=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new I,Ho=new Me,Wo=new Me,Zt=class extends Go{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $n*2*Math.atan(Math.tan(Zn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Wo),t.subVectors(Wo,Ho)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zn*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Si=-90,Ei=1,Tu=class extends Wt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(Si,Ei,e,t);i.layers=this.layers,this.add(i);let a=new Zt(Si,Ei,e,t);a.layers=this.layers,this.add(a);let n=new Zt(Si,Ei,e,t);n.layers=this.layers,this.add(n);let s=new Zt(Si,Ei,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Si,Ei,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Si,Ei,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===dr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ga)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,a),e.setRenderTarget(r,1,i),e.render(t,n),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=_,e.setRenderTarget(r,5,i),e.render(t,h),e.setRenderTarget(u,c,d),e.xr.enabled=f,r.texture.needsPMREMUpdate=!0}},Xo=class extends Yt{constructor(e,t,r,i,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ti,super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bu=class extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ir}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Hr(5,5,5),a=new tr({name:"CubemapFromEquirect",uniforms:yi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ot,blending:Tr});a.uniforms.tEquirect.value=t;let n=new st(i,a),s=t.minFilter;return t.minFilter===Or&&(t.minFilter=ir),new Tu(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,r,i){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},vs=new I,wu=new I,Au=new et,Wr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=vs.subVectors(r,t).cross(wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(vs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Au.getNormalMatrix(e),i=this.coplanarPoint(vs).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new ki,Na=new I,xs=class{constructor(e=new Wr,t=new Wr,r=new Wr,i=new Wr,a=new Wr,n=new Wr){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=dr){let r=this.planes,i=e.elements,a=i[0],n=i[1],s=i[2],o=i[3],l=i[4],h=i[5],u=i[6],c=i[7],d=i[8],f=i[9],_=i[10],g=i[11],m=i[12],p=i[13],T=i[14],M=i[15];if(r[0].setComponents(o-a,c-l,g-d,M-m).normalize(),r[1].setComponents(o+a,c+l,g+d,M+m).normalize(),r[2].setComponents(o+n,c+h,g+f,M+p).normalize(),r[3].setComponents(o-n,c-h,g-f,M-p).normalize(),r[4].setComponents(o-s,c-u,g-_,M-T).normalize(),t===dr)r[5].setComponents(o+s,c+u,g+_,M+T).normalize();else if(t===ga)r[5].setComponents(s,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jo(){let e=null,t=!1,r=null,i=null;function a(n,s){r(n,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Ru(e){let t=new WeakMap;function r(o,l){let h=o.array,u=o.usage,c=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){let u=l.array,c=l.updateRanges;if(e.bindBuffer(h,o),c.length===0)e.bufferSubData(h,0,u);else{c.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<c.length;f++){let _=c[d],g=c[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,c[d]=g)}c.length=d+1;for(let f=0,_=c.length;f<_;f++){let g=c[f];e.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,r(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var Oa=class ih extends Nt{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,u=l+1,c=t/o,d=r/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let T=p*d-s;for(let M=0;M<h;M++){let b=M*c-n;_.push(b,-T,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let M=T+h*p,b=T+h*(p+1),B=T+1+h*(p+1),R=T+1+h*p;f.push(M,b,R),f.push(b,B,R)}this.setIndex(f),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.width,t.height,t.widthSegments,t.heightSegments)}},Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ou=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ku=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ec=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ic=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ac=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nc="gl_FragColor = linearToOutputTexel( gl_FragColor );",sc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_c=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ec=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ac=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ic=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$c=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,md=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_d=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ed=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Od=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$d=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ip=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,op=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Iu,alphatest_fragment:Du,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Ou,batching_pars_vertex:Fu,batching_vertex:zu,begin_vertex:Bu,beginnormal_vertex:ku,bsdfs:Vu,iridescence_fragment:Gu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:qu,color_fragment:Yu,color_pars_fragment:Ju,color_pars_vertex:Zu,color_vertex:$u,common:Ku,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:ec,displacementmap_pars_vertex:tc,displacementmap_vertex:rc,emissivemap_fragment:ic,emissivemap_pars_fragment:ac,colorspace_fragment:nc,colorspace_pars_fragment:sc,envmap_fragment:oc,envmap_common_pars_fragment:lc,envmap_pars_fragment:hc,envmap_pars_vertex:uc,envmap_physical_pars_fragment:yc,envmap_vertex:cc,fog_vertex:dc,fog_pars_vertex:pc,fog_fragment:fc,fog_pars_fragment:mc,gradientmap_pars_fragment:gc,lightmap_pars_fragment:_c,lights_lambert_fragment:vc,lights_lambert_pars_fragment:xc,lights_pars_begin:Mc,lights_toon_fragment:Sc,lights_toon_pars_fragment:Ec,lights_phong_fragment:Tc,lights_phong_pars_fragment:bc,lights_physical_fragment:wc,lights_physical_pars_fragment:Ac,lights_fragment_begin:Rc,lights_fragment_maps:Cc,lights_fragment_end:Pc,logdepthbuf_fragment:Lc,logdepthbuf_pars_fragment:Ic,logdepthbuf_pars_vertex:Dc,logdepthbuf_vertex:Uc,map_fragment:Nc,map_pars_fragment:Oc,map_particle_fragment:Fc,map_particle_pars_fragment:zc,metalnessmap_fragment:Bc,metalnessmap_pars_fragment:kc,morphinstance_vertex:Vc,morphcolor_vertex:Gc,morphnormal_vertex:Hc,morphtarget_pars_vertex:Wc,morphtarget_vertex:Xc,normal_fragment_begin:jc,normal_fragment_maps:qc,normal_pars_fragment:Yc,normal_pars_vertex:Jc,normal_vertex:Zc,normalmap_pars_fragment:$c,clearcoat_normal_fragment_begin:Kc,clearcoat_normal_fragment_maps:Qc,clearcoat_pars_fragment:ed,iridescence_pars_fragment:td,opaque_fragment:rd,packing:id,premultiplied_alpha_fragment:ad,project_vertex:nd,dithering_fragment:sd,dithering_pars_fragment:od,roughnessmap_fragment:ld,roughnessmap_pars_fragment:hd,shadowmap_pars_fragment:ud,shadowmap_pars_vertex:cd,shadowmap_vertex:dd,shadowmask_pars_fragment:pd,skinbase_vertex:fd,skinning_pars_vertex:md,skinning_vertex:gd,skinnormal_vertex:_d,specularmap_fragment:vd,specularmap_pars_fragment:xd,tonemapping_fragment:Md,tonemapping_pars_fragment:yd,transmission_fragment:Sd,transmission_pars_fragment:Ed,uv_pars_fragment:Td,uv_pars_vertex:bd,uv_vertex:wd,worldpos_vertex:Ad,background_vert:Rd,background_frag:Cd,backgroundCube_vert:Pd,backgroundCube_frag:Ld,cube_vert:Id,cube_frag:Dd,depth_vert:Ud,depth_frag:Nd,distanceRGBA_vert:Od,distanceRGBA_frag:Fd,equirect_vert:zd,equirect_frag:Bd,linedashed_vert:kd,linedashed_frag:Vd,meshbasic_vert:Gd,meshbasic_frag:Hd,meshlambert_vert:Wd,meshlambert_frag:Xd,meshmatcap_vert:jd,meshmatcap_frag:qd,meshnormal_vert:Yd,meshnormal_frag:Jd,meshphong_vert:Zd,meshphong_frag:$d,meshphysical_vert:Kd,meshphysical_frag:Qd,meshtoon_vert:ep,meshtoon_frag:tp,points_vert:rp,points_frag:ip,shadow_vert:ap,shadow_frag:np,sprite_vert:sp,sprite_frag:op},Se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},or={basic:{uniforms:zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:zt([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:zt([Se.lights,Se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};or.physical={uniforms:zt([or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Fa={r:0,b:0,g:0},jr=new sr,lp=new ot;function hp(e,t,r,i,a,n,s){let o=new tt(0),l=n===!0?0:1,h,u,c=null,d=0,f=null;function _(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?r:t).get(M)),M}function g(T){let M=!1,b=_(T);b===null?p(o,l):b&&b.isColor&&(p(b,1),M=!0);let B=e.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,s):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(T,M){let b=_(M);b&&(b.isCubeTexture||b.mapping===sa)?(u===void 0&&(u=new st(new Hr(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:yi(or.backgroundCube.uniforms),vertexShader:or.backgroundCube.vertexShader,fragmentShader:or.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),jr.copy(M.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lp.makeRotationFromEuler(jr)),u.material.toneMapped=nt.getTransfer(b.colorSpace)!==ct,(c!==b||d!==b.version||f!==e.toneMapping)&&(u.material.needsUpdate=!0,c=b,d=b.version,f=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new st(new Oa(2,2),new tr({name:"BackgroundMaterial",uniforms:yi(or.background.uniforms),vertexShader:or.background.vertexShader,fragmentShader:or.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=nt.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||d!==b.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,c=b,d=b.version,f=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function p(T,M){T.getRGB(Fa,Vo(e)),i.buffers.color.setClear(Fa.r,Fa.g,Fa.b,M,s)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:g,addToRenderList:m}}function up(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null),n=a,s=!1;function o(E,P,k,W,X){let $=!1,Y=c(W,k,P);n!==Y&&(n=Y,h(n.object)),$=f(E,W,k,X),$&&_(E,W,k,X),X!==null&&t.update(X,e.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,b(E,P,k,W),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return e.createVertexArray()}function h(E){return e.bindVertexArray(E)}function u(E){return e.deleteVertexArray(E)}function c(E,P,k){let W=k.wireframe===!0,X=i[E.id];X===void 0&&(X={},i[E.id]=X);let $=X[P.id];$===void 0&&($={},X[P.id]=$);let Y=$[W];return Y===void 0&&(Y=d(l()),$[W]=Y),Y}function d(E){let P=[],k=[],W=[];for(let X=0;X<r;X++)P[X]=0,k[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:W,object:E,attributes:{},index:null}}function f(E,P,k,W){let X=n.attributes,$=P.attributes,Y=0,oe=k.getAttributes();for(let j in oe)if(oe[j].location>=0){let ge=X[j],ye=$[j];if(ye===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ye=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ye=E.instanceColor)),ge===void 0||ge.attribute!==ye||ye&&ge.data!==ye.data)return!0;Y++}return n.attributesNum!==Y||n.index!==W}function _(E,P,k,W){let X={},$=P.attributes,Y=0,oe=k.getAttributes();for(let j in oe)if(oe[j].location>=0){let ge=$[j];ge===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));let ye={};ye.attribute=ge,ge&&ge.data&&(ye.data=ge.data),X[j]=ye,Y++}n.attributes=X,n.attributesNum=Y,n.index=W}function g(){let E=n.newAttributes;for(let P=0,k=E.length;P<k;P++)E[P]=0}function m(E){p(E,0)}function p(E,P){let k=n.newAttributes,W=n.enabledAttributes,X=n.attributeDivisors;k[E]=1,W[E]===0&&(e.enableVertexAttribArray(E),W[E]=1),X[E]!==P&&(e.vertexAttribDivisor(E,P),X[E]=P)}function T(){let E=n.newAttributes,P=n.enabledAttributes;for(let k=0,W=P.length;k<W;k++)P[k]!==E[k]&&(e.disableVertexAttribArray(k),P[k]=0)}function M(E,P,k,W,X,$,Y){Y===!0?e.vertexAttribIPointer(E,P,k,X,$):e.vertexAttribPointer(E,P,k,W,X,$)}function b(E,P,k,W){g();let X=W.attributes,$=k.getAttributes(),Y=P.defaultAttributeValues;for(let oe in $){let j=$[oe];if(j.location>=0){let ge=X[oe];if(ge===void 0&&(oe==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),oe==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor)),ge!==void 0){let ye=ge.normalized,He=ge.itemSize,Ye=t.get(ge);if(Ye===void 0)continue;let N=Ye.buffer,ie=Ye.type,Pe=Ye.bytesPerElement,xe=ie===e.INT||ie===e.UNSIGNED_INT||ge.gpuType===mn;if(ge.isInterleavedBufferAttribute){let se=ge.data,Ue=se.stride,ze=ge.offset;if(se.isInstancedInterleavedBuffer){for(let Be=0;Be<j.locationSize;Be++)p(j.location+Be,se.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Be=0;Be<j.locationSize;Be++)m(j.location+Be);e.bindBuffer(e.ARRAY_BUFFER,N);for(let Be=0;Be<j.locationSize;Be++)M(j.location+Be,He/j.locationSize,ie,ye,Ue*Pe,(ze+He/j.locationSize*Be)*Pe,xe)}else{if(ge.isInstancedBufferAttribute){for(let se=0;se<j.locationSize;se++)p(j.location+se,ge.meshPerAttribute);E.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let se=0;se<j.locationSize;se++)m(j.location+se);e.bindBuffer(e.ARRAY_BUFFER,N);for(let se=0;se<j.locationSize;se++)M(j.location+se,He/j.locationSize,ie,ye,He*Pe,He/j.locationSize*se*Pe,xe)}}else if(Y!==void 0){let ye=Y[oe];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(j.location,ye);break;case 3:e.vertexAttrib3fv(j.location,ye);break;case 4:e.vertexAttrib4fv(j.location,ye);break;default:e.vertexAttrib1fv(j.location,ye)}}}}T()}function B(){F();for(let E in i){let P=i[E];for(let k in P){let W=P[k];for(let X in W)u(W[X].object),delete W[X];delete P[k]}delete i[E]}}function R(E){if(i[E.id]===void 0)return;let P=i[E.id];for(let k in P){let W=P[k];for(let X in W)u(W[X].object),delete W[X];delete P[k]}delete i[E.id]}function C(E){for(let P in i){let k=i[P];if(k[E.id]===void 0)continue;let W=k[E.id];for(let X in W)u(W[X].object),delete W[X];delete k[E.id]}}function F(){S(),s=!0,n!==a&&(n=a,h(n.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:F,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:T}}function cp(e,t,r){let i;function a(h){i=h}function n(h,u){e.drawArrays(i,h,u),r.update(u,i,1)}function s(h,u,c){c!==0&&(e.drawArraysInstanced(i,h,u,c),r.update(u,i,c))}function o(h,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];r.update(d,i,1)}function l(h,u,c,d){if(c===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<h.length;_++)s(h[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,c);let _=0;for(let g=0;g<c;g++)_+=u[g]*d[g];r.update(_,i,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dp(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==$t&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let F=C===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==cr&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ar&&!F)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=r.logarithmicDepthBuffer===!0,d=r.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,R=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:B,maxSamples:R}}function pp(e){let t=this,r=null,i=0,a=!1,n=!1,s=new Wr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let f=c.length!==0||d||i!==0||a;return a=d,i=c.length,f},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(c,d){r=u(c,d,0)},this.setState=function(c,d,f){let _=c.clippingPlanes,g=c.clipIntersection,m=c.clipShadows,p=e.get(c);if(!a||_===null||_.length===0||n&&!m)n?u(null):h();else{let T=n?0:i,M=T*4,b=p.clippingState||null;l.value=b,b=u(_,d,M,f);for(let B=0;B!==M;++B)b[B]=r[B];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,d,f,_){let g=c!==null?c.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=f;M!==g;++M,b+=4)s.copy(c[M]).applyMatrix4(T,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function fp(e){let t=new WeakMap;function r(s,o){return o===cn?s.mapping=ti:o===dn&&(s.mapping=ri),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===cn||o===dn)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new bu(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),r(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}var qo=class extends Go{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ti=4,Yo=[.125,.215,.35,.446,.526,.582],qr=20,Ms=new qo,Jo=new tt,ys=null,Ss=0,Es=0,Ts=!1,Yr=(1+Math.sqrt(5))/2,bi=1/Yr,Zo=[new I(-Yr,bi,0),new I(Yr,bi,0),new I(-bi,0,Yr),new I(bi,0,Yr),new I(0,Yr,-bi),new I(0,Yr,bi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100){ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel(),Ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,Ss,Es),this._renderer.xr.enabled=Ts,e.scissorTest=!1,za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ti||e.mapping===ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel(),Ts=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ir,minFilter:ir,generateMipmaps:!1,type:Ni,format:$t,colorSpace:si,depthBuffer:!1},i=Ko(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ko(e,t,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mp(a)),this._blurMaterial=gp(a,e,t)}return i}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Ms)}_sceneToCubeUV(e,t,r,i){let a=new Zt(90,1,t,r),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Jo),o.toneMapping=br,o.autoClear=!1;let u=new wa({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),c=new st(new Hr,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(Jo),d=!0);for(let _=0;_<6;_++){let g=_%3;g===0?(a.up.set(0,n[_],0),a.lookAt(s[_],0,0)):g===1?(a.up.set(0,0,n[_]),a.lookAt(0,s[_],0)):(a.up.set(0,n[_],0),a.lookAt(0,0,s[_]));let m=this._cubeSize;za(i,g*m,_>2?m:0,m,m),o.setRenderTarget(i),d&&o.render(c,a),o.render(e,a)}c.geometry.dispose(),c.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===ti||e.mapping===ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qo());let a=i?this._cubemapMaterial:this._equirectMaterial,n=new st(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;za(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(n,Ms)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Zo[(i-a-1)%Zo.length];this._blur(e,a-1,a,n,s)}t.autoClear=r}_blur(e,t,r,i,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,r,i,"latitudinal",a),this._halfBlur(n,e,r,r,i,"longitudinal",a)}_halfBlur(e,t,r,i,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[i],l),c=l.uniforms,d=this._sizeLods[r]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*qr-1),_=a/f,g=isFinite(a)?1+Math.floor(h*_):qr;g>qr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qr}`);let m=[],p=0;for(let R=0;R<qr;++R){let C=R/_,F=Math.exp(-C*C/2);m.push(F),R===0?p+=F:R<g&&(p+=2*F)}for(let R=0;R<m.length;R++)m[R]=m[R]/p;c.envMap.value=e.texture,c.samples.value=g,c.weights.value=m,c.latitudinal.value=n==="latitudinal",s&&(c.poleAxis.value=s);let{_lodMax:T}=this;c.dTheta.value=f,c.mipInt.value=T-r;let M=this._sizeLods[i],b=3*M*(i>T-Ti?i-T+Ti:0),B=4*(this._cubeSize-M);za(t,b,B,3*M,2*M),o.setRenderTarget(t),o.render(u,Ms)}};function mp(e){let t=[],r=[],i=[],a=e,n=e-Ti+1+Yo.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);r.push(o);let l=1/o;s>e-Ti?l=Yo[s-e+Ti-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),u=-h,c=1+h,d=[u,u,c,u,c,c,u,u,c,c,u,c],f=6,_=6,g=3,m=2,p=1,T=new Float32Array(g*_*f),M=new Float32Array(m*_*f),b=new Float32Array(p*_*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,F=R>2?0:-1,S=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];T.set(S,g*_*R),M.set(d,m*_*R);let E=[R,R,R,R,R,R];b.set(E,p*_*R)}let B=new Nt;B.setAttribute("position",new Ft(T,g)),B.setAttribute("uv",new Ft(M,m)),B.setAttribute("faceIndex",new Ft(b,p)),t.push(B),a>Ti&&a--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function Ko(e,t,r){let i=new zr(e,t,r);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function za(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function gp(e,t,r){let i=new Float32Array(qr),a=new I(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Qo(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function el(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function bs(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _p(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===cn||l===dn,u=l===ti||l===ri;if(h||u){let c=t.get(o),d=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return r===null&&(r=new $o(e)),c=h?r.fromEquirectangular(o,c):r.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{let f=o.image;return h&&f&&f.height>0||u&&f&&a(f)?(r===null&&(r=new $o(e)),c=h?r.fromEquirectangular(o):r.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",n),c.texture):null}}}return o}function a(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function vp(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Fi("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function xp(e,t,r,i){let a={},n=new WeakMap;function s(c){let d=c.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",s),delete a[d.id];let f=n.get(d);f&&(t.remove(f),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,r.memory.geometries--}function o(c,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,r.memory.geometries++),d}function l(c){let d=c.attributes;for(let _ in d)t.update(d[_],e.ARRAY_BUFFER);let f=c.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],e.ARRAY_BUFFER)}}function h(c){let d=[],f=c.index,_=c.attributes.position,g=0;if(f!==null){let T=f.array;g=f.version;for(let M=0,b=T.length;M<b;M+=3){let B=T[M+0],R=T[M+1],C=T[M+2];d.push(B,R,R,C,C,B)}}else if(_!==void 0){let T=_.array;g=_.version;for(let M=0,b=T.length/3-1;M<b;M+=3){let B=M+0,R=M+1,C=M+2;d.push(B,R,R,C,C,B)}}else return;let m=new(go(d)?Fo:Oo)(d,1);m.version=g;let p=n.get(c);p&&t.remove(p),n.set(c,m)}function u(c){let d=n.get(c);if(d){let f=c.index;f!==null&&d.version<f.version&&h(c)}else h(c);return n.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Mp(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(i,f,n,d*s),r.update(f,i,1)}function h(d,f,_){_!==0&&(e.drawElementsInstanced(i,f,n,d*s,_),r.update(f,i,_))}function u(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,n,d,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];r.update(g,i,1)}function c(d,f,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/s,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,n,d,0,g,0,_);let p=0;for(let T=0;T<_;T++)p+=f[T]*g[T];r.update(p,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function yp(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Sp(e,t,r){let i=new WeakMap,a=new Et;function n(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==c){let f=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;_===!0&&(b=1),g===!0&&(b=2),m===!0&&(b=3);let B=o.attributes.position.count*b,R=1;B>t.maxTextureSize&&(R=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);let C=new Float32Array(B*R*4*c),F=new To(C,B,R,c);F.type=ar,F.needsUpdate=!0;let S=b*4;for(let E=0;E<c;E++){let P=p[E],k=T[E],W=M[E],X=B*R*4*E;for(let $=0;$<P.count;$++){let Y=$*S;_===!0&&(a.fromBufferAttribute(P,$),C[X+Y+0]=a.x,C[X+Y+1]=a.y,C[X+Y+2]=a.z,C[X+Y+3]=0),g===!0&&(a.fromBufferAttribute(k,$),C[X+Y+4]=a.x,C[X+Y+5]=a.y,C[X+Y+6]=a.z,C[X+Y+7]=0),m===!0&&(a.fromBufferAttribute(W,$),C[X+Y+8]=a.x,C[X+Y+9]=a.y,C[X+Y+10]=a.z,C[X+Y+11]=W.itemSize===4?a.w:1)}}d={count:c,texture:F,size:new Me(B,R)},i.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let f=0;for(let g=0;g<h.length;g++)f+=h[g];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Ep(e,t,r,i){let a=new WeakMap;function n(l){let h=i.render.frame,u=l.geometry,c=t.get(l,u);if(a.get(c)!==h&&(t.update(c),a.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return c}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:n,dispose:s}}var tl=class extends Yt{constructor(e,t,r,i,a,n,s,o,l,h=ai){if(h!==ai&&h!==ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===ai&&(r=Fr),r===void 0&&h===ni&&(r=ii),super(null,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Vt,this.minFilter=o!==void 0?o:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rl=new Yt,il=new tl(1,1),al=new To,nl=new lu,sl=new Xo,ol=[],ll=[],hl=new Float32Array(16),ul=new Float32Array(9),cl=new Float32Array(4);function wi(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=ol[a];if(n===void 0&&(n=new Float32Array(a),ol[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function wt(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function At(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Ba(e,t){let r=ll[t];r===void 0&&(r=new Int32Array(t),ll[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Tp(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function bp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(wt(r,t))return;e.uniform2fv(this.addr,t),At(r,t)}}function wp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(wt(r,t))return;e.uniform3fv(this.addr,t),At(r,t)}}function Ap(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(wt(r,t))return;e.uniform4fv(this.addr,t),At(r,t)}}function Rp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(wt(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),At(r,t)}else{if(wt(r,i))return;cl.set(i),e.uniformMatrix2fv(this.addr,!1,cl),At(r,i)}}function Cp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(wt(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),At(r,t)}else{if(wt(r,i))return;ul.set(i),e.uniformMatrix3fv(this.addr,!1,ul),At(r,i)}}function Pp(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(wt(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),At(r,t)}else{if(wt(r,i))return;hl.set(i),e.uniformMatrix4fv(this.addr,!1,hl),At(r,i)}}function Lp(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Ip(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(wt(r,t))return;e.uniform2iv(this.addr,t),At(r,t)}}function Dp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(wt(r,t))return;e.uniform3iv(this.addr,t),At(r,t)}}function Up(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(wt(r,t))return;e.uniform4iv(this.addr,t),At(r,t)}}function Np(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Op(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(wt(r,t))return;e.uniform2uiv(this.addr,t),At(r,t)}}function Fp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(wt(r,t))return;e.uniform3uiv(this.addr,t),At(r,t)}}function zp(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(wt(r,t))return;e.uniform4uiv(this.addr,t),At(r,t)}}function Bp(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(il.compareFunction=po,n=il):n=rl,r.setTexture2D(t||n,a)}function kp(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||nl,a)}function Vp(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||sl,a)}function Gp(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||al,a)}function Hp(e){switch(e){case 5126:return Tp;case 35664:return bp;case 35665:return wp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Ip;case 35668:case 35672:return Dp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return Op;case 36295:return Fp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Gp}}function Wp(e,t){e.uniform1fv(this.addr,t)}function Xp(e,t){let r=wi(t,this.size,2);e.uniform2fv(this.addr,r)}function jp(e,t){let r=wi(t,this.size,3);e.uniform3fv(this.addr,r)}function qp(e,t){let r=wi(t,this.size,4);e.uniform4fv(this.addr,r)}function Yp(e,t){let r=wi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Jp(e,t){let r=wi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Zp(e,t){let r=wi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function $p(e,t){e.uniform1iv(this.addr,t)}function Kp(e,t){e.uniform2iv(this.addr,t)}function Qp(e,t){e.uniform3iv(this.addr,t)}function ef(e,t){e.uniform4iv(this.addr,t)}function tf(e,t){e.uniform1uiv(this.addr,t)}function rf(e,t){e.uniform2uiv(this.addr,t)}function af(e,t){e.uniform3uiv(this.addr,t)}function nf(e,t){e.uniform4uiv(this.addr,t)}function sf(e,t,r){let i=this.cache,a=t.length,n=Ba(r,a);wt(i,n)||(e.uniform1iv(this.addr,n),At(i,n));for(let s=0;s!==a;++s)r.setTexture2D(t[s]||rl,n[s])}function of(e,t,r){let i=this.cache,a=t.length,n=Ba(r,a);wt(i,n)||(e.uniform1iv(this.addr,n),At(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||nl,n[s])}function lf(e,t,r){let i=this.cache,a=t.length,n=Ba(r,a);wt(i,n)||(e.uniform1iv(this.addr,n),At(i,n));for(let s=0;s!==a;++s)r.setTextureCube(t[s]||sl,n[s])}function hf(e,t,r){let i=this.cache,a=t.length,n=Ba(r,a);wt(i,n)||(e.uniform1iv(this.addr,n),At(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||al,n[s])}function uf(e){switch(e){case 5126:return Wp;case 35664:return Xp;case 35665:return jp;case 35666:return qp;case 35674:return Yp;case 35675:return Jp;case 35676:return Zp;case 5124:case 35670:return $p;case 35667:case 35671:return Kp;case 35668:case 35672:return Qp;case 35669:case 35673:return ef;case 5125:return tf;case 36294:return rf;case 36295:return af;case 36296:return nf;case 35678:case 36198:case 36298:case 36306:case 35682:return sf;case 35679:case 36299:case 36307:return of;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return hf}}var cf=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Hp(t.type)}},df=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uf(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},ws=/(\w+)(\])?(\[|\.)?/g;function dl(e,t){e.seq.push(t),e.map[t.id]=t}function ff(e,t,r){let i=e.name,a=i.length;for(ws.lastIndex=0;;){let n=ws.exec(i),s=ws.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){dl(r,h===void 0?new cf(o,e,t):new df(o,e,t));break}else{let u=r.map[o];u===void 0&&(u=new pf(o),dl(r,u)),r=u}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let a=e.getActiveUniform(t,i),n=e.getUniformLocation(t,a.name);ff(a,n,this)}}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function pl(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var mf=37297,gf=0;function _f(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var fl=new et;function vf(e){nt._getMatrix(fl,nt.workingColorSpace,e);let t=`mat3( ${fl.elements.map(r=>r.toFixed(4))} )`;switch(nt.getTransfer(e)){case ma:return[t,"LinearTransferOETF"];case ct:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ml(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+_f(e.getShaderSource(t),s)}else return a}function xf(e,t){let r=vf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function Mf(e,t){let r;switch(t){case Oh:r="Linear";break;case Fh:r="Reinhard";break;case zh:r="Cineon";break;case Zs:r="ACESFilmic";break;case kh:r="AgX";break;case Vh:r="Neutral";break;case Bh:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Va=new I;function yf(){nt.getLuminanceCoefficients(Va);let e=Va.x.toFixed(4),t=Va.y.toFixed(4),r=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)}function Ef(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Tf(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function Xi(e){return e!==""}function gl(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _l(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function As(e){return e.replace(bf,Af)}var wf=new Map;function Af(e,t){let r=Ke[t];if(r===void 0){let i=wf.get(t);if(i!==void 0)r=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return As(r)}var Rf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(e){return e.replace(Rf,Cf)}function Cf(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function xl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pf(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ws?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Xs?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ur&&(t="SHADOWMAP_TYPE_VSM"),t}function Lf(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ti:case ri:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function If(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case ri:t="ENVMAP_MODE_REFRACTION";break}return t}function Df(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Js:t="ENVMAP_BLENDING_MULTIPLY";break;case Uh:t="ENVMAP_BLENDING_MIX";break;case Nh:t="ENVMAP_BLENDING_ADD";break}return t}function Uf(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),7*16)),texelHeight:i,maxMip:r}}function Nf(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=Pf(r),h=Lf(r),u=If(r),c=Df(r),d=Uf(r),f=Sf(r),_=Ef(n),g=a.createProgram(),m,p,T=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(Xi).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(Xi).join(`
`),p.length>0&&(p+=`
`)):(m=[xl(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+u:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),p=[xl(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+u:"",r.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==br?"#define TONE_MAPPING":"",r.toneMapping!==br?Ke.tonemapping_pars_fragment:"",r.toneMapping!==br?Mf("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,xf("linearToOutputTexel",r.outputColorSpace),yf(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Xi).join(`
`)),s=As(s),s=gl(s,r),s=_l(s,r),o=As(o),o=gl(o,r),o=_l(o,r),s=vl(s),o=vl(o),r.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",r.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=T+m+s,b=T+p+o,B=pl(a,a.VERTEX_SHADER,M),R=pl(a,a.FRAGMENT_SHADER,b);a.attachShader(g,B),a.attachShader(g,R),r.index0AttributeName!==void 0?a.bindAttribLocation(g,0,r.index0AttributeName):r.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function C(P){if(e.debug.checkShaderErrors){let k=a.getProgramInfoLog(g).trim(),W=a.getShaderInfoLog(B).trim(),X=a.getShaderInfoLog(R).trim(),$=!0,Y=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,B,R);else{let oe=ml(a,B,"vertex"),j=ml(a,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+oe+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(W===""||X==="")&&(Y=!1);Y&&(P.diagnostics={runnable:$,programLog:k,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:p}})}a.deleteShader(B),a.deleteShader(R),F=new ka(a,g),S=Tf(a,g)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let E=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=a.getProgramParameter(g,mf)),E},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=gf++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=R,this}var Of=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(r),n=this._getShaderCacheForMaterial(e);return n.has(i)===!1&&(n.add(i),i.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new zf(e),t.set(e,r)),r}},zf=class{constructor(e){this.id=Of++,this.code=e,this.usedTimes=0}};function Bf(e,t,r,i,a,n,s){let o=new Ro,l=new Ff,h=new Set,u=[],c=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,E,P,k,W){let X=k.fog,$=W.geometry,Y=S.isMeshStandardMaterial?k.environment:null,oe=(S.isMeshStandardMaterial?r:t).get(S.envMap||Y),j=oe&&oe.mapping===sa?oe.image.height:null,ge=_[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,He=ye!==void 0?ye.length:0,Ye=0;$.morphAttributes.position!==void 0&&(Ye=1),$.morphAttributes.normal!==void 0&&(Ye=2),$.morphAttributes.color!==void 0&&(Ye=3);let N,ie,Pe,xe;if(ge){let ee=or[ge];N=ee.vertexShader,ie=ee.fragmentShader}else N=S.vertexShader,ie=S.fragmentShader,l.update(S),Pe=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);let se=e.getRenderTarget(),Ue=e.state.buffers.depth.getReversed(),ze=W.isInstancedMesh===!0,Be=W.isBatchedMesh===!0,q=!!S.map,ae=!!S.matcap,w=!!oe,Le=!!S.aoMap,ce=!!S.lightMap,Ie=!!S.bumpMap,he=!!S.normalMap,Xe=!!S.displacementMap,Ee=!!S.emissiveMap,De=!!S.metalnessMap,A=!!S.roughnessMap,v=S.anisotropy>0,O=S.clearcoat>0,K=S.dispersion>0,te=S.iridescence>0,J=S.sheen>0,Ne=S.transmission>0,ve=v&&!!S.anisotropyMap,be=O&&!!S.clearcoatMap,We=O&&!!S.clearcoatNormalMap,fe=O&&!!S.clearcoatRoughnessMap,Ce=te&&!!S.iridescenceMap,rt=te&&!!S.iridescenceThicknessMap,Ae=J&&!!S.sheenColorMap,we=J&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Qe=!!S.specularColorMap,mt=!!S.specularIntensityMap,U=Ne&&!!S.transmissionMap,me=Ne&&!!S.thicknessMap,Z=!!S.gradientMap,re=!!S.alphaMap,Te=S.alphaTest>0,y=!!S.alphaHash,V=!!S.extensions,Q=br;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Q=e.toneMapping);let ue={shaderID:ge,shaderType:S.type,shaderName:S.name,vertexShader:N,fragmentShader:ie,defines:S.defines,customVertexShaderID:Pe,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Be,batchingColor:Be&&W._colorsTexture!==null,instancing:ze,instancingColor:ze&&W.instanceColor!==null,instancingMorph:ze&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:si,alphaToCoverage:!!S.alphaToCoverage,map:q,matcap:ae,envMap:w,envMapMode:w&&oe.mapping,envMapCubeUVHeight:j,aoMap:Le,lightMap:ce,bumpMap:Ie,normalMap:he,displacementMap:d&&Xe,emissiveMap:Ee,normalMapObjectSpace:he&&S.normalMapType===Xh,normalMapTangentSpace:he&&S.normalMapType===uo,metalnessMap:De,roughnessMap:A,anisotropy:v,anisotropyMap:ve,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:We,clearcoatRoughnessMap:fe,dispersion:K,iridescence:te,iridescenceMap:Ce,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:Ae,sheenRoughnessMap:we,specularMap:Je,specularColorMap:Qe,specularIntensityMap:mt,transmission:Ne,transmissionMap:U,thicknessMap:me,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:re,alphaTest:Te,alphaHash:y,combine:S.combine,mapUv:q&&g(S.map.channel),aoMapUv:Le&&g(S.aoMap.channel),lightMapUv:ce&&g(S.lightMap.channel),bumpMapUv:Ie&&g(S.bumpMap.channel),normalMapUv:he&&g(S.normalMap.channel),displacementMapUv:Xe&&g(S.displacementMap.channel),emissiveMapUv:Ee&&g(S.emissiveMap.channel),metalnessMapUv:De&&g(S.metalnessMap.channel),roughnessMapUv:A&&g(S.roughnessMap.channel),anisotropyMapUv:ve&&g(S.anisotropyMap.channel),clearcoatMapUv:be&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(S.sheenRoughnessMap.channel),specularMapUv:Je&&g(S.specularMap.channel),specularColorMapUv:Qe&&g(S.specularColorMap.channel),specularIntensityMapUv:mt&&g(S.specularIntensityMap.channel),transmissionMapUv:U&&g(S.transmissionMap.channel),thicknessMapUv:me&&g(S.thicknessMap.channel),alphaMapUv:re&&g(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(he||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(q||re),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:Ue,skinning:W.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:Ye,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Q,decodeVideoTexture:q&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===ct,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===ct,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===It,flipSided:S.side===Ot,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:V&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&S.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=h.has(1),ue.vertexUv2s=h.has(2),ue.vertexUv3s=h.has(3),h.clear(),ue}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)E.push(P),E.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(T(E,S),M(E,S),E.push(e.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function T(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let E=_[S.type],P;if(E){let k=or[E];P=yu.clone(k.uniforms)}else P=S.uniforms;return P}function B(S,E){let P;for(let k=0,W=u.length;k<W;k++){let X=u[k];if(X.cacheKey===E){P=X,++P.usedTimes;break}}return P===void 0&&(P=new Nf(e,E,S,n),u.push(P)),P}function R(S){if(--S.usedTimes===0){let E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:B,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:F}}function kf(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function Vf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Ml(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function yl(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(c,d,f,_,g,m){let p=e[t];return p===void 0?(p={id:c.id,object:c,geometry:d,material:f,groupOrder:_,renderOrder:c.renderOrder,z:g,group:m},e[t]=p):(p.id=c.id,p.object=c,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=c.renderOrder,p.z=g,p.group=m),t++,p}function o(c,d,f,_,g,m){let p=s(c,d,f,_,g,m);f.transmission>0?i.push(p):f.transparent===!0?a.push(p):r.push(p)}function l(c,d,f,_,g,m){let p=s(c,d,f,_,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?a.unshift(p):r.unshift(p)}function h(c,d){r.length>1&&r.sort(c||Vf),i.length>1&&i.sort(d||Ml),a.length>1&&a.sort(d||Ml)}function u(){for(let c=t,d=e.length;c<d;c++){let f=e[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:o,unshift:l,finish:u,sort:h}}function Gf(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new yl,e.set(i,[s])):a>=n.length?(s=new yl,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function Hf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new I,color:new tt};break;case"SpotLight":r={position:new I,direction:new I,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new I,color:new tt,distance:0,decay:0};break;case"HemisphereLight":r={direction:new I,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":r={color:new tt,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=r,r}}}function Wf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var Xf=0;function jf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function qf(e){let t=new Hf,r=Wf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let a=new I,n=new ot,s=new ot;function o(h){let u=0,c=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,T=0,M=0,b=0,B=0,R=0,C=0;h.sort(jf);for(let S=0,E=h.length;S<E;S++){let P=h[S],k=P.color,W=P.intensity,X=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=k.r*W,c+=k.g*W,d+=k.b*W;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],W);C++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,j=r.get(P);j.shadowIntensity=oe.intensity,j.shadowBias=oe.bias,j.shadowNormalBias=oe.normalBias,j.shadowRadius=oe.radius,j.shadowMapSize=oe.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=Y,f++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(W),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[g]=Y;let oe=P.shadow;if(P.map&&(i.spotLightMap[B]=P.map,B++,oe.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[g]=oe.matrix,P.castShadow){let j=r.get(P);j.shadowIntensity=oe.intensity,j.shadowBias=oe.bias,j.shadowNormalBias=oe.normalBias,j.shadowRadius=oe.radius,j.shadowMapSize=oe.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=$,b++}g++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(k).multiplyScalar(W),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Y,m++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let oe=P.shadow,j=r.get(P);j.shadowIntensity=oe.intensity,j.shadowBias=oe.bias,j.shadowNormalBias=oe.normalBias,j.shadowRadius=oe.radius,j.shadowMapSize=oe.mapSize,j.shadowCameraNear=oe.camera.near,j.shadowCameraFar=oe.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=P.shadow.matrix,M++}i.point[_]=Y,_++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(W),Y.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[p]=Y,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==f||F.pointLength!==_||F.spotLength!==g||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==T||F.numPointShadows!==M||F.numSpotShadows!==b||F.numSpotMaps!==B||F.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+B-R,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,F.directionalLength=f,F.pointLength=_,F.spotLength=g,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=T,F.numPointShadows=M,F.numSpotShadows=b,F.numSpotMaps=B,F.numLightProbes=C,i.version=Xf++)}function l(h,u){let c=0,d=0,f=0,_=0,g=0,m=u.matrixWorldInverse;for(let p=0,T=h.length;p<T;p++){let M=h[p];if(M.isDirectionalLight){let b=i.directional[c];b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),c++}else if(M.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Sl(e){let t=new qf(e),r=[],i=[];function a(u){h.camera=u,r.length=0,i.length=0}function n(u){r.push(u)}function s(u){i.push(u)}function o(){t.setup(r)}function l(u){t.setupView(r,u)}let h={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Yf(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Sl(e),t.set(a,[o])):n>=s.length?(o=new Sl(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var Jf=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zf=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$f=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Qf(e,t,r){let i=new xs,a=new Me,n=new Me,s=new Et,o=new Jf({depthPacking:Wh}),l=new Zf,h={},u=r.maxTextureSize,c={[Er]:Ot,[Ot]:Er,[It]:It},d=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:$f,fragmentShader:Kf}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Nt;_.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new st(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let p=this.type;this.render=function(R,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=e.getRenderTarget(),E=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),k=e.state;k.setBlending(Tr),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let W=p!==ur&&this.type===ur,X=p===ur&&this.type!==ur;for(let $=0,Y=R.length;$<Y;$++){let oe=R[$],j=oe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);let ge=j.getFrameExtents();if(a.multiply(ge),n.copy(j.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/ge.x),a.x=n.x*ge.x,j.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/ge.y),a.y=n.y*ge.y,j.mapSize.y=n.y)),j.map===null||W===!0||X===!0){let He=this.type!==ur?{minFilter:Vt,magFilter:Vt}:{};j.map!==null&&j.map.dispose(),j.map=new zr(a.x,a.y,He),j.map.texture.name=oe.name+".shadowMap",j.camera.updateProjectionMatrix()}e.setRenderTarget(j.map),e.clear();let ye=j.getViewportCount();for(let He=0;He<ye;He++){let Ye=j.getViewport(He);s.set(n.x*Ye.x,n.y*Ye.y,n.x*Ye.z,n.y*Ye.w),k.viewport(s),j.updateMatrices(oe,He),i=j.getFrustum(),b(C,F,j.camera,oe,this.type)}j.isPointLightShadow!==!0&&this.type===ur&&T(j,F),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(S,E,P)};function T(R,C){let F=t.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zr(a.x,a.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(C,null,F,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(C,null,F,f,g,null)}function M(R,C,F,S){let E=null,P=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)E=P;else if(E=F.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let k=E.uuid,W=C.uuid,X=h[k];X===void 0&&(X={},h[k]=X);let $=X[W];$===void 0&&($=E.clone(),X[W]=$,C.addEventListener("dispose",B)),E=$}if(E.visible=C.visible,E.wireframe=C.wireframe,S===ur?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:c[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,F.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=e.properties.get(E);k.light=F}return E}function b(R,C,F,S,E){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===ur)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let k=t.update(R),W=R.material;if(Array.isArray(W)){let X=k.groups;for(let $=0,Y=X.length;$<Y;$++){let oe=X[$],j=W[oe.materialIndex];if(j&&j.visible){let ge=M(R,j,S,E);R.onBeforeShadow(e,R,C,F,k,ge,oe),e.renderBufferDirect(F,null,k,ge,R,oe),R.onAfterShadow(e,R,C,F,k,ge,oe)}}}else if(W.visible){let X=M(R,W,S,E);R.onBeforeShadow(e,R,C,F,k,X,null),e.renderBufferDirect(F,null,k,X,R,null),R.onAfterShadow(e,R,C,F,k,X,null)}}let P=R.children;for(let k=0,W=P.length;k<W;k++)b(P[k],C,F,S,E)}function B(R){R.target.removeEventListener("dispose",B);for(let C in h){let F=h[C],S=R.target.uuid;S in F&&(F[S].dispose(),delete F[S])}}}var em={[an]:nn,[sn]:hn,[on]:un,[ei]:ln,[nn]:an,[hn]:sn,[un]:on,[ln]:ei};function tm(e,t){function r(){let U=!1,me=new Et,Z=null,re=new Et(0,0,0,0);return{setMask:function(Te){Z!==Te&&!U&&(e.colorMask(Te,Te,Te,Te),Z=Te)},setLocked:function(Te){U=Te},setClear:function(Te,y,V,Q,ue){ue===!0&&(Te*=Q,y*=Q,V*=Q),me.set(Te,y,V,Q),re.equals(me)===!1&&(e.clearColor(Te,y,V,Q),re.copy(me))},reset:function(){U=!1,Z=null,re.set(-1,0,0,0)}}}function i(){let U=!1,me=!1,Z=null,re=null,Te=null;return{setReversed:function(y){if(me!==y){let V=t.get("EXT_clip_control");me?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let Q=Te;Te=null,this.setClear(Q)}me=y},getReversed:function(){return me},setTest:function(y){y?se(e.DEPTH_TEST):Ue(e.DEPTH_TEST)},setMask:function(y){Z!==y&&!U&&(e.depthMask(y),Z=y)},setFunc:function(y){if(me&&(y=em[y]),re!==y){switch(y){case an:e.depthFunc(e.NEVER);break;case nn:e.depthFunc(e.ALWAYS);break;case sn:e.depthFunc(e.LESS);break;case ei:e.depthFunc(e.LEQUAL);break;case on:e.depthFunc(e.EQUAL);break;case ln:e.depthFunc(e.GEQUAL);break;case hn:e.depthFunc(e.GREATER);break;case un:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=y}},setLocked:function(y){U=y},setClear:function(y){Te!==y&&(me&&(y=1-y),e.clearDepth(y),Te=y)},reset:function(){U=!1,Z=null,re=null,Te=null,me=!1}}}function a(){let U=!1,me=null,Z=null,re=null,Te=null,y=null,V=null,Q=null,ue=null;return{setTest:function(ee){U||(ee?se(e.STENCIL_TEST):Ue(e.STENCIL_TEST))},setMask:function(ee){me!==ee&&!U&&(e.stencilMask(ee),me=ee)},setFunc:function(ee,_e,de){(Z!==ee||re!==_e||Te!==de)&&(e.stencilFunc(ee,_e,de),Z=ee,re=_e,Te=de)},setOp:function(ee,_e,de){(y!==ee||V!==_e||Q!==de)&&(e.stencilOp(ee,_e,de),y=ee,V=_e,Q=de)},setLocked:function(ee){U=ee},setClear:function(ee){ue!==ee&&(e.clearStencil(ee),ue=ee)},reset:function(){U=!1,me=null,Z=null,re=null,Te=null,y=null,V=null,Q=null,ue=null}}}let n=new r,s=new i,o=new a,l=new WeakMap,h=new WeakMap,u={},c={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,M=null,b=null,B=null,R=null,C=new tt(0,0,0),F=0,S=!1,E=null,P=null,k=null,W=null,X=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,j=e.getParameter(e.VERSION);j.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=oe>=1):j.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=oe>=2);let ge=null,ye={},He=e.getParameter(e.SCISSOR_BOX),Ye=e.getParameter(e.VIEWPORT),N=new Et().fromArray(He),ie=new Et().fromArray(Ye);function Pe(U,me,Z,re){let Te=new Uint8Array(4),y=e.createTexture();e.bindTexture(U,y),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let V=0;V<Z;V++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(me,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,Te):e.texImage2D(me+V,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return y}let xe={};xe[e.TEXTURE_2D]=Pe(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=Pe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=Pe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=Pe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(e.DEPTH_TEST),s.setFunc(ei),Ie(!1),he(Hs),se(e.CULL_FACE),Le(Tr);function se(U){u[U]!==!0&&(e.enable(U),u[U]=!0)}function Ue(U){u[U]!==!1&&(e.disable(U),u[U]=!1)}function ze(U,me){return c[U]!==me?(e.bindFramebuffer(U,me),c[U]=me,U===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=me),U===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=me),!0):!1}function Be(U,me){let Z=f,re=!1;if(U){Z=d.get(me),Z===void 0&&(Z=[],d.set(me,Z));let Te=U.textures;if(Z.length!==Te.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let y=0,V=Te.length;y<V;y++)Z[y]=e.COLOR_ATTACHMENT0+y;Z.length=Te.length,re=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,re=!0);re&&e.drawBuffers(Z)}function q(U){return _!==U?(e.useProgram(U),_=U,!0):!1}let ae={[Ur]:e.FUNC_ADD,[_h]:e.FUNC_SUBTRACT,[vh]:e.FUNC_REVERSE_SUBTRACT};ae[xh]=e.MIN,ae[Mh]=e.MAX;let w={[yh]:e.ZERO,[Sh]:e.ONE,[Eh]:e.SRC_COLOR,[tn]:e.SRC_ALPHA,[Ch]:e.SRC_ALPHA_SATURATE,[Ah]:e.DST_COLOR,[bh]:e.DST_ALPHA,[Th]:e.ONE_MINUS_SRC_COLOR,[rn]:e.ONE_MINUS_SRC_ALPHA,[Rh]:e.ONE_MINUS_DST_COLOR,[wh]:e.ONE_MINUS_DST_ALPHA,[Ph]:e.CONSTANT_COLOR,[Lh]:e.ONE_MINUS_CONSTANT_COLOR,[Ih]:e.CONSTANT_ALPHA,[Dh]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(U,me,Z,re,Te,y,V,Q,ue,ee){if(U===Tr){g===!0&&(Ue(e.BLEND),g=!1);return}if(g===!1&&(se(e.BLEND),g=!0),U!==gh){if(U!==m||ee!==S){if((p!==Ur||b!==Ur)&&(e.blendEquation(e.FUNC_ADD),p=Ur,b=Ur),ee)switch(U){case Qr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case js:e.blendFunc(e.ONE,e.ONE);break;case qs:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ys:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case js:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case qs:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ys:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,M=null,B=null,R=null,C.set(0,0,0),F=0,m=U,S=ee}return}Te=Te||me,y=y||Z,V=V||re,(me!==p||Te!==b)&&(e.blendEquationSeparate(ae[me],ae[Te]),p=me,b=Te),(Z!==T||re!==M||y!==B||V!==R)&&(e.blendFuncSeparate(w[Z],w[re],w[y],w[V]),T=Z,M=re,B=y,R=V),(Q.equals(C)===!1||ue!==F)&&(e.blendColor(Q.r,Q.g,Q.b,ue),C.copy(Q),F=ue),m=U,S=!1}function ce(U,me){U.side===It?Ue(e.CULL_FACE):se(e.CULL_FACE);let Z=U.side===Ot;me&&(Z=!Z),Ie(Z),U.blending===Qr&&U.transparent===!1?Le(Tr):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);let re=U.stencilWrite;o.setTest(re),re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):Ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(U){E!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),E=U)}function he(U){U!==fh?(se(e.CULL_FACE),U!==P&&(U===Hs?e.cullFace(e.BACK):U===mh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ue(e.CULL_FACE),P=U}function Xe(U){U!==k&&(Y&&e.lineWidth(U),k=U)}function Ee(U,me,Z){U?(se(e.POLYGON_OFFSET_FILL),(W!==me||X!==Z)&&(e.polygonOffset(me,Z),W=me,X=Z)):Ue(e.POLYGON_OFFSET_FILL)}function De(U){U?se(e.SCISSOR_TEST):Ue(e.SCISSOR_TEST)}function A(U){U===void 0&&(U=e.TEXTURE0+$-1),ge!==U&&(e.activeTexture(U),ge=U)}function v(U,me,Z){Z===void 0&&(ge===null?Z=e.TEXTURE0+$-1:Z=ge);let re=ye[Z];re===void 0&&(re={type:void 0,texture:void 0},ye[Z]=re),(re.type!==U||re.texture!==me)&&(ge!==Z&&(e.activeTexture(Z),ge=Z),e.bindTexture(U,me||xe[U]),re.type=U,re.texture=me)}function O(){let U=ye[ge];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{e.compressedTexImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{e.compressedTexImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{e.texSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{e.texSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{e.texStorage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{e.texStorage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{e.texImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{e.texImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){N.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),N.copy(U))}function we(U){ie.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function Je(U,me){let Z=h.get(me);Z===void 0&&(Z=new WeakMap,h.set(me,Z));let re=Z.get(U);re===void 0&&(re=e.getUniformBlockIndex(me,U.name),Z.set(U,re))}function Qe(U,me){let Z=h.get(me).get(U);l.get(me)!==Z&&(e.uniformBlockBinding(me,Z,U.__bindingPointIndex),l.set(me,Z))}function mt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},ge=null,ye={},c={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,T=null,M=null,b=null,B=null,R=null,C=new tt(0,0,0),F=0,S=!1,E=null,P=null,k=null,W=null,X=null,N.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:se,disable:Ue,bindFramebuffer:ze,drawBuffers:Be,useProgram:q,setBlending:Le,setMaterial:ce,setFlipSided:Ie,setCullFace:he,setLineWidth:Xe,setPolygonOffset:Ee,setScissorTest:De,activeTexture:A,bindTexture:v,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:te,texImage2D:Ce,texImage3D:rt,updateUBOMapping:Je,uniformBlockBinding:Qe,texStorage2D:We,texStorage3D:fe,texSubImage2D:J,texSubImage3D:Ne,compressedTexSubImage2D:ve,compressedTexSubImage3D:be,scissor:Ae,viewport:we,reset:mt}}function El(e,t,r,i){let a=rm(i);switch(r){case to:return e*t;case io:return e*t;case ao:return e*t*2;case vn:return e*t/a.components*a.byteLength;case xn:return e*t/a.components*a.byteLength;case no:return e*t*2/a.components*a.byteLength;case Mn:return e*t*2/a.components*a.byteLength;case ro:return e*t*3/a.components*a.byteLength;case $t:return e*t*4/a.components*a.byteLength;case yn:return e*t*4/a.components*a.byteLength;case ha:case ua:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ca:case da:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case En:case bn:return Math.max(e,16)*Math.max(t,8)/4;case Sn:case Tn:return Math.max(e,8)*Math.max(t,8)/2;case wn:case An:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ln:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case In:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Dn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Un:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Nn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case On:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Fn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case zn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Bn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case kn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Vn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Gn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case pa:case Hn:case Wn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case so:case Xn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jn:case qn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function rm(e){switch(e){case cr:case Ks:return{byteLength:1,components:1};case Ui:case Qs:case Ni:return{byteLength:2,components:1};case gn:case _n:return{byteLength:2,components:4};case Fr:case mn:case ar:return{byteLength:4,components:1};case eo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function im(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Me,u=new WeakMap,c,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return f?new OffscreenCanvas(A,v):_a("canvas")}function g(A,v,O){let K=1,te=De(A);if((te.width>O||te.height>O)&&(K=O/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(K*te.width),Ne=Math.floor(K*te.height);c===void 0&&(c=_(J,Ne));let ve=v?_(J,Ne):c;return ve.width=J,ve.height=Ne,ve.getContext("2d").drawImage(A,0,0,J,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Ne+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){e.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(A,v,O,K,te=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=v;if(v===e.RED&&(O===e.FLOAT&&(J=e.R32F),O===e.HALF_FLOAT&&(J=e.R16F),O===e.UNSIGNED_BYTE&&(J=e.R8)),v===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(J=e.R8UI),O===e.UNSIGNED_SHORT&&(J=e.R16UI),O===e.UNSIGNED_INT&&(J=e.R32UI),O===e.BYTE&&(J=e.R8I),O===e.SHORT&&(J=e.R16I),O===e.INT&&(J=e.R32I)),v===e.RG&&(O===e.FLOAT&&(J=e.RG32F),O===e.HALF_FLOAT&&(J=e.RG16F),O===e.UNSIGNED_BYTE&&(J=e.RG8)),v===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(J=e.RG8UI),O===e.UNSIGNED_SHORT&&(J=e.RG16UI),O===e.UNSIGNED_INT&&(J=e.RG32UI),O===e.BYTE&&(J=e.RG8I),O===e.SHORT&&(J=e.RG16I),O===e.INT&&(J=e.RG32I)),v===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(J=e.RGB8UI),O===e.UNSIGNED_SHORT&&(J=e.RGB16UI),O===e.UNSIGNED_INT&&(J=e.RGB32UI),O===e.BYTE&&(J=e.RGB8I),O===e.SHORT&&(J=e.RGB16I),O===e.INT&&(J=e.RGB32I)),v===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),O===e.UNSIGNED_INT&&(J=e.RGBA32UI),O===e.BYTE&&(J=e.RGBA8I),O===e.SHORT&&(J=e.RGBA16I),O===e.INT&&(J=e.RGBA32I)),v===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),v===e.RGBA){let Ne=te?ma:nt.getTransfer(K);O===e.FLOAT&&(J=e.RGBA32F),O===e.HALF_FLOAT&&(J=e.RGBA16F),O===e.UNSIGNED_BYTE&&(J=Ne===ct?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(A,v){let O;return A?v===null||v===Fr||v===ii?O=e.DEPTH24_STENCIL8:v===ar?O=e.DEPTH32F_STENCIL8:v===Ui&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fr||v===ii?O=e.DEPTH_COMPONENT24:v===ar?O=e.DEPTH_COMPONENT32F:v===Ui&&(O=e.DEPTH_COMPONENT16),O}function B(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Vt&&A.minFilter!==ir?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function R(A){let v=A.target;v.removeEventListener("dispose",R),F(v),v.isVideoTexture&&u.delete(v)}function C(A){let v=A.target;v.removeEventListener("dispose",C),E(v)}function F(A){let v=i.get(A);if(v.__webglInit===void 0)return;let O=A.source,K=d.get(O);if(K){let te=K[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(A),Object.keys(K).length===0&&d.delete(O)}i.remove(A)}function S(A){let v=i.get(A);e.deleteTexture(v.__webglTexture);let O=A.source,K=d.get(O);delete K[v.__cacheKey],s.memory.textures--}function E(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let te=0;te<v.__webglFramebuffer[K].length;te++)e.deleteFramebuffer(v.__webglFramebuffer[K][te]);else e.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)e.deleteFramebuffer(v.__webglFramebuffer[K]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&e.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&e.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let K=0,te=O.length;K<te;K++){let J=i.get(O[K]);J.__webglTexture&&(e.deleteTexture(J.__webglTexture),s.memory.textures--),i.remove(O[K])}i.remove(A)}let P=0;function k(){P=0}function W(){let A=P;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),P+=1,A}function X(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function $(A,v){let O=i.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(O,A,v);return}}r.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+v)}function Y(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){ie(O,A,v);return}r.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+v)}function oe(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){ie(O,A,v);return}r.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+v)}function j(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Pe(O,A,v);return}r.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+v)}let ge={[oa]:e.REPEAT,[Nr]:e.CLAMP_TO_EDGE,[pn]:e.MIRRORED_REPEAT},ye={[Vt]:e.NEAREST,[Gh]:e.NEAREST_MIPMAP_NEAREST,[la]:e.NEAREST_MIPMAP_LINEAR,[ir]:e.LINEAR,[fn]:e.LINEAR_MIPMAP_NEAREST,[Or]:e.LINEAR_MIPMAP_LINEAR},He={[jh]:e.NEVER,[Kh]:e.ALWAYS,[qh]:e.LESS,[po]:e.LEQUAL,[Yh]:e.EQUAL,[$h]:e.GEQUAL,[Jh]:e.GREATER,[Zh]:e.NOTEQUAL};function Ye(A,v){if(v.type===ar&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ir||v.magFilter===fn||v.magFilter===la||v.magFilter===Or||v.minFilter===ir||v.minFilter===fn||v.minFilter===la||v.minFilter===Or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,ge[v.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,ge[v.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,ge[v.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,ye[v.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,ye[v.minFilter]),v.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,He[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vt||v.minFilter!==la&&v.minFilter!==Or||v.type===ar&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function N(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R));let K=v.source,te=d.get(K);te===void 0&&(te={},d.set(K,te));let J=X(v);if(J!==A.__cacheKey){te[J]===void 0&&(te[J]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,O=!0),te[J].usedTimes++;let Ne=te[A.__cacheKey];Ne!==void 0&&(te[A.__cacheKey].usedTimes--,Ne.usedTimes===0&&S(v)),A.__cacheKey=J,A.__webglTexture=te[J].texture}return O}function ie(A,v,O){let K=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=e.TEXTURE_3D);let te=N(A,v),J=v.source;r.bindTexture(K,A.__webglTexture,e.TEXTURE0+O);let Ne=i.get(J);if(J.version!==Ne.__version||te===!0){r.activeTexture(e.TEXTURE0+O);let ve=nt.getPrimaries(nt.workingColorSpace),be=v.colorSpace===wr?null:nt.getPrimaries(v.colorSpace),We=v.colorSpace===wr||ve===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let fe=g(v.image,!1,a.maxTextureSize);fe=Ee(v,fe);let Ce=n.convert(v.format,v.colorSpace),rt=n.convert(v.type),Ae=M(v.internalFormat,Ce,rt,v.colorSpace,v.isVideoTexture);Ye(K,v);let we,Je=v.mipmaps,Qe=v.isVideoTexture!==!0,mt=Ne.__version===void 0||te===!0,U=J.dataReady,me=B(v,fe);if(v.isDepthTexture)Ae=b(v.format===ni,v.type),mt&&(Qe?r.texStorage2D(e.TEXTURE_2D,1,Ae,fe.width,fe.height):r.texImage2D(e.TEXTURE_2D,0,Ae,fe.width,fe.height,0,Ce,rt,null));else if(v.isDataTexture)if(Je.length>0){Qe&&mt&&r.texStorage2D(e.TEXTURE_2D,me,Ae,Je[0].width,Je[0].height);for(let Z=0,re=Je.length;Z<re;Z++)we=Je[Z],Qe?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,we.width,we.height,Ce,rt,we.data):r.texImage2D(e.TEXTURE_2D,Z,Ae,we.width,we.height,0,Ce,rt,we.data);v.generateMipmaps=!1}else Qe?(mt&&r.texStorage2D(e.TEXTURE_2D,me,Ae,fe.width,fe.height),U&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,fe.width,fe.height,Ce,rt,fe.data)):r.texImage2D(e.TEXTURE_2D,0,Ae,fe.width,fe.height,0,Ce,rt,fe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Qe&&mt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,me,Ae,Je[0].width,Je[0].height,fe.depth);for(let Z=0,re=Je.length;Z<re;Z++)if(we=Je[Z],v.format!==$t)if(Ce!==null)if(Qe){if(U)if(v.layerUpdates.size>0){let Te=El(we.width,we.height,v.format,v.type);for(let y of v.layerUpdates){let V=we.data.subarray(y*Te/we.data.BYTES_PER_ELEMENT,(y+1)*Te/we.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,y,we.width,we.height,1,Ce,V)}v.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,fe.depth,Ce,we.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Ae,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?U&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,fe.depth,Ce,rt,we.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Z,Ae,we.width,we.height,fe.depth,0,Ce,rt,we.data)}else{Qe&&mt&&r.texStorage2D(e.TEXTURE_2D,me,Ae,Je[0].width,Je[0].height);for(let Z=0,re=Je.length;Z<re;Z++)we=Je[Z],v.format!==$t?Ce!==null?Qe?U&&r.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,we.width,we.height,Ce,we.data):r.compressedTexImage2D(e.TEXTURE_2D,Z,Ae,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,we.width,we.height,Ce,rt,we.data):r.texImage2D(e.TEXTURE_2D,Z,Ae,we.width,we.height,0,Ce,rt,we.data)}else if(v.isDataArrayTexture)if(Qe){if(mt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,me,Ae,fe.width,fe.height,fe.depth),U)if(v.layerUpdates.size>0){let Z=El(fe.width,fe.height,v.format,v.type);for(let re of v.layerUpdates){let Te=fe.data.subarray(re*Z/fe.data.BYTES_PER_ELEMENT,(re+1)*Z/fe.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,Ce,rt,Te)}v.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,rt,fe.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,fe.width,fe.height,fe.depth,0,Ce,rt,fe.data);else if(v.isData3DTexture)Qe?(mt&&r.texStorage3D(e.TEXTURE_3D,me,Ae,fe.width,fe.height,fe.depth),U&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,rt,fe.data)):r.texImage3D(e.TEXTURE_3D,0,Ae,fe.width,fe.height,fe.depth,0,Ce,rt,fe.data);else if(v.isFramebufferTexture){if(mt)if(Qe)r.texStorage2D(e.TEXTURE_2D,me,Ae,fe.width,fe.height);else{let Z=fe.width,re=fe.height;for(let Te=0;Te<me;Te++)r.texImage2D(e.TEXTURE_2D,Te,Ae,Z,re,0,Ce,rt,null),Z>>=1,re>>=1}}else if(Je.length>0){if(Qe&&mt){let Z=De(Je[0]);r.texStorage2D(e.TEXTURE_2D,me,Ae,Z.width,Z.height)}for(let Z=0,re=Je.length;Z<re;Z++)we=Je[Z],Qe?U&&r.texSubImage2D(e.TEXTURE_2D,Z,0,0,Ce,rt,we):r.texImage2D(e.TEXTURE_2D,Z,Ae,Ce,rt,we);v.generateMipmaps=!1}else if(Qe){if(mt){let Z=De(fe);r.texStorage2D(e.TEXTURE_2D,me,Ae,Z.width,Z.height)}U&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Ce,rt,fe)}else r.texImage2D(e.TEXTURE_2D,0,Ae,Ce,rt,fe);m(v)&&p(K),Ne.__version=J.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Pe(A,v,O){if(v.image.length!==6)return;let K=N(A,v),te=v.source;r.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+O);let J=i.get(te);if(te.version!==J.__version||K===!0){r.activeTexture(e.TEXTURE0+O);let Ne=nt.getPrimaries(nt.workingColorSpace),ve=v.colorSpace===wr?null:nt.getPrimaries(v.colorSpace),be=v.colorSpace===wr||Ne===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let We=v.isCompressedTexture||v.image[0].isCompressedTexture,fe=v.image[0]&&v.image[0].isDataTexture,Ce=[];for(let re=0;re<6;re++)!We&&!fe?Ce[re]=g(v.image[re],!0,a.maxCubemapSize):Ce[re]=fe?v.image[re].image:v.image[re],Ce[re]=Ee(v,Ce[re]);let rt=Ce[0],Ae=n.convert(v.format,v.colorSpace),we=n.convert(v.type),Je=M(v.internalFormat,Ae,we,v.colorSpace),Qe=v.isVideoTexture!==!0,mt=J.__version===void 0||K===!0,U=te.dataReady,me=B(v,rt);Ye(e.TEXTURE_CUBE_MAP,v);let Z;if(We){Qe&&mt&&r.texStorage2D(e.TEXTURE_CUBE_MAP,me,Je,rt.width,rt.height);for(let re=0;re<6;re++){Z=Ce[re].mipmaps;for(let Te=0;Te<Z.length;Te++){let y=Z[Te];v.format!==$t?Ae!==null?Qe?U&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,y.width,y.height,Ae,y.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Je,y.width,y.height,0,y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,y.width,y.height,Ae,we,y.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Je,y.width,y.height,0,Ae,we,y.data)}}}else{if(Z=v.mipmaps,Qe&&mt){Z.length>0&&me++;let re=De(Ce[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,me,Je,re.width,re.height)}for(let re=0;re<6;re++)if(fe){Qe?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ce[re].width,Ce[re].height,Ae,we,Ce[re].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ce[re].width,Ce[re].height,0,Ae,we,Ce[re].data);for(let Te=0;Te<Z.length;Te++){let y=Z[Te].image[re].image;Qe?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,y.width,y.height,Ae,we,y.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Je,y.width,y.height,0,Ae,we,y.data)}}else{Qe?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ae,we,Ce[re]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ae,we,Ce[re]);for(let Te=0;Te<Z.length;Te++){let y=Z[Te];Qe?U&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,Ae,we,y.image[re]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Je,Ae,we,y.image[re])}}}m(v)&&p(e.TEXTURE_CUBE_MAP),J.__version=te.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function xe(A,v,O,K,te,J){let Ne=n.convert(O.format,O.colorSpace),ve=n.convert(O.type),be=M(O.internalFormat,Ne,ve,O.colorSpace),We=i.get(v),fe=i.get(O);if(fe.__renderTarget=v,!We.__hasExternalTextures){let Ce=Math.max(1,v.width>>J),rt=Math.max(1,v.height>>J);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?r.texImage3D(te,J,be,Ce,rt,v.depth,0,Ne,ve,null):r.texImage2D(te,J,be,Ce,rt,0,Ne,ve,null)}r.bindFramebuffer(e.FRAMEBUFFER,A),he(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,te,fe.__webglTexture,0,Ie(v)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,te,fe.__webglTexture,J),r.bindFramebuffer(e.FRAMEBUFFER,null)}function se(A,v,O){if(e.bindRenderbuffer(e.RENDERBUFFER,A),v.depthBuffer){let K=v.depthTexture,te=K&&K.isDepthTexture?K.type:null,J=b(v.stencilBuffer,te),Ne=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=Ie(v);he(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve,J,v.width,v.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,J,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,J,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ne,e.RENDERBUFFER,A)}else{let K=v.textures;for(let te=0;te<K.length;te++){let J=K[te],Ne=n.convert(J.format,J.colorSpace),ve=n.convert(J.type),be=M(J.internalFormat,Ne,ve,J.colorSpace),We=Ie(v);O&&he(v)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,We,be,v.width,v.height):he(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,be,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,be,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ue(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(v.depthTexture);O.__renderTarget=v,(!O.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);let K=O.__webglTexture,te=Ie(v);if(v.depthTexture.format===ai)he(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,K,0);else if(v.depthTexture.format===ni)he(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0,te):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ze(A){let v=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=K}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ue(v.__webglFramebuffer,A)}else if(O){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(r.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=e.createRenderbuffer(),se(v.__webglDepthbuffer[K],A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,J)}}else if(r.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),se(v.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,te)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(A,v,O){let K=i.get(A);v!==void 0&&xe(K.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&ze(A)}function q(A){let v=A.texture,O=i.get(A),K=i.get(v);A.addEventListener("dispose",C);let te=A.textures,J=A.isWebGLCubeRenderTarget===!0,Ne=te.length>1;if(Ne||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=v.version,s.memory.textures++),J){O.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ve]=[];for(let be=0;be<v.mipmaps.length;be++)O.__webglFramebuffer[ve][be]=e.createFramebuffer()}else O.__webglFramebuffer[ve]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ve=0;ve<v.mipmaps.length;ve++)O.__webglFramebuffer[ve]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Ne)for(let ve=0,be=te.length;ve<be;ve++){let We=i.get(te[ve]);We.__webglTexture===void 0&&(We.__webglTexture=e.createTexture(),s.memory.textures++)}if(A.samples>0&&he(A)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ve=0;ve<te.length;ve++){let be=te[ve];O.__webglColorRenderbuffer[ve]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ve]);let We=n.convert(be.format,be.colorSpace),fe=n.convert(be.type),Ce=M(be.internalFormat,We,fe,be.colorSpace,A.isXRRenderTarget===!0),rt=Ie(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,Ce,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,O.__webglColorRenderbuffer[ve])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),se(O.__webglDepthRenderbuffer,A,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){r.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,v);for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)xe(O.__webglFramebuffer[ve][be],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else xe(O.__webglFramebuffer[ve],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(v)&&p(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Ne){for(let ve=0,be=te.length;ve<be;ve++){let We=te[ve],fe=i.get(We);r.bindTexture(e.TEXTURE_2D,fe.__webglTexture),Ye(e.TEXTURE_2D,We),xe(O.__webglFramebuffer,A,We,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,0),m(We)&&p(e.TEXTURE_2D)}r.unbindTexture()}else{let ve=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(ve,K.__webglTexture),Ye(ve,v),v.mipmaps&&v.mipmaps.length>0)for(let be=0;be<v.mipmaps.length;be++)xe(O.__webglFramebuffer[be],A,v,e.COLOR_ATTACHMENT0,ve,be);else xe(O.__webglFramebuffer,A,v,e.COLOR_ATTACHMENT0,ve,0);m(v)&&p(ve),r.unbindTexture()}A.depthBuffer&&ze(A)}function ae(A){let v=A.textures;for(let O=0,K=v.length;O<K;O++){let te=v[O];if(m(te)){let J=T(A),Ne=i.get(te).__webglTexture;r.bindTexture(J,Ne),p(J),r.unbindTexture()}}}let w=[],Le=[];function ce(A){if(A.samples>0){if(he(A)===!1){let v=A.textures,O=A.width,K=A.height,te=e.COLOR_BUFFER_BIT,J=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ne=i.get(A),ve=v.length>1;if(ve)for(let be=0;be<v.length;be++)r.bindFramebuffer(e.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Ne.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let be=0;be<v.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),ve){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ne.__webglColorRenderbuffer[be]);let We=i.get(v[be]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,We,0)}e.blitFramebuffer(0,0,O,K,0,0,O,K,te,e.NEAREST),l===!0&&(w.length=0,Le.length=0,w.push(e.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.resolveDepthBuffer===!1&&(w.push(J),Le.push(J),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Le)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,w))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ve)for(let be=0;be<v.length;be++){r.bindFramebuffer(e.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Ne.__webglColorRenderbuffer[be]);let We=i.get(v[be]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Ne.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.TEXTURE_2D,We,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let v=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function Ie(A){return Math.min(a.maxSamples,A.samples)}function he(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(A){let v=s.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Ee(A,v){let O=A.colorSpace,K=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==si&&O!==wr&&(nt.getTransfer(O)===ct?(K!==$t||te!==cr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function De(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=Y,this.setTexture3D=oe,this.setTextureCube=j,this.rebindTextures=Be,this.setupRenderTarget=q,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=he}function am(e,t){function r(i,a=wr){let n,s=nt.getTransfer(a);if(i===cr)return e.UNSIGNED_BYTE;if(i===gn)return e.UNSIGNED_SHORT_4_4_4_4;if(i===_n)return e.UNSIGNED_SHORT_5_5_5_1;if(i===eo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ks)return e.BYTE;if(i===Qs)return e.SHORT;if(i===Ui)return e.UNSIGNED_SHORT;if(i===mn)return e.INT;if(i===Fr)return e.UNSIGNED_INT;if(i===ar)return e.FLOAT;if(i===Ni)return e.HALF_FLOAT;if(i===to)return e.ALPHA;if(i===ro)return e.RGB;if(i===$t)return e.RGBA;if(i===io)return e.LUMINANCE;if(i===ao)return e.LUMINANCE_ALPHA;if(i===ai)return e.DEPTH_COMPONENT;if(i===ni)return e.DEPTH_STENCIL;if(i===vn)return e.RED;if(i===xn)return e.RED_INTEGER;if(i===no)return e.RG;if(i===Mn)return e.RG_INTEGER;if(i===yn)return e.RGBA_INTEGER;if(i===ha||i===ua||i===ca||i===da)if(s===ct)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ha)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ha)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sn||i===En||i===Tn||i===bn)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Sn)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===En)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tn)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bn)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wn||i===An||i===Rn)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===wn||i===An)return s===ct?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Rn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cn||i===Pn||i===Ln||i===In||i===Dn||i===Un||i===Nn||i===On||i===Fn||i===zn||i===Bn||i===kn||i===Vn||i===Gn)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Cn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ln)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===In)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Un)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===On)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gn)return s===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Hn||i===Wn)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===pa)return s===ct?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hn)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wn)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===so||i===Xn||i===jn||i===qn)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===pa)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Xn)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qn)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ii?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var nm=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Lt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,r),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],c=h.position.distanceTo(u.position),d=.02,f=.005;l.inputState.pinching&&c>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Lt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){let i=new Yt,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new tr({vertexShader:om,fragmentShader:lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Oa(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},um=class extends li{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,u=null,c=null,d=null,f=null,_=new hm,g=t.getContextAttributes(),m=null,p=null,T=[],M=[],b=new Me,B=null,R=new Zt;R.viewport=new Et;let C=new Zt;C.viewport=new Et;let F=[R,C],S=new nm,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ie=T[N];return ie===void 0&&(ie=new Rs,T[N]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(N){let ie=T[N];return ie===void 0&&(ie=new Rs,T[N]=ie),ie.getGripSpace()},this.getHand=function(N){let ie=T[N];return ie===void 0&&(ie=new Rs,T[N]=ie),ie.getHandSpace()};function k(N){let ie=M.indexOf(N.inputSource);if(ie===-1)return;let Pe=T[ie];Pe!==void 0&&(Pe.update(N.inputSource,N.frame,l||n),Pe.dispatchEvent({type:N.type,data:N.inputSource}))}function W(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",X);for(let N=0;N<T.length;N++){let ie=M[N];ie!==null&&(M[N]=null,T[N].disconnect(ie))}E=null,P=null,_.reset(),e.setRenderTarget(m),d=null,c=null,u=null,i=null,p=null,Ye.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){s=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",W),i.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){let ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new zr(d.framebufferWidth,d.framebufferHeight,{format:$t,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,Pe=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?ni:ai,Pe=g.stencil?ii:Fr);let se={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};u=new XRWebGLBinding(i,t),c=u.createProjectionLayer(se),i.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),p=new zr(c.textureWidth,c.textureHeight,{format:$t,type:cr,depthTexture:new tl(c.textureWidth,c.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Ye.setContext(i),Ye.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(N){for(let ie=0;ie<N.removed.length;ie++){let Pe=N.removed[ie],xe=M.indexOf(Pe);xe>=0&&(M[xe]=null,T[xe].disconnect(Pe))}for(let ie=0;ie<N.added.length;ie++){let Pe=N.added[ie],xe=M.indexOf(Pe);if(xe===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=M.length){M.push(Pe),xe=Ue;break}else if(M[Ue]===null){M[Ue]=Pe,xe=Ue;break}if(xe===-1)break}let se=T[xe];se&&se.connect(Pe)}}let $=new I,Y=new I;function oe(N,ie,Pe){$.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(Pe.matrixWorld);let xe=$.distanceTo(Y),se=ie.projectionMatrix.elements,Ue=Pe.projectionMatrix.elements,ze=se[14]/(se[10]-1),Be=se[14]/(se[10]+1),q=(se[9]+1)/se[5],ae=(se[9]-1)/se[5],w=(se[8]-1)/se[0],Le=(Ue[8]+1)/Ue[0],ce=ze*w,Ie=ze*Le,he=xe/(-w+Le),Xe=he*-w;if(ie.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Xe),N.translateZ(he),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),se[10]===-1)N.projectionMatrix.copy(ie.projectionMatrix),N.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ee=ze+he,De=Be+he,A=ce-Xe,v=Ie+(xe-Xe),O=q*Be/De*Ee,K=ae*Be/De*Ee;N.projectionMatrix.makePerspective(A,v,O,K,Ee,De),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function j(N,ie){ie===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ie.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let ie=N.near,Pe=N.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(Pe=_.depthFar)),S.near=C.near=R.near=ie,S.far=C.far=R.far=Pe,(E!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,P=S.far),R.layers.mask=N.layers.mask|2,C.layers.mask=N.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let xe=N.parent,se=S.cameras;j(S,xe);for(let Ue=0;Ue<se.length;Ue++)j(se[Ue],xe);se.length===2?oe(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),ge(N,S,xe)};function ge(N,ie,Pe){Pe===null?N.matrix.copy(ie.matrixWorld):(N.matrix.copy(Pe.matrixWorld),N.matrix.invert(),N.matrix.multiply(ie.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ie.projectionMatrix),N.projectionMatrixInverse.copy(ie.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=$n*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(c===null&&d===null))return o},this.setFoveation=function(N){o=N,c!==null&&(c.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ye=null;function He(N,ie){if(h=ie.getViewerPose(l||n),f=ie,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let xe=!1;Pe.length!==S.cameras.length&&(S.cameras.length=0,xe=!0);for(let Ue=0;Ue<Pe.length;Ue++){let ze=Pe[Ue],Be=null;if(d!==null)Be=d.getViewport(ze);else{let ae=u.getViewSubImage(c,ze);Be=ae.viewport,Ue===0&&(e.setRenderTargetTextures(p,ae.colorTexture,c.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(p))}let q=F[Ue];q===void 0&&(q=new Zt,q.layers.enable(Ue),q.viewport=new Et,F[Ue]=q),q.matrix.fromArray(ze.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ze.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Be.x,Be.y,Be.width,Be.height),Ue===0&&(S.matrix.copy(q.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xe===!0&&S.cameras.push(q)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")){let Ue=u.getDepthInformation(Pe[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,i.renderState)}}for(let Pe=0;Pe<T.length;Pe++){let xe=M[Pe],se=T[Pe];xe!==null&&se!==void 0&&se.update(xe,ie,l||n)}ye&&ye(N,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),f=null}let Ye=new jo;Ye.setAnimationLoop(He),this.setAnimationLoop=function(N){ye=N},this.dispose=function(){}}},Jr=new sr,cm=new ot;function dm(e,t){function r(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vo(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,T,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),c(m,p)):p.isMeshPhongMaterial?(n(m,p),u(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(n(m,p),_(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),g(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,M):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,r(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,r(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,r(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,r(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,r(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,r(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),M=T.envMap,b=T.envMapRotation;M&&(m.envMap.value=M,Jr.copy(b),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Jr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,r(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,r(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,r(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,r(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,r(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,r(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,r(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,r(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,r(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,r(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,r(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,r(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,r(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,r(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,r(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,r(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,r(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,r(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,r(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function pm(e,t,r,i){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let b=M.program;i.uniformBlockBinding(T,b)}function h(T,M){let b=a[T.id];b===void 0&&(_(T),b=u(T),a[T.id]=b,T.addEventListener("dispose",m));let B=M.program;i.updateUBOMapping(T,B);let R=t.render.frame;n[T.id]!==R&&(d(T),n[T.id]=R)}function u(T){let M=c();T.__bindingPointIndex=M;let b=e.createBuffer(),B=T.__size,R=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,B,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,b),b}function c(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let M=a[T.id],b=T.uniforms,B=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let R=0,C=b.length;R<C;R++){let F=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,E=F.length;S<E;S++){let P=F[S];if(f(P,R,S,B)===!0){let k=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],X=0;for(let $=0;$<W.length;$++){let Y=W[$],oe=g(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,e.bufferSubData(e.UNIFORM_BUFFER,k+X,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,X),X+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(T,M,b,B){let R=T.value,C=M+"_"+b;if(B[C]===void 0)return typeof R=="number"||typeof R=="boolean"?B[C]=R:B[C]=R.clone(),!0;{let F=B[C];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return B[C]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function _(T){let M=T.uniforms,b=0,B=16;for(let C=0,F=M.length;C<F;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,P=S.length;E<P;E++){let k=S[E],W=Array.isArray(k.value)?k.value:[k.value];for(let X=0,$=W.length;X<$;X++){let Y=W[X],oe=g(Y),j=b%B,ge=j%oe.boundary,ye=j+ge;b+=ge,ye!==0&&B-ye<oe.storage&&(b+=B-ye),k.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=oe.storage}}}let R=b%B;return R>0&&(b+=B-R),T.__size=b,T.__cache={},this}function g(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let b=s.indexOf(M.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function p(){for(let T in a)e.deleteBuffer(a[T]);s=[],a={},n={}}return{bind:l,update:h,dispose:p}}var fm=class{constructor(e={}){let{canvas:t=eu(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:c=!1}=e;this.isWebGLRenderer=!0;let d;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=r.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=br,this.toneMappingExposure=1;let M=this,b=!1,B=0,R=0,C=null,F=-1,S=null,E=new Et,P=new Et,k=null,W=new tt(0),X=0,$=t.width,Y=t.height,oe=1,j=null,ge=null,ye=new Et(0,0,$,Y),He=new Et(0,0,$,Y),Ye=!1,N=new xs,ie=!1,Pe=!1,xe=new ot,se=new ot,Ue=new I,ze=new Et,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function ae(){return C===null?oe:1}let w=r;function Le(x,L){return t.getContext(x,L)}try{let x={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${en}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",Te,!1),w===null){let L="webgl2";if(w=Le(L,x),w===null)throw Le(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let ce,Ie,he,Xe,Ee,De,A,v,O,K,te,J,Ne,ve,be,We,fe,Ce,rt,Ae,we,Je,Qe,mt;function U(){ce=new vp(w),ce.init(),Je=new am(w,ce),Ie=new dp(w,ce,e,Je),he=new tm(w,ce),Ie.reverseDepthBuffer&&c&&he.buffers.depth.setReversed(!0),Xe=new yp(w),Ee=new kf,De=new im(w,ce,he,Ee,Ie,Je,Xe),A=new fp(M),v=new _p(M),O=new Ru(w),Qe=new up(w,O),K=new xp(w,O,Xe,Qe),te=new Ep(w,K,O,Xe),rt=new Sp(w,Ie,De),We=new pp(Ee),J=new Bf(M,A,v,ce,Ie,Qe,We),Ne=new dm(M,Ee),ve=new Gf,be=new Yf(ce),Ce=new hp(M,A,v,he,te,d,o),fe=new Qf(M,te,Ie),mt=new pm(w,Xe,Ie,he),Ae=new cp(w,ce,Xe),we=new Mp(w,ce,Xe),Xe.programs=J.programs,M.capabilities=Ie,M.extensions=ce,M.properties=Ee,M.renderLists=ve,M.shadowMap=fe,M.state=he,M.info=Xe}U();let me=new um(M,w);this.xr=me,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let x=ce.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ce.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(x){x!==void 0&&(oe=x,this.setSize($,Y,!1))},this.getSize=function(x){return x.set($,Y)},this.setSize=function(x,L,G=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,Y=L,t.width=Math.floor(x*oe),t.height=Math.floor(L*oe),G===!0&&(t.style.width=x+"px",t.style.height=L+"px"),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set($*oe,Y*oe).floor()},this.setDrawingBufferSize=function(x,L,G){$=x,Y=L,oe=G,t.width=Math.floor(x*G),t.height=Math.floor(L*G),this.setViewport(0,0,x,L)},this.getCurrentViewport=function(x){return x.copy(E)},this.getViewport=function(x){return x.copy(ye)},this.setViewport=function(x,L,G,H){x.isVector4?ye.set(x.x,x.y,x.z,x.w):ye.set(x,L,G,H),he.viewport(E.copy(ye).multiplyScalar(oe).round())},this.getScissor=function(x){return x.copy(He)},this.setScissor=function(x,L,G,H){x.isVector4?He.set(x.x,x.y,x.z,x.w):He.set(x,L,G,H),he.scissor(P.copy(He).multiplyScalar(oe).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(x){he.setScissorTest(Ye=x)},this.setOpaqueSort=function(x){j=x},this.setTransparentSort=function(x){ge=x},this.getClearColor=function(x){return x.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(x=!0,L=!0,G=!0){let H=0;if(x){let D=!1;if(C!==null){let ne=C.texture.format;D=ne===yn||ne===Mn||ne===xn}if(D){let ne=C.texture.type,Re=ne===cr||ne===Fr||ne===Ui||ne===ii||ne===gn||ne===_n,Oe=Ce.getClearColor(),Fe=Ce.getClearAlpha(),Ze=Oe.r,$e=Oe.g,Ge=Oe.b;Re?(f[0]=Ze,f[1]=$e,f[2]=Ge,f[3]=Fe,w.clearBufferuiv(w.COLOR,0,f)):(_[0]=Ze,_[1]=$e,_[2]=Ge,_[3]=Fe,w.clearBufferiv(w.COLOR,0,_))}else H|=w.COLOR_BUFFER_BIT}L&&(H|=w.DEPTH_BUFFER_BIT),G&&(H|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ve.dispose(),be.dispose(),Ee.dispose(),A.dispose(),v.dispose(),te.dispose(),Qe.dispose(),mt.dispose(),J.dispose(),me.dispose(),me.removeEventListener("sessionstart",de),me.removeEventListener("sessionend",pe),z.stop()};function Z(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function re(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let x=Xe.autoReset,L=fe.enabled,G=fe.autoUpdate,H=fe.needsUpdate,D=fe.type;U(),Xe.autoReset=x,fe.enabled=L,fe.autoUpdate=G,fe.needsUpdate=H,fe.type=D}function Te(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function y(x){let L=x.target;L.removeEventListener("dispose",y),V(L)}function V(x){Q(x),Ee.remove(x)}function Q(x){let L=Ee.get(x).programs;L!==void 0&&(L.forEach(function(G){J.releaseProgram(G)}),x.isShaderMaterial&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,G,H,D,ne){L===null&&(L=Be);let Re=D.isMesh&&D.matrixWorld.determinant()<0,Oe=_t(x,L,G,H,D);he.setMaterial(H,Re);let Fe=G.index,Ze=1;if(H.wireframe===!0){if(Fe=K.getWireframeAttribute(G),Fe===void 0)return;Ze=2}let $e=G.drawRange,Ge=G.attributes.position,lt=$e.start*Ze,vt=($e.start+$e.count)*Ze;ne!==null&&(lt=Math.max(lt,ne.start*Ze),vt=Math.min(vt,(ne.start+ne.count)*Ze)),Fe!==null?(lt=Math.max(lt,0),vt=Math.min(vt,Fe.count)):Ge!=null&&(lt=Math.max(lt,0),vt=Math.min(vt,Ge.count));let xt=vt-lt;if(xt<0||xt===1/0)return;Qe.setup(D,H,Oe,G,Fe);let bt,Mt=Ae;if(Fe!==null&&(bt=O.get(Fe),Mt=we,Mt.setIndex(bt)),D.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*ae()),Mt.setMode(w.LINES)):Mt.setMode(w.TRIANGLES);else if(D.isLine){let ke=H.linewidth;ke===void 0&&(ke=1),he.setLineWidth(ke*ae()),D.isLineSegments?Mt.setMode(w.LINES):D.isLineLoop?Mt.setMode(w.LINE_LOOP):Mt.setMode(w.LINE_STRIP)}else D.isPoints?Mt.setMode(w.POINTS):D.isSprite&&Mt.setMode(w.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Mt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Mt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ke=D._multiDrawStarts,$r=D._multiDrawCounts,Kr=D._multiDrawCount,rr=Fe?O.get(Fe).bytesPerElement:1,Li=Ee.get(H).currentProgram.getUniforms();for(let qt=0;qt<Kr;qt++)Li.setValue(w,"_gl_DrawID",qt),Mt.render(ke[qt]/rr,$r[qt])}else if(D.isInstancedMesh)Mt.renderInstances(lt,xt,D.count);else if(G.isInstancedBufferGeometry){let ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,$r=Math.min(G.instanceCount,ke);Mt.renderInstances(lt,xt,$r)}else Mt.render(lt,xt)};function ue(x,L,G){x.transparent===!0&&x.side===It&&x.forceSinglePass===!1?(x.side=Ot,x.needsUpdate=!0,at(x,L,G),x.side=Er,x.needsUpdate=!0,at(x,L,G),x.side=It):at(x,L,G)}this.compile=function(x,L,G=null){G===null&&(G=x),m=be.get(G),m.init(L),T.push(m),G.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),x!==G&&x.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let H=new Set;return x.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ne=D.material;if(ne)if(Array.isArray(ne))for(let Re=0;Re<ne.length;Re++){let Oe=ne[Re];ue(Oe,G,D),H.add(Oe)}else ue(ne,G,D),H.add(ne)}),T.pop(),m=null,H},this.compileAsync=function(x,L,G=null){let H=this.compile(x,L,G);return new Promise(D=>{function ne(){if(H.forEach(function(Re){Ee.get(Re).currentProgram.isReady()&&H.delete(Re)}),H.size===0){D(x);return}setTimeout(ne,10)}ce.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let ee=null;function _e(x){ee&&ee(x)}function de(){z.stop()}function pe(){z.start()}let z=new jo;z.setAnimationLoop(_e),typeof self<"u"&&z.setContext(self),this.setAnimationLoop=function(x){ee=x,me.setAnimationLoop(x),x===null?z.stop():z.start()},me.addEventListener("sessionstart",de),me.addEventListener("sessionend",pe),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(L),L=me.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,L,C),m=be.get(x,T.length),m.init(L),T.push(m),se.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),N.setFromProjectionMatrix(se),Pe=this.localClippingEnabled,ie=We.init(this.clippingPlanes,Pe),g=ve.get(x,p.length),g.init(),p.push(g),me.enabled===!0&&me.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&le(ne,L,-1/0,M.sortObjects)}le(x,L,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(j,ge),q=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,q&&Ce.addToRenderList(g,x),this.info.render.frame++,ie===!0&&We.beginShadows();let G=m.state.shadowsArray;fe.render(G,x,L),ie===!0&&We.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,D=g.transmissive;if(m.setupLights(),L.isArrayCamera){let ne=L.cameras;if(D.length>0)for(let Re=0,Oe=ne.length;Re<Oe;Re++){let Fe=ne[Re];je(H,D,x,Fe)}q&&Ce.render(x);for(let Re=0,Oe=ne.length;Re<Oe;Re++){let Fe=ne[Re];Ve(g,x,Fe,Fe.viewport)}}else D.length>0&&je(H,D,x,L),q&&Ce.render(x),Ve(g,x,L);C!==null&&(De.updateMultisampleRenderTarget(C),De.updateRenderTargetMipmap(C)),x.isScene===!0&&x.onAfterRender(M,x,L),Qe.resetDefaultState(),F=-1,S=null,T.pop(),T.length>0?(m=T[T.length-1],ie===!0&&We.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function le(x,L,G,H){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)m.pushLight(x),x.castShadow&&m.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||N.intersectsSprite(x)){H&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(se);let ne=te.update(x),Re=x.material;Re.visible&&g.push(x,ne,Re,G,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||N.intersectsObject(x))){let ne=te.update(x),Re=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),ze.copy(ne.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(se)),Array.isArray(Re)){let Oe=ne.groups;for(let Fe=0,Ze=Oe.length;Fe<Ze;Fe++){let $e=Oe[Fe],Ge=Re[$e.materialIndex];Ge&&Ge.visible&&g.push(x,ne,Ge,G,ze.z,$e)}}else Re.visible&&g.push(x,ne,Re,G,ze.z,null)}}let D=x.children;for(let ne=0,Re=D.length;ne<Re;ne++)le(D[ne],L,G,H)}function Ve(x,L,G,H){let D=x.opaque,ne=x.transmissive,Re=x.transparent;m.setupLightsView(G),ie===!0&&We.setGlobalState(M.clippingPlanes,G),H&&he.viewport(E.copy(H)),D.length>0&&it(D,L,G),ne.length>0&&it(ne,L,G),Re.length>0&&it(Re,L,G),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function je(x,L,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new zr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ni:cr,minFilter:Or,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let D=m.state.transmissionRenderTarget[H.id],ne=H.viewport||E;D.setSize(ne.z,ne.w);let Re=M.getRenderTarget();M.setRenderTarget(D),M.getClearColor(W),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),q&&Ce.render(G);let Oe=M.toneMapping;M.toneMapping=br;let Fe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ie===!0&&We.setGlobalState(M.clippingPlanes,H),it(x,G,H),De.updateMultisampleRenderTarget(D),De.updateRenderTargetMipmap(D),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let $e=0,Ge=L.length;$e<Ge;$e++){let lt=L[$e],vt=lt.object,xt=lt.geometry,bt=lt.material,Mt=lt.group;if(bt.side===It&&vt.layers.test(H.layers)){let ke=bt.side;bt.side=Ot,bt.needsUpdate=!0,qe(vt,G,H,xt,bt,Mt),bt.side=ke,bt.needsUpdate=!0,Ze=!0}}Ze===!0&&(De.updateMultisampleRenderTarget(D),De.updateRenderTargetMipmap(D))}M.setRenderTarget(Re),M.setClearColor(W,X),Fe!==void 0&&(H.viewport=Fe),M.toneMapping=Oe}function it(x,L,G){let H=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ne=x.length;D<ne;D++){let Re=x[D],Oe=Re.object,Fe=Re.geometry,Ze=H===null?Re.material:H,$e=Re.group;Oe.layers.test(G.layers)&&qe(Oe,L,G,Fe,Ze,$e)}}function qe(x,L,G,H,D,ne){x.onBeforeRender(M,L,G,H,D,ne),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),D.onBeforeRender(M,L,G,H,x,ne),D.transparent===!0&&D.side===It&&D.forceSinglePass===!1?(D.side=Ot,D.needsUpdate=!0,M.renderBufferDirect(G,L,H,D,x,ne),D.side=Er,D.needsUpdate=!0,M.renderBufferDirect(G,L,H,D,x,ne),D.side=It):M.renderBufferDirect(G,L,H,D,x,ne),x.onAfterRender(M,L,G,H,D,ne)}function at(x,L,G){L.isScene!==!0&&(L=Be);let H=Ee.get(x),D=m.state.lights,ne=m.state.shadowsArray,Re=D.state.version,Oe=J.getParameters(x,D.state,ne,L,G),Fe=J.getProgramCacheKey(Oe),Ze=H.programs;H.environment=x.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(x.isMeshStandardMaterial?v:A).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Ze===void 0&&(x.addEventListener("dispose",y),Ze=new Map,H.programs=Ze);let $e=Ze.get(Fe);if($e!==void 0){if(H.currentProgram===$e&&H.lightsStateVersion===Re)return ut(x,Oe),$e}else Oe.uniforms=J.getUniforms(x),x.onBeforeCompile(Oe,M),$e=J.acquireProgram(Oe,Fe),Ze.set(Fe,$e),H.uniforms=Oe.uniforms;let Ge=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ge.clippingPlanes=We.uniform),ut(x,Oe),H.needsLights=pt(x),H.lightsStateVersion=Re,H.needsLights&&(Ge.ambientLightColor.value=D.state.ambient,Ge.lightProbe.value=D.state.probe,Ge.directionalLights.value=D.state.directional,Ge.directionalLightShadows.value=D.state.directionalShadow,Ge.spotLights.value=D.state.spot,Ge.spotLightShadows.value=D.state.spotShadow,Ge.rectAreaLights.value=D.state.rectArea,Ge.ltc_1.value=D.state.rectAreaLTC1,Ge.ltc_2.value=D.state.rectAreaLTC2,Ge.pointLights.value=D.state.point,Ge.pointLightShadows.value=D.state.pointShadow,Ge.hemisphereLights.value=D.state.hemi,Ge.directionalShadowMap.value=D.state.directionalShadowMap,Ge.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ge.spotShadowMap.value=D.state.spotShadowMap,Ge.spotLightMatrix.value=D.state.spotLightMatrix,Ge.spotLightMap.value=D.state.spotLightMap,Ge.pointShadowMap.value=D.state.pointShadowMap,Ge.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=$e,H.uniformsList=null,$e}function dt(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=ka.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function ut(x,L){let G=Ee.get(x);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function _t(x,L,G,H,D){L.isScene!==!0&&(L=Be),De.resetTextureUnits();let ne=L.fog,Re=H.isMeshStandardMaterial?L.environment:null,Oe=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:si,Fe=(H.isMeshStandardMaterial?v:A).get(H.envMap||Re),Ze=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$e=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ge=!!G.morphAttributes.position,lt=!!G.morphAttributes.normal,vt=!!G.morphAttributes.color,xt=br;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xt=M.toneMapping);let bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=bt!==void 0?bt.length:0,ke=Ee.get(H),$r=m.state.lights;if(ie===!0&&(Pe===!0||x!==S)){let kt=x===S&&H.id===F;We.setState(H,x,kt)}let Kr=!1;H.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==$r.state.version||ke.outputColorSpace!==Oe||D.isBatchedMesh&&ke.batching===!1||!D.isBatchedMesh&&ke.batching===!0||D.isBatchedMesh&&ke.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ke.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ke.instancing===!1||!D.isInstancedMesh&&ke.instancing===!0||D.isSkinnedMesh&&ke.skinning===!1||!D.isSkinnedMesh&&ke.skinning===!0||D.isInstancedMesh&&ke.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ke.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ke.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ke.instancingMorph===!1&&D.morphTexture!==null||ke.envMap!==Fe||H.fog===!0&&ke.fog!==ne||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==We.numPlanes||ke.numIntersection!==We.numIntersection)||ke.vertexAlphas!==Ze||ke.vertexTangents!==$e||ke.morphTargets!==Ge||ke.morphNormals!==lt||ke.morphColors!==vt||ke.toneMapping!==xt||ke.morphTargetsCount!==Mt)&&(Kr=!0):(Kr=!0,ke.__version=H.version);let rr=ke.currentProgram;Kr===!0&&(rr=at(H,L,D));let Li=!1,qt=!1,ia=!1,gt=rr.getUniforms(),hr=ke.uniforms;if(he.useProgram(rr.program)&&(Li=!0,qt=!0,ia=!0),H.id!==F&&(F=H.id,qt=!0),Li||S!==x){he.buffers.depth.getReversed()?(xe.copy(x.projectionMatrix),ru(xe),iu(xe),gt.setValue(w,"projectionMatrix",xe)):gt.setValue(w,"projectionMatrix",x.projectionMatrix),gt.setValue(w,"viewMatrix",x.matrixWorldInverse);let kt=gt.map.cameraPosition;kt!==void 0&&kt.setValue(w,Ue.setFromMatrixPosition(x.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(w,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(w,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,qt=!0,ia=!0)}if(D.isSkinnedMesh){gt.setOptional(w,D,"bindMatrix"),gt.setOptional(w,D,"bindMatrixInverse");let kt=D.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),gt.setValue(w,"boneTexture",kt.boneTexture,De))}D.isBatchedMesh&&(gt.setOptional(w,D,"batchingTexture"),gt.setValue(w,"batchingTexture",D._matricesTexture,De),gt.setOptional(w,D,"batchingIdTexture"),gt.setValue(w,"batchingIdTexture",D._indirectTexture,De),gt.setOptional(w,D,"batchingColorTexture"),D._colorsTexture!==null&&gt.setValue(w,"batchingColorTexture",D._colorsTexture,De));let aa=G.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&rt.update(D,G,rr),(qt||ke.receiveShadow!==D.receiveShadow)&&(ke.receiveShadow=D.receiveShadow,gt.setValue(w,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hr.envMap.value=Fe,hr.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(hr.envMapIntensity.value=L.environmentIntensity),qt&&(gt.setValue(w,"toneMappingExposure",M.toneMappingExposure),ke.needsLights&&Ct(hr,ia),ne&&H.fog===!0&&Ne.refreshFogUniforms(hr,ne),Ne.refreshMaterialUniforms(hr,H,oe,Y,m.state.transmissionRenderTarget[x.id]),ka.upload(w,dt(ke),hr,De)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ka.upload(w,dt(ke),hr,De),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(w,"center",D.center),gt.setValue(w,"modelViewMatrix",D.modelViewMatrix),gt.setValue(w,"normalMatrix",D.normalMatrix),gt.setValue(w,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let kt=H.uniformsGroups;for(let na=0,Dr=kt.length;na<Dr;na++){let Jl=kt[na];mt.update(Jl,rr),mt.bind(Jl,rr)}}return rr}function Ct(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function pt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(x,L,G){Ee.get(x.texture).__webglTexture=L,Ee.get(x.depthTexture).__webglTexture=G;let H=Ee.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,L){let G=Ee.get(x);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,G=0){C=x,B=L,R=G;let H=!0,D=null,ne=!1,Re=!1;if(x){let Oe=Ee.get(x);if(Oe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(w.FRAMEBUFFER,null),H=!1;else if(Oe.__webglFramebuffer===void 0)De.setupRenderTarget(x);else if(Oe.__hasExternalTextures)De.rebindTextures(x,Ee.get(x.texture).__webglTexture,Ee.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let $e=x.depthTexture;if(Oe.__boundDepthTexture!==$e){if($e!==null&&Ee.has($e)&&(x.width!==$e.image.width||x.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(x)}}let Fe=x.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Re=!0);let Ze=Ee.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ze[L])?D=Ze[L][G]:D=Ze[L],ne=!0):x.samples>0&&De.useMultisampledRTT(x)===!1?D=Ee.get(x).__webglMultisampledFramebuffer:Array.isArray(Ze)?D=Ze[G]:D=Ze,E.copy(x.viewport),P.copy(x.scissor),k=x.scissorTest}else E.copy(ye).multiplyScalar(oe).floor(),P.copy(He).multiplyScalar(oe).floor(),k=Ye;if(he.bindFramebuffer(w.FRAMEBUFFER,D)&&H&&he.drawBuffers(x,D),he.viewport(E),he.scissor(P),he.setScissorTest(k),ne){let Oe=Ee.get(x.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+L,Oe.__webglTexture,G)}else if(Re){let Oe=Ee.get(x.texture),Fe=L||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Oe.__webglTexture,G||0,Fe)}F=-1},this.readRenderTargetPixels=function(x,L,G,H,D,ne,Re){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){he.bindFramebuffer(w.FRAMEBUFFER,Oe);try{let Fe=x.texture,Ze=Fe.format,$e=Fe.type;if(!Ie.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-H&&G>=0&&G<=x.height-D&&w.readPixels(L,G,H,D,Je.convert(Ze),Je.convert($e),ne)}finally{let Fe=C!==null?Ee.get(C).__webglFramebuffer:null;he.bindFramebuffer(w.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,L,G,H,D,ne,Re){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){let Fe=x.texture,Ze=Fe.format,$e=Fe.type;if(!Ie.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=x.width-H&&G>=0&&G<=x.height-D){he.bindFramebuffer(w.FRAMEBUFFER,Oe);let Ge=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ge),w.bufferData(w.PIXEL_PACK_BUFFER,ne.byteLength,w.STREAM_READ),w.readPixels(L,G,H,D,Je.convert(Ze),Je.convert($e),0);let lt=C!==null?Ee.get(C).__webglFramebuffer:null;he.bindFramebuffer(w.FRAMEBUFFER,lt);let vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await tu(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ge),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ne),w.deleteBuffer(Ge),w.deleteSync(vt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,L=null,G=0){x.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,x=arguments[1]);let H=Math.pow(2,-G),D=Math.floor(x.image.width*H),ne=Math.floor(x.image.height*H),Re=L!==null?L.x:0,Oe=L!==null?L.y:0;De.setTexture2D(x,0),w.copyTexSubImage2D(w.TEXTURE_2D,G,0,0,Re,Oe,D,ne),he.unbindTexture()},this.copyTextureToTexture=function(x,L,G=null,H=null,D=0){x.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],L=arguments[2],D=arguments[3]||0,G=null);let ne,Re,Oe,Fe,Ze,$e,Ge,lt,vt,xt=x.isCompressedTexture?x.mipmaps[D]:x.image;G!==null?(ne=G.max.x-G.min.x,Re=G.max.y-G.min.y,Oe=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,Ze=G.min.y,$e=G.isBox3?G.min.z:0):(ne=xt.width,Re=xt.height,Oe=xt.depth||1,Fe=0,Ze=0,$e=0),H!==null?(Ge=H.x,lt=H.y,vt=H.z):(Ge=0,lt=0,vt=0);let bt=Je.convert(L.format),Mt=Je.convert(L.type),ke;L.isData3DTexture?(De.setTexture3D(L,0),ke=w.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),ke=w.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),ke=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,L.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,L.unpackAlignment);let $r=w.getParameter(w.UNPACK_ROW_LENGTH),Kr=w.getParameter(w.UNPACK_IMAGE_HEIGHT),rr=w.getParameter(w.UNPACK_SKIP_PIXELS),Li=w.getParameter(w.UNPACK_SKIP_ROWS),qt=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,xt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,xt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Fe),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ze),w.pixelStorei(w.UNPACK_SKIP_IMAGES,$e);let ia=x.isDataArrayTexture||x.isData3DTexture,gt=L.isDataArrayTexture||L.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let hr=Ee.get(x),aa=Ee.get(L),kt=Ee.get(hr.__renderTarget),na=Ee.get(aa.__renderTarget);he.bindFramebuffer(w.READ_FRAMEBUFFER,kt.__webglFramebuffer),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let Dr=0;Dr<Oe;Dr++)ia&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.get(x).__webglTexture,D,$e+Dr),x.isDepthTexture?(gt&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,D,vt+Dr),w.blitFramebuffer(Fe,Ze,ne,Re,Ge,lt,ne,Re,w.DEPTH_BUFFER_BIT,w.NEAREST)):gt?w.copyTexSubImage3D(ke,D,Ge,lt,vt+Dr,Fe,Ze,ne,Re):w.copyTexSubImage2D(ke,D,Ge,lt,vt+Dr,Fe,Ze,ne,Re);he.bindFramebuffer(w.READ_FRAMEBUFFER,null),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else gt?x.isDataTexture||x.isData3DTexture?w.texSubImage3D(ke,D,Ge,lt,vt,ne,Re,Oe,bt,Mt,xt.data):L.isCompressedArrayTexture?w.compressedTexSubImage3D(ke,D,Ge,lt,vt,ne,Re,Oe,bt,xt.data):w.texSubImage3D(ke,D,Ge,lt,vt,ne,Re,Oe,bt,Mt,xt):x.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,D,Ge,lt,ne,Re,bt,Mt,xt.data):x.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,D,Ge,lt,xt.width,xt.height,bt,xt.data):w.texSubImage2D(w.TEXTURE_2D,D,Ge,lt,ne,Re,bt,Mt,xt);w.pixelStorei(w.UNPACK_ROW_LENGTH,$r),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Kr),w.pixelStorei(w.UNPACK_SKIP_PIXELS,rr),w.pixelStorei(w.UNPACK_SKIP_ROWS,Li),w.pixelStorei(w.UNPACK_SKIP_IMAGES,qt),D===0&&L.generateMipmaps&&w.generateMipmap(ke),he.unbindTexture()},this.copyTextureToTexture3D=function(x,L,G=null,H=null,D=0){return x.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,x=arguments[2],L=arguments[3],D=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,L,G,H,D)},this.initRenderTarget=function(x){Ee.get(x).__webglFramebuffer===void 0&&De.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?De.setTextureCube(x,0):x.isData3DTexture?De.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?De.setTexture2DArray(x,0):De.setTexture2D(x,0),he.unbindTexture()},this.resetState=function(){B=0,R=0,C=null,he.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}},Tl=class ah{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(t),this.near=r,this.far=i}clone(){return new ah(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mm=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gm=class extends Yt{constructor(e=null,t=1,r=1,i,a,n,s,o,l=Vt,h=Vt,u,c){super(null,n,s,o,l,h,i,a,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bl=class extends Ft{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ai=new ot,wl=new ot,Ga=[],Al=new Br,_m=new ot,ji=new st,qi=new ki,xr=class extends st{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,_m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ai),Al.copy(e.boundingBox).applyMatrix4(Ai),this.boundingBox.union(Al)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ai),qi.copy(e.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(r),e.ray.intersectsSphere(qi)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ai),wl.multiplyMatrices(r,Ai),ji.matrixWorld=wl,ji.raycast(e,Ga);for(let n=0,s=Ga.length;n<s;n++){let o=Ga[n];o.instanceId=a,o.object=this,t.push(o)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new gm(new Float32Array(i*this.count),i,this.count,vn,ar));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;a[o]=s,a.set(r,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},vm=class extends Yt{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],u=r[i+1]-h,c=(n-h)/u;return(i+c)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new Me:new I);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){let r=new I,i=[],a=[],n=[],s=new I,o=new ot;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new I)}a[0]=new I,n[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),c=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),u<=l&&(l=u,r.set(0,1,0)),c<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(Pt(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(Pt(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),n[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends lr{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Me){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=o-this.aX,d=l-this.aY;o=c*h-d*u+this.aX,l=c*u+d*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xm=class extends Cs{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Ps(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,u,c){let d=(s-n)/h-(o-n)/(h+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+c)+(l-o)/c;d*=u,f*=u,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var Ha=new I,Ls=new Ps,Is=new Ps,Ds=new Ps,Mm=class extends lr{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new I){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(Ha.subVectors(i[0],i[1]).add(i[0]),l=Ha);let u=i[s%a],c=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(Ha.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);_<1e-4&&(_=1),f<1e-4&&(f=_),g<1e-4&&(g=_),Ls.initNonuniformCatmullRom(l.x,u.x,c.x,h.x,f,_,g),Is.initNonuniformCatmullRom(l.y,u.y,c.y,h.y,f,_,g),Ds.initNonuniformCatmullRom(l.z,u.z,c.z,h.z,f,_,g)}else this.curveType==="catmullrom"&&(Ls.initCatmullRom(l.x,u.x,c.x,h.x,this.tension),Is.initCatmullRom(l.y,u.y,c.y,h.y,this.tension),Ds.initCatmullRom(l.z,u.z,c.z,h.z,this.tension));return r.set(Ls.calc(o),Is.calc(o),Ds.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rl(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function ym(e,t){let r=1-e;return r*r*t}function Sm(e,t){return 2*(1-e)*e*t}function Em(e,t){return e*e*t}function Yi(e,t,r,i){return ym(e,t)+Sm(e,r)+Em(e,i)}function Tm(e,t){let r=1-e;return r*r*r*t}function bm(e,t){let r=1-e;return 3*r*r*e*t}function wm(e,t){return 3*(1-e)*e*e*t}function Am(e,t){return e*e*e*t}function Ji(e,t,r,i,a){return Tm(e,t)+bm(e,r)+wm(e,i)+Am(e,a)}var Cl=class extends lr{constructor(e=new Me,t=new Me,r=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new Me){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ji(e,i.x,a.x,n.x,s.x),Ji(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rm=class extends lr{constructor(e=new I,t=new I,r=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new I){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(Ji(e,i.x,a.x,n.x,s.x),Ji(e,i.y,a.y,n.y,s.y),Ji(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends lr{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cm=class extends lr{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends lr{constructor(e=new Me,t=new Me,r=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Me){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Yi(e,i.x,a.x,n.x),Yi(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pm=class extends lr{constructor(e=new I,t=new I,r=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new I){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(Yi(e,i.x,a.x,n.x),Yi(e,i.y,a.y,n.y),Yi(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends lr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],u=i[n>i.length-3?i.length-1:n+2];return r.set(Rl(s,o.x,l.x,h.x,u.x),Rl(s,o.y,l.y,h.y,u.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Us=Object.freeze({__proto__:null,ArcCurve:xm,CatmullRomCurve3:Mm,CubicBezierCurve:Cl,CubicBezierCurve3:Rm,EllipseCurve:Cs,LineCurve:Pl,LineCurve3:Cm,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Pm,SplineCurve:Il}),Lm=class extends lr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Us[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Us[i.type]().fromJSON(i))}return this}},Ns=class extends Lm{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Pl(this.currentPoint.clone(),new Me(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new Ll(this.currentPoint.clone(),new Me(e,t),new Me(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new Cl(this.currentPoint.clone(),new Me(e,t),new Me(r,i),new Me(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new Il(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new Cs(e,t,r,i,a,n,s,o);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Im=class nh extends Nt{constructor(t=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=Pt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],u=1/r,c=new I,d=new Me,f=new I,_=new I,g=new I,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let T=0;T<=r;T++){let M=i+T*u*a,b=Math.sin(M),B=Math.cos(M);for(let R=0;R<=t.length-1;R++){c.x=t[R].x*b,c.y=t[R].y,c.z=t[R].x*B,s.push(c.x,c.y,c.z),d.x=T/r,d.y=R/(t.length-1),o.push(d.x,d.y);let C=l[3*R+0]*b,F=l[3*R+1],S=l[3*R+0]*B;h.push(C,F,S)}}for(let T=0;T<r;T++)for(let M=0;M<t.length-1;M++){let b=M+T*t.length,B=b,R=b+t.length,C=b+t.length+1,F=b+1;n.push(B,R,F),n.push(C,F,R)}this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nh(t.points,t.segments,t.phiStart,t.phiLength)}},Dl=class sh extends Im{constructor(t=1,r=1,i=4,a=8){let n=new Ns;n.absarc(0,-r/2,t,Math.PI*1.5,0),n.absarc(0,r/2,t,0,Math.PI*.5),super(n.getPoints(i),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:r,capSegments:i,radialSegments:a}}static fromJSON(t){return new sh(t.radius,t.length,t.capSegments,t.radialSegments)}},Mr=class oh extends Nt{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let u=[],c=[],d=[],f=[],_=0,g=[],m=i/2,p=0;T(),s===!1&&(t>0&&M(!0),r>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function T(){let b=new I,B=new I,R=0,C=(r-t)/i;for(let F=0;F<=n;F++){let S=[],E=F/n,P=E*(r-t)+t;for(let k=0;k<=a;k++){let W=k/a,X=W*l+o,$=Math.sin(X),Y=Math.cos(X);B.x=P*$,B.y=-E*i+m,B.z=P*Y,c.push(B.x,B.y,B.z),b.set($,C,Y).normalize(),d.push(b.x,b.y,b.z),f.push(W,1-E),S.push(_++)}g.push(S)}for(let F=0;F<a;F++)for(let S=0;S<n;S++){let E=g[S][F],P=g[S+1][F],k=g[S+1][F+1],W=g[S][F+1];(t>0||S!==0)&&(u.push(E,P,W),R+=3),(r>0||S!==n-1)&&(u.push(P,k,W),R+=3)}h.addGroup(p,R,0),p+=R}function M(b){let B=_,R=new Me,C=new I,F=0,S=b===!0?t:r,E=b===!0?1:-1;for(let k=1;k<=a;k++)c.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),_++;let P=_;for(let k=0;k<=a;k++){let W=k/a*l+o,X=Math.cos(W),$=Math.sin(W);C.x=S*$,C.y=m*E,C.z=S*X,c.push(C.x,C.y,C.z),d.push(0,E,0),R.x=X*.5+.5,R.y=$*.5*E+.5,f.push(R.x,R.y),_++}for(let k=0;k<a;k++){let W=B+k,X=P+k;b===!0?u.push(X,X+1,W):u.push(X+1,X,W),F+=3}h.addGroup(p,F,b===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dm=class lh extends Mr{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new lh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class extends Ns{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new Ns().fromJSON(i))}return this}},Um={triangulate:function(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=Ul(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,u,c,d,f;if(i&&(n=Bm(e,t,n,r)),e.length>80*r){o=h=e[0],l=u=e[1];for(let _=r;_<a;_+=r)c=e[_],d=e[_+1],c<o&&(o=c),d<l&&(l=d),c>h&&(h=c),d>u&&(u=d);f=Math.max(h-o,u-l),f=f!==0?32767/f:0}return Zi(n,s,r,o,l,f,0),s}};function Ul(e,t,r,i,a){let n,s;if(a===Zm(e,t,r,i)>0)for(n=t;n<r;n+=i)s=Fl(n,e[n],e[n+1],s);else for(n=r-i;n>=t;n-=i)s=Fl(n,e[n],e[n+1],s);return s&&Xa(s,s.next)&&(Ki(s),s=s.next),s}function Zr(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(Xa(r,r.next)||yt(r.prev,r,r.next)===0)){if(Ki(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function Zi(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Wm(e,i,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?Om(e,i,a,n):Nm(e)){t.push(l.i/r|0),t.push(e.i/r|0),t.push(h.i/r|0),Ki(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Fm(Zr(e),t,r),Zi(e,t,r,i,a,n,2)):s===2&&zm(e,t,r,i,a,n):Zi(Zr(e),t,r,i,a,n,1);break}}}function Nm(e){let t=e.prev,r=e,i=e.next;if(yt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,u=a<n?a<s?a:s:n<s?n:s,c=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,_=i.next;for(;_!==t;){if(_.x>=u&&_.x<=d&&_.y>=c&&_.y<=f&&Ri(a,o,n,l,s,h,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Om(e,t,r,i){let a=e.prev,n=e,s=e.next;if(yt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,u=a.y,c=n.y,d=s.y,f=o<l?o<h?o:h:l<h?l:h,_=u<c?u<d?u:d:c<d?c:d,g=o>l?o>h?o:h:l>h?l:h,m=u>c?u>d?u:d:c>d?c:d,p=Os(f,_,t,r,i),T=Os(g,m,t,r,i),M=e.prevZ,b=e.nextZ;for(;M&&M.z>=p&&b&&b.z<=T;){if(M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==a&&M!==s&&Ri(o,u,l,c,h,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==a&&b!==s&&Ri(o,u,l,c,h,d,b.x,b.y)&&yt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=g&&M.y>=_&&M.y<=m&&M!==a&&M!==s&&Ri(o,u,l,c,h,d,M.x,M.y)&&yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=T;){if(b.x>=f&&b.x<=g&&b.y>=_&&b.y<=m&&b!==a&&b!==s&&Ri(o,u,l,c,h,d,b.x,b.y)&&yt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fm(e,t,r){let i=e;do{let a=i.prev,n=i.next.next;!Xa(a,n)&&Nl(a,i,i.next,n)&&$i(a,n)&&$i(n,a)&&(t.push(a.i/r|0),t.push(i.i/r|0),t.push(n.i/r|0),Ki(i),Ki(i.next),i=e=n),i=i.next}while(i!==e);return Zr(i)}function zm(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&qm(s,o)){let l=Ol(s,o);s=Zr(s,s.next),l=Zr(l,l.next),Zi(s,t,r,i,a,n,0),Zi(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Bm(e,t,r,i){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=Ul(e,o,l,i,!1),h===h.next&&(h.steiner=!0),a.push(jm(h));for(a.sort(km),n=0;n<a.length;n++)r=Vm(a[n],r);return r}function km(e,t){return e.x-t.x}function Vm(e,t){let r=Gm(e,t);if(!r)return t;let i=Ol(r,e);return Zr(i,i.next),Zr(r,r.next)}function Gm(e,t){let r=t,i=-1/0,a,n=e.x,s=e.y;do{if(s<=r.y&&s>=r.next.y&&r.next.y!==r.y){let d=r.x+(s-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=n&&d>i&&(i=d,a=r.x<r.next.x?r:r.next,d===n))return a}r=r.next}while(r!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0,c;r=a;do n>=r.x&&r.x>=l&&n!==r.x&&Ri(s<h?n:i,s,l,h,s<h?i:n,s,r.x,r.y)&&(c=Math.abs(s-r.y)/(n-r.x),$i(r,e)&&(c<u||c===u&&(r.x>a.x||r.x===a.x&&Hm(a,r)))&&(a=r,u=c)),r=r.next;while(r!==o);return a}function Hm(e,t){return yt(e.prev,e,t.prev)<0&&yt(t.next,e,e.next)<0}function Wm(e,t,r,i){let a=e;do a.z===0&&(a.z=Os(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Xm(a)}function Xm(e){let t,r,i,a,n,s,o,l,h=1;do{for(r=e,e=null,n=null,s=0;r;){for(s++,i=r,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||r.z<=i.z)?(a=r,r=r.nextZ,o--):(a=i,i=i.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=i}n.nextZ=null,h*=2}while(s>1);return e}function Os(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function jm(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function Ri(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function qm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ym(e,t)&&($i(e,t)&&$i(t,e)&&Jm(e,t)&&(yt(e.prev,e,t.prev)||yt(e,t.prev,t))||Xa(e,t)&&yt(e.prev,e,e.next)>0&&yt(t.prev,t,t.next)>0)}function yt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function Xa(e,t){return e.x===t.x&&e.y===t.y}function Nl(e,t,r,i){let a=qa(yt(e,t,r)),n=qa(yt(e,t,i)),s=qa(yt(r,i,e)),o=qa(yt(r,i,t));return!!(a!==n&&s!==o||a===0&&ja(e,r,t)||n===0&&ja(e,i,t)||s===0&&ja(r,e,i)||o===0&&ja(r,t,i))}function ja(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function qa(e){return e>0?1:e<0?-1:0}function Ym(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Nl(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function $i(e,t){return yt(e.prev,e,e.next)<0?yt(e,t,e.next)>=0&&yt(e,e.prev,t)>=0:yt(e,t,e.prev)<0||yt(e,e.next,t)<0}function Jm(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Ol(e,t){let r=new Fs(e.i,e.x,e.y),i=new Fs(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Fl(e,t,r,i){let a=new Fs(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Ki(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Fs(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zm(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Ci=class hh{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return hh.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];zl(t),Bl(i,t);let s=t.length;r.forEach(zl);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Bl(i,r[l]);let o=Um.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function zl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Bl(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var $m=class uh extends Nt{constructor(t=new Wa([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,u=r.steps!==void 0?r.steps:1,c=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,f=r.bevelThickness!==void 0?r.bevelThickness:.2,_=r.bevelSize!==void 0?r.bevelSize:f-.1,g=r.bevelOffset!==void 0?r.bevelOffset:0,m=r.bevelSegments!==void 0?r.bevelSegments:3,p=r.extrudePath,T=r.UVGenerator!==void 0?r.UVGenerator:Km,M,b=!1,B,R,C,F;p&&(M=p.getSpacedPoints(u),b=!0,d=!1,B=p.computeFrenetFrames(u,!1),R=new I,C=new I,F=new I),d||(m=0,f=0,_=0,g=0);let S=o.extractPoints(h),E=S.shape,P=S.holes;if(!Ci.isClockWise(E)){E=E.reverse();for(let q=0,ae=P.length;q<ae;q++){let w=P[q];Ci.isClockWise(w)&&(P[q]=w.reverse())}}let k=Ci.triangulateShape(E,P),W=E;for(let q=0,ae=P.length;q<ae;q++){let w=P[q];E=E.concat(w)}function X(q,ae,w){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ae,w)}let $=E.length,Y=k.length;function oe(q,ae,w){let Le,ce,Ie,he=q.x-ae.x,Xe=q.y-ae.y,Ee=w.x-q.x,De=w.y-q.y,A=he*he+Xe*Xe,v=he*De-Xe*Ee;if(Math.abs(v)>Number.EPSILON){let O=Math.sqrt(A),K=Math.sqrt(Ee*Ee+De*De),te=ae.x-Xe/O,J=ae.y+he/O,Ne=w.x-De/K,ve=w.y+Ee/K,be=((Ne-te)*De-(ve-J)*Ee)/(he*De-Xe*Ee);Le=te+he*be-q.x,ce=J+Xe*be-q.y;let We=Le*Le+ce*ce;if(We<=2)return new Me(Le,ce);Ie=Math.sqrt(We/2)}else{let O=!1;he>Number.EPSILON?Ee>Number.EPSILON&&(O=!0):he<-Number.EPSILON?Ee<-Number.EPSILON&&(O=!0):Math.sign(Xe)===Math.sign(De)&&(O=!0),O?(Le=-Xe,ce=he,Ie=Math.sqrt(A)):(Le=he,ce=Xe,Ie=Math.sqrt(A/2))}return new Me(Le/Ie,ce/Ie)}let j=[];for(let q=0,ae=W.length,w=ae-1,Le=q+1;q<ae;q++,w++,Le++)w===ae&&(w=0),Le===ae&&(Le=0),j[q]=oe(W[q],W[w],W[Le]);let ge=[],ye,He=j.concat();for(let q=0,ae=P.length;q<ae;q++){let w=P[q];ye=[];for(let Le=0,ce=w.length,Ie=ce-1,he=Le+1;Le<ce;Le++,Ie++,he++)Ie===ce&&(Ie=0),he===ce&&(he=0),ye[Le]=oe(w[Le],w[Ie],w[he]);ge.push(ye),He=He.concat(ye)}for(let q=0;q<m;q++){let ae=q/m,w=f*Math.cos(ae*Math.PI/2),Le=_*Math.sin(ae*Math.PI/2)+g;for(let ce=0,Ie=W.length;ce<Ie;ce++){let he=X(W[ce],j[ce],Le);xe(he.x,he.y,-w)}for(let ce=0,Ie=P.length;ce<Ie;ce++){let he=P[ce];ye=ge[ce];for(let Xe=0,Ee=he.length;Xe<Ee;Xe++){let De=X(he[Xe],ye[Xe],Le);xe(De.x,De.y,-w)}}}let Ye=_+g;for(let q=0;q<$;q++){let ae=d?X(E[q],He[q],Ye):E[q];b?(C.copy(B.normals[0]).multiplyScalar(ae.x),R.copy(B.binormals[0]).multiplyScalar(ae.y),F.copy(M[0]).add(C).add(R),xe(F.x,F.y,F.z)):xe(ae.x,ae.y,0)}for(let q=1;q<=u;q++)for(let ae=0;ae<$;ae++){let w=d?X(E[ae],He[ae],Ye):E[ae];b?(C.copy(B.normals[q]).multiplyScalar(w.x),R.copy(B.binormals[q]).multiplyScalar(w.y),F.copy(M[q]).add(C).add(R),xe(F.x,F.y,F.z)):xe(w.x,w.y,c/u*q)}for(let q=m-1;q>=0;q--){let ae=q/m,w=f*Math.cos(ae*Math.PI/2),Le=_*Math.sin(ae*Math.PI/2)+g;for(let ce=0,Ie=W.length;ce<Ie;ce++){let he=X(W[ce],j[ce],Le);xe(he.x,he.y,c+w)}for(let ce=0,Ie=P.length;ce<Ie;ce++){let he=P[ce];ye=ge[ce];for(let Xe=0,Ee=he.length;Xe<Ee;Xe++){let De=X(he[Xe],ye[Xe],Le);b?xe(De.x,De.y+M[u-1].y,M[u-1].x+w):xe(De.x,De.y,c+w)}}}N(),ie();function N(){let q=a.length/3;if(d){let ae=0,w=$*ae;for(let Le=0;Le<Y;Le++){let ce=k[Le];se(ce[2]+w,ce[1]+w,ce[0]+w)}ae=u+m*2,w=$*ae;for(let Le=0;Le<Y;Le++){let ce=k[Le];se(ce[0]+w,ce[1]+w,ce[2]+w)}}else{for(let ae=0;ae<Y;ae++){let w=k[ae];se(w[2],w[1],w[0])}for(let ae=0;ae<Y;ae++){let w=k[ae];se(w[0]+$*u,w[1]+$*u,w[2]+$*u)}}i.addGroup(q,a.length/3-q,0)}function ie(){let q=a.length/3,ae=0;Pe(W,ae),ae+=W.length;for(let w=0,Le=P.length;w<Le;w++){let ce=P[w];Pe(ce,ae),ae+=ce.length}i.addGroup(q,a.length/3-q,1)}function Pe(q,ae){let w=q.length;for(;--w>=0;){let Le=w,ce=w-1;ce<0&&(ce=q.length-1);for(let Ie=0,he=u+m*2;Ie<he;Ie++){let Xe=$*Ie,Ee=$*(Ie+1),De=ae+Le+Xe,A=ae+ce+Xe,v=ae+ce+Ee,O=ae+Le+Ee;Ue(De,A,v,O)}}}function xe(q,ae,w){l.push(q),l.push(ae),l.push(w)}function se(q,ae,w){ze(q),ze(ae),ze(w);let Le=a.length/3,ce=T.generateTopUV(i,a,Le-3,Le-2,Le-1);Be(ce[0]),Be(ce[1]),Be(ce[2])}function Ue(q,ae,w,Le){ze(q),ze(ae),ze(Le),ze(ae),ze(w),ze(Le);let ce=a.length/3,Ie=T.generateSideWallUV(i,a,ce-6,ce-3,ce-2,ce-1);Be(Ie[0]),Be(Ie[1]),Be(Ie[3]),Be(Ie[1]),Be(Ie[2]),Be(Ie[3])}function ze(q){a.push(l[q*3+0]),a.push(l[q*3+1]),a.push(l[q*3+2])}function Be(q){n.push(q.x),n.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Qm(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Us[a.type]().fromJSON(a)),new uh(i,t.options)}},Km={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],u=t[a*3+1];return[new Me(n,s),new Me(o,l),new Me(h,u)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],u=t[i*3+1],c=t[i*3+2],d=t[a*3],f=t[a*3+1],_=t[a*3+2],g=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(o-u)<Math.abs(s-h)?[new Me(s,1-l),new Me(h,1-c),new Me(d,1-_),new Me(g,1-p)]:[new Me(o,1-l),new Me(u,1-c),new Me(f,1-_),new Me(m,1-p)]}};function Qm(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var eg=class ch extends Nt{constructor(t=new Wa([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),r=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:r};let i=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(n,3)),this.setAttribute("uv",new ht(s,2));function h(u){let c=a.length/3,d=u.extractPoints(r),f=d.shape,_=d.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let T=_[m];Ci.isClockWise(T)===!0&&(_[m]=T.reverse())}let g=Ci.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let T=_[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];a.push(T.x,T.y,0),n.push(0,0,1),s.push(T.x,T.y)}for(let m=0,p=g.length;m<p;m++){let T=g[m],M=T[0]+c,b=T[1]+c,B=T[2]+c;i.push(M,b,B),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes;return tg(r,t)}static fromJSON(t,r){let i=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=r[t.shapes[a]];i.push(s)}return new ch(i,t.curveSegments)}};function tg(e,t){if(t.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let a=e[r];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Pi=class dh extends Nt{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,u=[],c=new I,d=new I,f=[],_=[],g=[],m=[];for(let p=0;p<=i;p++){let T=[],M=p/i,b=0;p===0&&s===0?b=.5/r:p===i&&l===Math.PI&&(b=-.5/r);for(let B=0;B<=r;B++){let R=B/r;c.x=-t*Math.cos(a+R*n)*Math.sin(s+M*o),c.y=t*Math.cos(s+M*o),c.z=t*Math.sin(a+R*n)*Math.sin(s+M*o),_.push(c.x,c.y,c.z),d.copy(c).normalize(),g.push(d.x,d.y,d.z),m.push(R+b,1-M),T.push(h++)}u.push(T)}for(let p=0;p<i;p++)for(let T=0;T<r;T++){let M=u[p][T+1],b=u[p][T],B=u[p+1][T],R=u[p+1][T+1];(p!==0||s>0)&&f.push(M,b,R),(p!==i-1||l<Math.PI)&&f.push(b,B,R)}this.setIndex(f),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rg=class ph extends Nt{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n},i=Math.floor(i),a=Math.floor(a);let s=[],o=[],l=[],h=[],u=new I,c=new I,d=new I;for(let f=0;f<=i;f++)for(let _=0;_<=a;_++){let g=_/a*n,m=f/i*Math.PI*2;c.x=(t+r*Math.cos(m))*Math.cos(g),c.y=(t+r*Math.cos(m))*Math.sin(g),c.z=r*Math.sin(m),o.push(c.x,c.y,c.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(c,u).normalize(),l.push(d.x,d.y,d.z),h.push(_/a),h.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=a;_++){let g=(a+1)*f+_-1,m=(a+1)*(f-1)+_-1,p=(a+1)*(f-1)+_,T=(a+1)*f+_;s.push(g,m,T),s.push(m,p,T)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ph(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ya=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ja(e,t,r){return!e||!r&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ig(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Za=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ag=class extends Za{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oo,endingEnd:oo}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case lo:a=e,s=2*t-r;break;case ho:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case lo:n=e,o=2*r-t;break;case ho:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,f=(r-t)/(i-t),_=f*f,g=_*f,m=-c*g+2*c*_-c*f,p=(1+c)*g+(-1.5-2*c)*_+(-.5+c)*f+1,T=(-1-d)*g+(1.5+d)*_+.5*f,M=d*g-d*_;for(let b=0;b!==s;++b)a[b]=m*n[h+b]+p*n[l+b]+T*n[o+b]+M*n[u+b];return a}},ng=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),u=1-h;for(let c=0;c!==s;++c)a[c]=n[l+c]*u+n[o+c]*h;return a}},sg=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yr=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ag(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case Yn:t=this.InterpolantFactoryMethodLinear;break;case Jn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Yn;case this.InterpolantFactoryMethodSmooth:return Jn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&ig(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===Jn,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let u=s*r,c=u-r,d=u+r;for(let f=0;f!==r;++f){let _=t[u+f];if(_!==t[c+f]||_!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*r,c=n*r;for(let d=0;d!==r;++d)t[c+d]=t[u+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};yr.prototype.TimeBufferType=Float32Array,yr.prototype.ValueBufferType=Float32Array,yr.prototype.DefaultInterpolation=Yn;var Qi=class extends yr{constructor(e,t,r){super(e,t,r)}};Qi.prototype.ValueTypeName="bool",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=fa,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends yr{};og.prototype.ValueTypeName="color";var lg=class extends yr{};lg.prototype.ValueTypeName="number";var hg=class extends Za{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)nr.slerpFlat(a,0,n,l-s,n,l,o);return a}},kl=class extends yr{InterpolantFactoryMethodLinear(e){return new hg(this.times,this.values,this.getValueSize(),e)}};kl.prototype.ValueTypeName="quaternion",kl.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends yr{constructor(e,t,r){super(e,t,r)}};ea.prototype.ValueTypeName="string",ea.prototype.ValueBufferType=Array,ea.prototype.DefaultInterpolation=fa,ea.prototype.InterpolantFactoryMethodLinear=void 0,ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ug=class extends yr{};ug.prototype.ValueTypeName="vector";var cg=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,c=l.length;u<c;u+=2){let d=l[u],f=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},dg=new cg,pg=class{constructor(e){this.manager=e!==void 0?e:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pg.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vl=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fg=class extends Vl{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zs=new ot,Gl=new I,Hl=new I,mg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gl),Hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hl),t.updateMatrixWorld(),zs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zs),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(zs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gg=class extends mg{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_g=class extends Vl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bs="\\[\\]\\.:\\/",vg=new RegExp("["+Bs+"]","g"),ks="[^"+Bs+"]",xg="[^"+Bs.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",ks),yg=/(WCOD+)?/.source.replace("WCOD",xg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ks),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ks),Tg=new RegExp("^"+Mg+yg+Sg+Eg+"$"),bg=["material","materials","bones","map"],wg=class{constructor(e,t,r){let i=r||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},St=class Di{constructor(t,r,i){this.path=r,this.parsedPath=i||Di.parseTrackName(r),this.node=Di.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Di.Composite(t,r,i):new Di(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(t){let r=Tg.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);bg.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=Di.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=wg,St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:en}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=en);var jt=globalThis,Vs=Math.hypot,ta=(e,t,r)=>Math.max(t,Math.min(r,e)),ft=(e,t)=>e+Math.random()*(t-e),Ag=(e,t,r)=>{let i=e.charCodeAt(e.length-1);return e+(i>=44032&&(i-44032)%28?t:r)},$a={sparrow:1,pigeon:1.6,magpie:1.7,kestrel:1.3,robin:1,blackbird:1.3,gull:2,crow:2,falcon:1.3,eagle:2.3,swallow:.7,godwit:1.05,duck:1.5,goose:1.9,brent:1.7,swan:2.7},Wl=()=>{try{return JSON.parse(localStorage.getItem("bk-sea-friends")||"[]")}catch{return[]}},Rg=[{id:"cargo",ship:"화물선 푸른고래호",k:"gull",n:"컨테이너 갈매기 도르",say:["꼭대기 컨테이너가 우리 집이야. 매번 다른 항구에서 눈을 뜨지. 어제는 바나나 냄새, 오늘은 새 자동차 냄새!","사람들은 우리가 있는 줄도 몰라. 선장님만 알고 매일 아침 빵을 한 조각 올려 두셔."],bye:"언젠가 네 동네 가까운 항구에 들르면, 온 바다의 소식을 들려줄게."},{id:"ferry",ship:"여객선 은하수호",k:"swallow",n:"뱃고동 제비 살랑",say:["배 처마 밑에 진흙 둥지를 지었어. 배가 떠나면 둥지도 같이 떠나! 그래서 나는 항구 두 곳이 다 고향이야.","아기들은 뱃고동 소리를 자장가인 줄 알아. 부웅— 하면 다들 눈을 감거든."],bye:"봄이 되면 네 집 처마에도 놀러 갈게. 진흙만 조금 준비해 줘!"},{id:"squid",ship:"오징어배 만선호",k:"godwit",n:"길손 도요 먼바람",say:["원래는 쉬지 않고 바다를 건너는데, 이 배 불빛이 달처럼 예뻐서 내려앉았어. 그러다 벌써 세 해째야.","밤이 되면 등불이 전부 켜져. 물속까지 환해져서 오징어들이 춤추는 게 다 보여."],bye:"별이 안 보이는 밤엔 이 배 불빛을 찾아. 길을 알려 줄게."},{id:"sail",ship:"돛단배 바람개비호",k:"pigeon",n:"떠돌이 비둘기 나침반",say:["난 원래 편지를 나르던 비둘기였어. 길을 한 번 잃었는데… 잃고 보니 세상이 훨씬 넓더라고.","돛 꼭대기에 앉으면 배가 통째로 내 날개 같아. 너도 한번 앉아 봐!"],bye:"네 왕국 소문을 가는 항구마다 전해 둘게. 새들이 너를 알아볼 거야."}],Xl=document.createElement("style");Xl.textContent="body{margin:0;overflow:hidden;background:#7fb4d8;font-family:Pretendard,sans-serif;word-break:keep-all}#sea{position:fixed;inset:0;width:100%;height:100%;touch-action:none}.sh{position:fixed;z-index:5;color:#fff;text-shadow:0 1px 8px rgba(10,40,70,.55)}#stop{left:50%;top:18px;transform:translateX(-50%);text-align:center;width:min(520px,86vw)}#stop b{font:23px Jua,sans-serif;font-weight:400}#stop div{height:7px;border-radius:9px;background:rgba(255,255,255,.3);margin-top:9px;position:relative}#stop i{position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:#fff}#stop em{position:absolute;top:-4px;width:15px;height:15px;margin-left:-7px;border-radius:50%;background:#2f6f9f;border:2.5px solid #fff;box-sizing:border-box}#stop em.m{background:#ffcf5c}#sst{left:18px;top:18px;width:190px;background:rgba(14,34,52,.5);border-radius:14px;padding:10px 14px;text-shadow:none;font-size:14px}#sst div{height:8px;border-radius:9px;background:rgba(255,255,255,.22);overflow:hidden;margin:5px 0 7px}#sst i{display:block;height:100%;background:#ff7a55}#sact{left:50%;bottom:clamp(70px,14vh,120px);transform:translateX(-50%);background:rgba(14,30,46,.82);border:0;border-radius:99px;font:600 16px Pretendard,sans-serif;padding:11px 20px;color:#ffd9a8;cursor:pointer;text-shadow:none;white-space:nowrap}#shint{left:0;right:0;bottom:16px;text-align:center;font-size:14.5px}.sh[hidden],#stalk[hidden]{display:none!important}.sh kbd,#stalk kbd{background:#f4f1ea;color:#1b2836;border-radius:7px;padding:2px 8px;margin-right:7px;font:700 13px Pretendard,sans-serif;text-shadow:none}#stalk{position:fixed;left:50%;bottom:clamp(12px,5vh,44px);transform:translateX(-50%);z-index:8;width:min(700px,94vw);box-sizing:border-box;background:rgba(14,28,42,.9);color:#fff;border-radius:22px;padding:18px 24px 20px}#stalk b{font:21px Jua,sans-serif;font-weight:400;color:#ffd28a}#stalk small{color:#b9cad8;margin-left:9px;font-size:13.5px}#stalk p{margin:7px 0 14px;font-size:16.5px;line-height:1.55}#stalk div{display:flex;gap:8px;flex-wrap:wrap}#stalk button{flex:1 1 170px;border:0;border-radius:14px;background:#f4f1ea;color:#1b2836;font:700 15px Pretendard,sans-serif;min-height:48px;padding:8px 14px;text-align:left;cursor:pointer}#stalk button:first-child{background:#ff7a55;color:#fff}#stalk button:disabled{opacity:.45}#sflap{position:fixed;right:22px;bottom:24px;width:88px;height:88px;border:0;border-radius:50%;background:rgba(255,122,85,.92);color:#fff;font:600 17px Pretendard,sans-serif;z-index:6;touch-action:none}@media(max-height:520px){#stop b{font-size:17px}#sst{width:140px;font-size:12.5px;padding:7px 11px}#stalk{padding:11px 16px 12px}#stalk p{font-size:14px;margin:4px 0 9px}}",document.head.appendChild(Xl);var ra=[[.021,.013,.62,.55],[-.015,.034,.85,.34],[.062,-.041,1.35,.16],[.11,.093,1.9,.07]],Sr=(e,t,r)=>{let i=0;for(let[a,n,s,o]of ra)i+=Math.sin(e*a+t*n+r*s)*o;return i},jl="uniform float st; vec3 skyc(vec3 d, vec3 s){ float h = clamp(d.y, 0., 1.); vec3 c = mix(vec3(.93,.90,.82), vec3(.44,.69,.92), smoothstep(0., .14, h)); c = mix(c, vec3(.16,.42,.76), smoothstep(.10, .75, h)); float sd = max(dot(d, s), 0.); c += vec3(1.,.82,.52) * (pow(sd, 8.) * .22 + pow(sd, 90.) * .35); c = mix(c, vec3(.20,.25,.30) + vec3(.20,.21,.21) * (1. - h), st); return c; }",ql="float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); } float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++){ s += a * vn(p); p = p * 2.03 + 1.7; a *= .5; } return s; }";function Yl(e){document.body.innerHTML='<canvas id="sea"></canvas><div class="sh" id="stop"><b></b><div><i></i></div></div><div class="sh" id="sst"></div><button class="sh" id="sact" type="button" hidden></button><div class="sh" id="shint"></div><div id="stalk" role="dialog" hidden></div>';let t=y=>document.getElementById(y),r=matchMedia("(pointer:coarse)").matches,i=t("sea"),a=new fm({canvas:i,antialias:!0,powerPreference:"high-performance"});a.toneMapping=Zs,a.toneMappingExposure=1.05,a.shadowMap.enabled=!0,a.shadowMap.type=Xs;let n=new mm,s=new Zt(58,1,.1,6e3),o=new I(-.45,.52,-.62).normalize();n.fog=new Tl("#dfe6e2",300,2600);let l=()=>{a.setPixelRatio(Math.min(devicePixelRatio||1,1.6)),a.setSize(innerWidth,innerHeight,!1),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()};l(),addEventListener("resize",l);let h=new _g("#fff0d6",3.1);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-75,right:75,top:75,bottom:-75,near:1,far:400}),h.shadow.bias=-6e-4,h.shadow.normalBias=.06,n.add(h,h.target,new fg("#cfe6f7","#4d7f96",1.5));let u=null,c={t:{value:0},s:{value:o},c:{value:s.position},st:{value:0}},d=new st(new Pi(4e3,40,24),new tr({uniforms:c,side:Ot,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float t; uniform vec3 s; varying vec3 d; ${jl}${ql} void main(){ vec3 r = normalize(d); vec3 c = skyc(r, s); if (r.y > .015) { vec2 p = r.xz / (r.y + .08) * 1.1 + t * .006; float f = fbm(p * 1.3), cl = smoothstep(.55, .80, f) * smoothstep(.015, .16, r.y); float sh = smoothstep(.45, .95, fbm(p * 1.3 + s.xz * .16)); c = mix(c, mix(vec3(1.08,1.04,.98), vec3(.70,.77,.86), sh) * mix(vec3(1.), vec3(.42,.45,.50), st), max(cl, st * .55 * sh) * .92); } gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));n.add(d);{let y=[],V=[];for(let _e=0;_e<=110;_e++){let de=_e===0?0:1.2*Math.pow(1.075,_e)+_e*.7;for(let pe=0;pe<150;pe++){let z=pe/150*6.28318;y.push(Math.cos(z)*de,0,Math.sin(z)*de)}}for(let _e=0;_e<110;_e++)for(let de=0;de<150;de++){let pe=_e*150+de,z=_e*150+(de+1)%150;V.push(pe,z,pe+150,z,z+150,pe+150)}let Q=new Nt;Q.setAttribute("position",new ht(y,3)),Q.setIndex(V);let ue=new tr({uniforms:{...c,o:{value:new Me}},side:It,vertexShader:`uniform float t; uniform vec2 o; varying vec3 w; varying float hh; void main(){ vec3 p = position; p.xz += o; float r = length(position.xz); float k = 1. - smoothstep(250., 1200., r); float y = ${ra.map(([_e,de,pe,z])=>`sin(p.x*${_e.toFixed(4)}+p.z*${de.toFixed(4)}+t*${pe.toFixed(3)})*${z.toFixed(3)}`).join("+")}; hh = y * k; p.y = hh; w = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float t; uniform vec3 s, c; varying vec3 w; varying float hh; ${jl}${ql} vec2 gr(vec2 p, float e){ float a = fbm(p); return vec2(fbm(p + vec2(e, 0.)) - a, fbm(p + vec2(0., e)) - a) / e; }
 void main(){ vec3 V = c - w; float D = length(V); V /= D; vec2 g = vec2(${ra.map(([_e,de,pe,z])=>`cos(w.x*${_e.toFixed(4)}+w.z*${de.toFixed(4)}+t*${pe.toFixed(3)})*${(z*_e).toFixed(5)}`).join("+")}, ${ra.map(([_e,de,pe,z])=>`cos(w.x*${_e.toFixed(4)}+w.z*${de.toFixed(4)}+t*${pe.toFixed(3)})*${(z*de).toFixed(5)}`).join("+")}); float n1 = 1. - smoothstep(20., 380., D), n2 = 1. - smoothstep(120., 1500., D); g += gr(w.xz * .55 + vec2(t * .45, t * .22), .12) * .20 * n1 + gr(w.xz * .11 - vec2(t * .10, t * .16), .12) * .34 * n2; vec3 N = normalize(vec3(-g.x, 1., -g.y)); if (dot(N, V) < .02) N = normalize(N + V * .3); float F = .025 + .975 * pow(1. - max(dot(N, V), 0.), 5.); vec3 r = reflect(-V, N); r.y = abs(r.y) + .02; vec3 sk = skyc(normalize(r), s); vec3 deep = mix(vec3(.010,.085,.135), vec3(.03,.24,.27), smoothstep(-.7, 1., hh)); float sss = pow(max(dot(-V, s), 0.), 3.) * max(hh, 0.); vec3 col = mix(deep + vec3(.03,.20,.16) * sss, sk, F); vec3 H = normalize(V + s); col += vec3(1.,.86,.62) * pow(max(dot(N, H), 0.), 420.) * 2.6 * (1. - smoothstep(600., 2600., D)); float fo = smoothstep(.62, .95, hh * .55 + fbm(w.xz * .33 + t * .12) * .75) * smoothstep(.45, .70, fbm(w.xz * 1.5 - t * .1)); col = mix(col, vec3(.93,.96,.97) * (1. - .35 * st), fo * (.8 + .2 * st) * n2); col = mix(col, vec3(.93,.90,.82), smoothstep(500., 3000., D) * .92); gl_FragColor = vec4(col, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),ee=new st(Q,ue);ee.frustumCulled=!1,n.add(ee),n.userData.sea=ee}let f=(y,V=.6,Q=0,ue={})=>new Ya({color:y,roughness:V,metalness:Q,...ue}),_=(y,V,Q,ue)=>{let ee=document.createElement("canvas");ee.width=y,ee.height=V,Q(ee.getContext("2d"),y,V);let _e=new vm(ee);return _e.colorSpace=Gt,_e.anisotropy=8,_e.wrapS=_e.wrapT=oa,ue&&_e.repeat.set(...ue),_e},g=(y,V,Q,ue,ee,_e=.5)=>{let de=[],pe=[],z=[],le=new tt(ue),Ve=new tt("#f3efe6"),je=new tt(ee),it=[[0,-.34],[.62,-.3],[.86,-.04],[.9,0],[.9,.035],[.96,.72],[.965,.8],[1,1],[.96,1],[.955,.86],[0,.86]];for(let pt=0;pt<=48;pt++){let x=pt/48,L=Math.max(0,(x-.6)/.4),G=V/2*Math.pow(1-Math.pow(L,2.3),.72)*(1-Math.pow(Math.max(0,(.1-x)/.1),2)*.22),H=_e*(L*L*1.4+Math.pow(Math.max(0,.25-x)/.25,2)*.25);for(let[D,ne]of it){let Re=ne>0?ne*(Q+H):ne*Q,Oe=L*L*(ne>0?ne*.055*y:ne*.06*y);de.push(D*G,Re,-(x-.5)*y-Oe);let Fe=ne<.02?je:ne<.04||ne>.79?Ve:le;pe.push(Fe.r,Fe.g,Fe.b)}}let qe=it.length;for(let pt=0;pt<48;pt++)for(let x=0;x<qe-1;x++){let L=pt*qe+x;z.push(L,L+1,L+qe,L+1,L+qe+1,L+qe)}let at=pt=>{let x=new Nt;return x.setAttribute("position",new ht(de.map((L,G)=>G%3?L:L*pt),3)),x.setAttribute("color",new ht(pe,3)),x.setIndex(pt>0?z:z.slice().reverse()),x.computeVertexNormals(),x},dt=f("#ffffff",.45,.1,{vertexColors:!0,side:It}),ut=new Lt;ut.add(new st(at(1),dt),new st(at(-1),dt));let _t=new Wa;_t.moveTo(-V*.39,-.3*Q),_t.lineTo(V*.39,-.3*Q),_t.lineTo(V*.43,Q),_t.lineTo(-V*.43,Q);let Ct=new st(new eg(_t),f(ue,.5,.1,{side:It}));return Ct.position.z=y*.5+.01,ut.add(Ct),ut},m=(y,V,Q,ue,ee)=>{let _e=new Wa,de=y/2-ue,pe=Q/2-ue;_e.absarc(de,pe,ue,0,Math.PI/2),_e.absarc(-de,pe,ue,Math.PI/2,Math.PI),_e.absarc(-de,-pe,ue,Math.PI,Math.PI*1.5),_e.absarc(de,-pe,ue,Math.PI*1.5,Math.PI*2);let z=Math.min(ue*.5,.12);return new st(new $m(_e,{depth:V-z*2,bevelEnabled:!0,bevelSize:z,bevelThickness:z,bevelOffset:-z,bevelSegments:2,curveSegments:5}).rotateX(-Math.PI/2).translate(0,z,0),ee)},p=(y,V,Q,ue,ee=0)=>(y.position.set(V,Q,ue),y.rotation.y=ee,y),T=(y,V,Q,ue=y)=>new st(new Mr(ue,y,V,14).translate(0,V/2,0),typeof Q=="string"?f(Q):Q),M=f("#17304a",.12,.5),b=(y,V,Q,ue)=>{let ee=new Lt;for(let _e of[-1,1])for(let de=0;de<ue;de++)ee.add(p(new st(new Dl(V/2,Math.max(.05,y-V),4,10).rotateZ(Math.PI/2),M),0,0,0));return ee},B=(y,V,Q,ue,ee,_e=1)=>{let de=new Lt,pe=Math.max(2,Math.round(Q/(V*1.9))),z=new Hr(.05,V,V*1.05);for(let le of[-1,1]){let Ve=new xr(z,M,pe);for(let je=0;je<pe;je++)Ve.setMatrixAt(je,new ot().makeTranslation(le*(y/2+.005),ue,ee-Q/2+(je+.5)*Q/pe));de.add(Ve)}if(_e){let le=Math.max(2,Math.round(y/(V*1.7))),Ve=new xr(new Hr(V*1.15,V,.05),M,le);for(let je=0;je<le;je++)Ve.setMatrixAt(je,new ot().makeTranslation(-y/2+(je+.5)*y/le,ue,ee-Q/2-.005));de.add(Ve)}return de},R=(y,V,Q,ue)=>{let ee=new Lt,_e=f("#eceff1",.5,.3);for(let de of[-1,1]){for(let le of[.45,.9])ee.add(p(new st(new Mr(.03,.03,V,6).rotateX(Math.PI/2),_e),de*y/2,Q+le,ue));let pe=Math.round(V/2),z=new xr(new Mr(.025,.025,.9,6).translate(0,.45,0),_e,pe+1);for(let le=0;le<=pe;le++)z.setMatrixAt(le,new ot().makeTranslation(de*y/2,Q,ue-V/2+le*V/pe));ee.add(z)}return ee},C=()=>{let y=new Lt,V=90,Q=new xr(new Mr(.012,.009,.55,5).rotateZ(Math.PI/2),f("#8a6b45",.95),V);for(let ue=0;ue<V;ue++){let ee=ft(0,6.28),_e=ft(.32,.52);Q.setMatrixAt(ue,new ot().compose(new I(Math.cos(ee)*_e,ft(.02,.22),Math.sin(ee)*_e),new nr().setFromEuler(new sr(ft(-.3,.3),-ee+Math.PI/2+ft(-.4,.4),ft(-.25,.25))),new I(1,1,1)))}y.add(Q);for(let ue=0;ue<3;ue++)y.add(p(new st(new Pi(.1,16,12).scale(.8,1.1,.8),f("#dfe3cf",.5)),Math.cos(ue*2.1)*.13,.13,Math.sin(ue*2.1)*.13));return y},F={cargo(){let y=new Lt,V=7;y.add(g(96,15,V,"#1f4f7d","#9c3a30",2.2));let Q=_(256,128,(le,Ve,je)=>{le.fillStyle="#fff",le.fillRect(0,0,Ve,je);for(let it=0;it<32;it++)le.fillStyle=it%2?"rgba(0,0,0,.16)":"rgba(255,255,255,.4)",le.fillRect(it*8,5,4,je-10);le.strokeStyle="rgba(0,0,0,.28)",le.lineWidth=7,le.strokeRect(0,0,Ve,je)}),ue=["#c8553d","#2f6f9f","#e0a43a","#4f8f6b","#dcd8cd","#8a4b7a","#d97a3a"],ee=[];for(let le=0;le<4;le++)for(let Ve=0;Ve<5;Ve++){let je=[3,4,4,3][le]-(Ve%4===0?1:0);for(let it=0;it<je;it++)ee.push([-5.4+Ve*2.7,V*.86+1.35+it*2.62,-30+le*14.6])}let _e=new xr(new Hr(2.5,2.55,12.2),f("#ffffff",.6,.2,{map:Q}),ee.length),de=new ot,pe=new tt;ee.forEach((le,Ve)=>{_e.setMatrixAt(Ve,de.makeTranslation(...le)),_e.setColorAt(Ve,pe.set(ue[(Ve*5+(Ve>>2))%7]))}),y.add(_e);let z=f("#f2efe8",.5);y.add(p(m(13,11,9,.5,z),0,V*.86,36));for(let le=0;le<4;le++)y.add(B(13,.85,8,V*.86+2+le*2.5,36));return y.add(p(m(17,2.6,5.5,.4,z),0,V*.86+11,34.5),B(17,1.3,4.6,V*.86+12.4,34.4)),y.add(p(T(1.5,6,"#c8453a",1.3),0,V*.86+11,40),p(T(.13,6,"#e6e6e6"),0,V*.86+13.6,34),R(14.2,74,V,-2)),y.userData={p:[2.7,V*.86+4*2.62+.04,-15.4],h:24,L:96,v:1.6},y},ferry(){let y=new Lt,V=4.4,Q=f("#f7f5ef",.45),ue=f("#2a7f9f",.5);y.add(g(52,11,V,"#f7f5ef","#2a7f9f",1.4));let ee=V*.86;for(let[_e,de,pe]of[[9.6,34,1],[8.8,28,1.5],[7.6,20,2]])y.add(p(m(_e,2.7,de,.8,Q),0,ee,pe),B(_e,1.05,de-3,ee+1.5,pe),p(m(_e+.8,.16,de+1.2,.8,ue),0,ee+2.7,pe)),ee+=2.86;y.add(p(T(1.1,3.4,"#2a7f9f",.9),0,ee,7),p(m(5.4,2.2,4,.5,Q),0,ee,-4.6),B(5.4,1,3.4,ee+1.2,-4.6),R(7.4,18,ee,2),p(T(.08,5,"#e6e6e6"),0,ee+2.2,-4));for(let _e of[-1,1])for(let de=0;de<3;de++)y.add(p(new st(new Dl(.55,2.6,6,14).rotateX(Math.PI/2),f("#e8772e",.5)),_e*5,V*.86+6.6,-4+de*6));return y.userData={p:[1.6,ee+.02,1.2],h:22,L:52,v:3},y},squid(){let y=new Lt,V=2.3;y.add(g(23,5.4,V,"#f4f2ec","#2c5f8c",1.3));let Q=V*.86,ue=f("#ffffff",.45);y.add(p(m(3.6,2.5,5,.35,ue),0,Q,5),B(3.6,.85,4.4,Q+1.6,5),p(m(4.1,.14,5.6,.35,f("#2c5f8c")),0,Q+2.5,5));for(let[pe,z]of[[-6.5,5.2],[1.6,5.8],[8.6,5]])y.add(p(T(.09,z,"#d9d9d9"),0,Q,pe));let ee=new Ya({color:"#fff7d8",emissive:"#ffe9a8",emissiveIntensity:1.5,roughness:.2}),_e=26,de=new xr(new Pi(.19,14,12).scale(1,1.35,1),ee,_e);for(let pe=0;pe<_e;pe++){let z=pe%2?1:-1,le=-6.3+(pe>>1)*1.22;de.setMatrixAt(pe,new ot().makeTranslation(z*1.25,Q+4.35-Math.sin((pe>>1)%6.5/6.5*3.14)*.28,le))}y.add(de);for(let pe of[-1,1])y.add(p(new st(new Mr(.03,.03,15.5,6).rotateX(Math.PI/2),f("#555")),pe*1.25,Q+4.62,1));y.add(p(m(1.2,.5,1.6,.15,f("#3f8f8a")),.6,Q,-2.4),p(m(1,.6,1.2,.15,f("#e8772e")),-.9,Q,-4));for(let pe=0;pe<5;pe++)y.add(p(new st(new rg(.32,.12,8,18),f("#23262b",.9)),pe%2?2.62:-2.62,1.25,-4+pe*2,Math.PI/2));return y.userData={p:[0,Q+2.66,5.4],h:11,L:23,v:.6},y},sail(){let y=new Lt,V=1.7;y.add(g(15,3.8,V,"#f6f2ea","#7a3b2e",.7));let Q=V*.86,ue=f("#a9763f",.55);y.add(p(m(2.2,.75,4.4,.4,f("#f6f2ea")),0,Q,.8),B(2.2,.3,3.6,Q+.42,.8),p(m(2.4,.1,4.6,.4,ue),0,Q+.75,.8),p(T(.1,15,"#e9e4d8",.07),0,Q,-1.2),p(new st(new Mr(.07,.07,6.4,8).rotateX(Math.PI/2),ue),0,Q+1.9,2));let ee=(de,pe,z,le)=>{let Ve=[],je=[],it=[];for(let at=0;at<=14;at++)for(let dt=0;dt<=14;dt++){let ut=at/14,_t=dt/14,Ct=pe*(1-Math.pow(ut,1.15)),pt=_t*Ct*z;Ve.push(Math.sin(_t*Math.PI)*le*(1-ut*.7)*(Ct/pe+.2),ut*de,pt),it.push(_t,ut)}for(let at=0;at<14;at++)for(let dt=0;dt<14;dt++){let ut=at*15+dt;je.push(ut,ut+1,ut+14+1,ut+1,ut+14+2,ut+14+1)}let qe=new Nt;return qe.setAttribute("position",new ht(Ve,3)),qe.setAttribute("uv",new ht(it,2)),qe.setIndex(je),qe.computeVertexNormals(),qe},_e=f("#fbf7ec",.8,0,{side:It,map:_(128,512,(de,pe,z)=>{de.fillStyle="#fbf7ec",de.fillRect(0,0,pe,z),de.fillStyle="rgba(160,140,110,.25)";for(let le=1;le<9;le++)de.fillRect(0,le*56,pe,2);de.fillStyle="#ff7a55",de.fillRect(0,300,pe,46)})});return y.add(p(new st(ee(12,6,1,1),_e),.02,Q+2.05,-1.1),p(new st(ee(10,5.2,-1,.9),f("#f3e8d2",.8,0,{side:It})),.02,Q+1.1,-1.35)),y.userData={p:[0,Q+.87,2.1],h:16,L:15,v:1.4},y}},S=3300,E=Wl(),P=Rg.map((y,V)=>{let Q=F[y.id](),ue=-(430+V*760+ft(-40,40)),ee=(V%2?1:-1)*ft(45,95);Q.traverse(pe=>{pe.isMesh&&(pe.castShadow=pe.receiveShadow=!0)});let _e=(V%2?-1:1)*ft(.5,1.1);Q.rotation.y=_e;let de=C();return de.position.set(...Q.userData.p),Q.add(de),n.add(Q),{d:y,g:Q,x:ee,z:ue,a:_e,met:E.some(pe=>pe.id===y.id)}}),k=new xr(new Oa(1,1).rotateX(-Math.PI/2),new wa({map:_(128,128,y=>{let V=y.createRadialGradient(64,64,4,64,64,62);V.addColorStop(0,"rgba(255,255,255,.85)"),V.addColorStop(.5,"rgba(255,255,255,.35)"),V.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=V,y.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,opacity:.55}),P.length*40);k.frustumCulled=!1,n.add(k);{let y=new Lt,V=f("#7d9a78",1),Q=f("#a9b7ad",1);for(let pe=0;pe<16;pe++){let z=ft(26,100),le=new st(new Pi(1,32,16,0,6.3,0,Math.PI/2),pe%3?V:Q);le.scale.set(ft(130,280),z,ft(80,170)),le.position.set(-1250+pe*165+ft(-40,40),-6,-S-460-ft(0,260)),y.add(le)}let ue=260,ee=new xr(new Hr(1,1,1).translate(0,.5,0),f("#ffffff",.8),ue),_e=new tt;for(let pe=0;pe<ue;pe++){let z=ft(-620,620);ee.setMatrixAt(pe,new ot().compose(new I(z,0,-S-300-ft(0,130)-Math.abs(z)*.16),new nr,new I(ft(9,20),ft(8,46)*Math.exp(-Math.abs(z)/420)+6,ft(9,20)))),ee.setColorAt(pe,_e.set(["#e9e2d4","#d9c9b0","#c9d3da","#e6b9a0","#f2efe8"][pe%5]))}y.add(ee);let de=new st(new Mr(900,960,6,80,1,!1),f("#d8cba8",1));de.scale.z=.32,de.position.set(0,-2.6,-S-500),y.add(de),n.add(y)}let W=new Ya({vertexColors:!0,roughness:.8,side:It}),X=(y,V)=>{let Q=atob(y),ue=new Uint8Array(Q.length);for(let ee=0;ee<Q.length;ee++)ue[ee]=Q.charCodeAt(ee);return new V(ue.buffer)},$={},Y=y=>{if($[y])return $[y];let V=jt.__FLOCK3D||{},Q=V[y]||V.sparrow||V.gull,ue={};for(let ee of["body","legs","fold","openL","openR"]){let[,_e,de,pe,z]=Q[ee],le=X(_e,Int16Array),Ve=X(de,Int8Array),je=new Float32Array(le.length),it=new Float32Array(Ve.length);for(let at=0;at<le.length;at++)je[at]=le[at]/16e3,it[at]=Ve[at]/127;let qe=new Nt;qe.setAttribute("position",new Ft(je,3)),qe.setAttribute("normal",new Ft(it,3)),qe.setAttribute("color",new Ft(X(pe,Uint8Array),3,!0)),qe.setIndex(new Ft(X(z,Uint16Array),1)),ue[ee]=qe}return $[y]=ue},oe=(y,V)=>{let Q=Y(y),ue=new Lt,ee={};for(let de in Q)ee[de]=new st(Q[de],W),ee[de].castShadow=!0,ue.add(ee[de]);ee.openL.position.set(-.205,.1,-.13),ee.openR.position.set(.205,.1,-.13),ue.scale.setScalar(V),ue.rotation.order="YXZ";let _e={g:ue,M:ee,f:ft(0,6),fly(de){ee.legs.visible=ee.fold.visible=!de,ee.openL.visible=ee.openR.visible=de},flap(de,pe,z){_e.f+=de*pe;let le=Math.sin(_e.f)*z+.12;ee.openR.rotation.z=le,ee.openL.rotation.z=-le}};return n.add(ue),_e},j=oe(e.kind||"sparrow",.3*($a[e.kind]||1)*1.25);j.fly(!0);let ge=(e.kd||[]).slice(0,5).map(y=>{let V=oe(y,.3*($a[y]||1));return V.fly(!0),V});for(let y of P)y.b=oe(y.d.k,.3*$a[y.d.k]*1.35),y.b.fly(!1);let ye=(()=>{let y=new Pi(1,20,12).scale(.075,.11,.34),V=new Dm(.12,.22,10).scale(.25,1,1).rotateX(Math.PI/2).translate(0,0,.4);return[y,V]})(),He=f("#b8cbd8",.25,.55),Ye=Array.from({length:7},()=>{let y=new Lt;return y.add(new st(ye[0],He),new st(ye[1],He)),n.add(y),{g:y,t:ft(0,4)}}),N=new I(0,9,0),ie={},Pe={x:0,y:0},xe=0,se=0,Ue=12,ze=100,Be=e.food>0?1:0,q=0,ae=null,w=null,Le=0,ce=0,Ie=0,he=0,Xe=0,Ee={a:0};addEventListener("keydown",y=>{if(ie[y.code]=1,/^(Arrow|Space)/.test(y.code)&&y.preventDefault(),!y.repeat){if(w){let V=/^(?:Digit|Numpad)([1-3])$/.exec(y.code);V?be(V[1]-1):(y.code==="KeyC"||y.code==="Enter")&&be(0);return}y.code==="KeyC"&&O(),y.code==="Space"&&ae&&K(),u&&u.key(y.code)}}),addEventListener("keyup",y=>{ie[y.code]=0});let De=null;i.addEventListener("pointerdown",y=>{De=[y.clientX,y.clientY],i.setPointerCapture(y.pointerId)}),i.addEventListener("pointermove",y=>{De&&(Pe.x=ta((y.clientX-De[0])/90,-1,1),Pe.y=ta((y.clientY-De[1])/90,-1,1))});let A=()=>{De=null,Pe.x=Pe.y=0};if(i.addEventListener("pointerup",A),i.addEventListener("pointercancel",A),r){let y=document.createElement("button");y.id="sflap",y.type="button",y.textContent="날갯짓",y.onpointerdown=V=>{V.preventDefault(),ie.Space=1,ae&&!w&&K()},y.onpointerup=y.onpointercancel=()=>{ie.Space=0},document.body.appendChild(y)}let v=null;t("sact").onclick=()=>O();let O=()=>{if(!(w||Le)){if(ae)return We(ae);v?(ae=v,Ee.a=0):u&&u.go()}},K=()=>{ae=null,Ue=11,se=.35,N.y+=.6,j.fly(!0)},te=null,J=(y,V,Q,ue,ee="triangle")=>{try{te=te||new(jt.AudioContext||jt.webkitAudioContext);let _e=te.createOscillator(),de=te.createGain(),pe=te.currentTime;_e.type=ee,_e.frequency.setValueAtTime(y,pe),_e.frequency.exponentialRampToValueAtTime(V,pe+Q),de.gain.setValueAtTime(ue,pe),de.gain.exponentialRampToValueAtTime(1e-4,pe+Q),_e.connect(de).connect(te.destination),_e.start(pe),_e.stop(pe+Q)}catch{}},Ne=t("stalk"),ve=(y,V,Q)=>{w=Q,Ne.innerHTML=`<b></b><small></small><p></p><div>${Q.map((ue,ee)=>`<button type="button" data-i="${ee}" ${ue[2]?"disabled":""}>${r?"":`<kbd>${ee+1}</kbd>`}${ue[0]}</button>`).join("")}</div>`,Ne.querySelector("b").textContent=y.d.n,Ne.querySelector("small").textContent=y.d.ship,Ne.querySelector("p").textContent=V,Ne.hidden=!1,t("sact").hidden=!0,J(1200,1700,.1,.03),setTimeout(()=>J(1500,1250,.1,.025),130)},be=y=>{let V=w&&w[y];!V||V[2]||(w=null,Ne.hidden=!0,V[1]())};Ne.onclick=y=>{let V=y.target.closest("button");V&&be(+V.dataset.i)};let We=y=>{let V=y.i||0;if(y.met&&!y.now)return ve(y,"어, 또 만났네! 바다가 이렇게 넓은데 말이야. 편히 쉬었다 가.",[["반가워, 잘 지내!",()=>K()],["조금 더 쉬었다 갈래",()=>{}]]);if(V<2)return y.i=V+1,ve(y,y.d.say[V],[[V?"멋지다! 우리 친구 할래?":"더 들려줘",()=>We(y)],["이제 가 볼게",()=>K()]]);if(y.now)return ve(y,y.d.bye,[["꼭 다시 만나자!",()=>K()]]);ve(y,Be?"좋아! 그런데 배가 좀 고프네. 혹시 물고기 있어?":"좋아! 그런데 배가 고파서 이야기가 잘 안 나와. 물 위로 뛰는 물고기를 하나 잡아다 줄래?",[["물고기를 나눠 준다",()=>{Be--,y.now=y.met=1,Xe++;let Q=Wl();Q.some(ue=>ue.id===y.d.id)||Q.push({id:y.d.id,n:y.d.n,ship:y.d.ship,k:y.d.k,t:Date.now()});try{localStorage.setItem("bk-sea-friends",JSON.stringify(Q))}catch{}J(880,1320,.18,.04),setTimeout(()=>J(1320,1760,.22,.035),160),fe(`${Ag(y.d.n,"과","와")} 친구가 됐어요!`,4),We(y)},!Be],["잡아서 다시 올게",()=>K()]])},fe=(y,V=5)=>{t("shint").textContent=y,he=V};fe(r?"화면을 끌어 방향을 잡고, 날갯짓 버튼으로 힘을 내요":"방향키로 날고, Space로 날갯짓해요. 배가 보이면 쉬어 가요",7);let Ce=t("stop").querySelector("b");Ce.textContent=`${e.from||"우리 동네"} → ${e.to||"먼 나라"}`;let rt=t("stop").querySelector("div");for(let y of P){let V=document.createElement("em");V.style.left=-y.z/S*100+"%",rt.appendChild(V),y.e=V}let Ae=new I,we=new I(0,9,-10),Je=new ot,Qe=new nr,mt=new I(1,1,1),U=performance.now(),me="",Z=y=>{q+=y,c.t.value=q;let V=(ie.ArrowRight||ie.KeyD?1:0)-(ie.ArrowLeft||ie.KeyA?1:0)+Pe.x,Q=(ie.ArrowUp||ie.KeyW?1:0)-(ie.ArrowDown||ie.KeyS?1:0)+Pe.y*-1,ue=ie.Space&&!ae,ee=0;for(let z of P){let le=z.g.userData,Ve=-Math.sin(z.a),je=-Math.cos(z.a);z.x+=Ve*le.v*y*.35,z.z+=je*le.v*y*.35;let it=le.L*.32,qe=(Sr(z.x,z.z,q)+Sr(z.x+Ve*it,z.z+je*it,q)+Sr(z.x-Ve*it,z.z-je*it,q))/3,at=Math.min(1,20/le.L);z.g.position.set(z.x,qe*(.35+at*.5),z.z),z.g.rotation.set(Math.sin(q*.7+z.a)*.022*(1+at),z.a,Math.sin(q*.55+z.a*3)*.028*(1+at*1.6)),z.g.updateMatrixWorld(),Ae.set(le.p[0]+1.05,le.p[1],le.p[2]).applyMatrix4(z.g.matrixWorld),z.np=z.np||new I,z.np.set(...le.p).applyMatrix4(z.g.matrixWorld);let dt=.468*z.b.g.scale.x;z.b.g.position.set(Ae.x,Ae.y+dt+Math.abs(Math.sin(q*3+z.a))*.015,Ae.z);let ut=ae===z||Vs(N.x-Ae.x,N.z-Ae.z)<40?Math.atan2(-(N.x-Ae.x),-(N.z-Ae.z)):z.a+Math.sin(q*.5)*.8;z.b.g.rotation.set(w&&ae===z?Math.sin(q*9)*.05:0,ut,0);for(let _t=0;_t<40;_t++){let Ct=_t/40,pt=le.L*(.46+Ct*1.1),x=(_t%2?1:-1)*(le.L*.05+Ct*le.L*.16),L=z.x-Ve*pt+je*x,G=z.z-je*pt-Ve*x,H=(le.L*.05+Ct*le.L*.1)*(1+Math.sin(q*1.3+_t)*.12);k.setMatrixAt(ee++,Je.compose(Ae.set(L,Sr(L,G,q)+.1,G),Qe,mt.set(H*1.2,1,H*1.2)))}}if(k.instanceMatrix.needsUpdate=!0,ae){let z=ae,le=z.np,Ve=z.a+2.2;Ee.a=Math.min(1,Ee.a+y*.9);let je=z.g.userData;Ae.set(je.p[0]-.95,je.p[1],je.p[2]+.35).applyMatrix4(z.g.matrixWorld),Ae.y+=.468*j.g.scale.x;let it=N.distanceTo(Ae);N.lerp(Ae,1-Math.exp(-y*(it>.25?3.4:12))),xe+=Math.atan2(Math.sin(Math.atan2(-(z.b.g.position.x-N.x),-(z.b.g.position.z-N.z))-xe),Math.cos(Math.atan2(-(z.b.g.position.x-N.x),-(z.b.g.position.z-N.z))-xe))*Math.min(1,y*5),se=0,Ie*=.9;let qe=it<.35;j.fly(!qe),j.flap(y,16,.8),ze=Math.min(100,ze+y*24),qe&&!z.hi&&(z.hi=1,setTimeout(()=>{ae===z&&!w&&We(z)},350)),qe||(z.hi=0);let at=3.3+j.g.scale.x*2,dt=Ve;s.position.lerp(Ae.set((N.x+z.b.g.position.x)/2+Math.sin(dt)*at,N.y+1.05,(N.z+z.b.g.position.z)/2+Math.cos(dt)*at),1-Math.exp(-y*3)),we.lerp(Ae.set((N.x+z.b.g.position.x)/2,N.y-.8,(N.z+z.b.g.position.z)/2),1-Math.exp(-y*5)),s.lookAt(we)}else{let z=Sr(N.x,N.z,q),le=N.y-z;if(!(u&&u.move(y,V,Q,ue,z)))if(ce>0)ce-=y,N.y=z+.3*j.g.scale.x,ze=Math.min(100,ze+y*16),ce<=0&&(se=.5,Ue=10);else{xe-=V*1.35*y,se+=(Q*.62-se)*Math.min(1,y*3),ue&&ze>0?(ze-=y*7,Ue+=(17.5-Ue)*y*1.6):(Ue+=(12-Math.sin(se)*7-Ue)*y*.9,le<4?ze=Math.min(100,ze+y*6):ze=Math.max(0,ze-y*1.6*(se>.1?2:1))),(ie.ShiftLeft||ie.ShiftRight)&&(Ue+=y*12,se=Math.max(-.8,se-y*3)),Ue=ta(Ue,7,26),N.x-=Math.sin(xe)*Math.cos(se)*Ue*y,N.z-=Math.cos(xe)*Math.cos(se)*Ue*y,N.y+=(Math.sin(se)*Ue+(ue&&ze>0?1.1:-.45))*y,ze<=0&&(N.y-=y*1.6);let it=Sr(N.x,N.z,q)+.55;N.y<it&&(u&&u.touch(se,Ue,Q)||(ze<=0?(ce=4.2,fe("지쳐서 물 위에 잠깐 떠 있어요. 배에서 쉬면 더 빨리 힘이 나요",4),J(300,160,.25,.03)):(N.y=it,se=Math.max(se,.03)))),N.y=Math.min(N.y,70),N.x=ta(N.x,-420,420),N.z>60&&(N.z=60);for(let qe of P){let at=qe.g.userData,dt=N.x-qe.x,ut=N.z-qe.z,_t=Math.cos(-qe.a),Ct=Math.sin(-qe.a),pt=dt*_t+ut*Ct,x=-dt*Ct+ut*_t;Math.abs(dt*Math.cos(qe.a)-ut*Math.sin(qe.a))<at.L*.085+.8&&Math.abs(dt*Math.sin(qe.a)+ut*Math.cos(qe.a))<at.L*.52&&N.y<at.p[1]+1.2+qe.g.position.y&&(N.y+=y*16)}}Ie+=(V*-.62-Ie)*Math.min(1,y*4),j.fly(ce<=0),j.flap(y,ue?19:se>.15?14:5.5,ue?.85:se>.15?.6:.16);let Ve=4.3+j.g.scale.x*3.2+Ue*.05;Ae.set(N.x+Math.sin(xe)*Ve,N.y+1.15+j.g.scale.x-se*1.6,N.z+Math.cos(xe)*Ve);let je=Sr(Ae.x,Ae.z,q)+.9;Ae.y<je&&(Ae.y=je),s.position.lerp(Ae,1-Math.exp(-y*5)),we.lerp(Ae.set(N.x-Math.sin(xe)*7,N.y+.5+se*4,N.z-Math.cos(xe)*7),1-Math.exp(-y*7)),s.lookAt(we)}j.g.position.copy(N),j.g.rotation.set(se*.8,xe,Ie),ge.forEach((z,le)=>{if(z.out)return;let Ve=(le>>1)+1,je=le%2?1:-1,it=Math.cos(xe),qe=Math.sin(xe),at=je*Ve*1.25,dt=Ve*1.15,ut=N.x+it*at+qe*dt,_t=N.z-qe*at+it*dt,Ct=N.y+.15*Ve+Math.sin(q*1.6+le)*.2;if(ae){let H=q*.8+le*1.26;ut=N.x+Math.cos(H)*5,_t=N.z+Math.sin(H)*5,Ct=N.y+3+Math.sin(H*2)*.6}let pt=z.g.position,x=1-Math.exp(-y*3.4),L=ut-pt.x,G=_t-pt.z;Vs(L,G)>60&&pt.set(ut,Ct,_t),pt.x+=L*x,pt.y+=(Ct-pt.y)*x,pt.z+=G*x,z.g.rotation.set(0,ae?Math.atan2(-L,-G):xe,Ie*.6),z.flap(y,13+le%3,.7)});for(let z of Ye){if(z.t-=y,z.t<0){let je=xe+ft(-.6,.6),it=ft(18,55);z.x=N.x-Math.sin(je)*it,z.z=N.z-Math.cos(je)*it,z.a=ft(0,6.28),z.t=z.T=ft(1.5,2.1),z.w=0,z.on=!P.some(qe=>Vs(qe.x-z.x,qe.z-z.z)<qe.g.userData.L*.5)}let le=1-z.t/z.T,Ve=Sr(z.x,z.z,q)+Math.sin(le*Math.PI)*2.3-.25;z.g.visible=z.on,z.g.position.set(z.x+Math.sin(z.a)*le*-4,Ve,z.z+Math.cos(z.a)*le*-4),z.g.rotation.set(Math.cos(le*Math.PI)*1,z.a,0,"YXZ"),z.on&&!ae&&z.g.position.distanceTo(N)<1.75&&(z.on=!1,Be++,J(700,1500,.12,.04),fe("물고기를 잡았어요! 배에 사는 새와 나눠 먹으면 친구가 돼요",4))}if(h.position.copy(N).addScaledVector(o,150),h.target.position.copy(N),d.position.copy(s.position),n.userData.sea.material.uniforms.o.value.set(s.position.x,s.position.z),v=null,!ae){let z=34;for(let le of P){let Ve=le.np.distanceTo(N);Ve<z&&(z=Ve,v=le)}}let _e=t("sact"),de=w?"":ae?Ee.a>.9?"말 걸기":"":v?`${v.d.ship}에 내려앉기`:u?u.act():"";if(de!==me&&(me=de,_e.hidden=!de,_e.innerHTML=r?"":"<kbd>C</kbd>",_e.append(de)),he>0&&(he-=y)<=0){let z=P.filter(le=>le.z<N.z-20).sort((le,Ve)=>Ve.z-le.z)[0];t("shint").textContent=z?ze<30?"물 위를 낮게 날면 힘이 덜 들어요":"":"육지가 보여요! 거의 다 왔어요",he=0,u&&u.hint&&u.hint()}t("stop").querySelector("i").style.width=ta(-N.z/S*100,0,100)+"%";for(let z of P)z.e.className=z.met?"m":"";let pe=`${Math.round(ze)}|${Be}|${P.filter(z=>z.met).length}`;if(pe!==jt.__stk&&(jt.__stk=pe,t("sst").innerHTML=`${u?u.label():"체력"}<div><i style="width:${ze}%"></i></div>물고기 <b>${Be}</b> · 배 친구 <b>${P.filter(z=>z.met).length}</b>/${P.length}`),!Le&&N.z<-S-60){Le=1;let z=jt.__FLY;z&&z.leave({from:"바다",to:e.to,kind:e.kind,flock:ge.length,kd:e.kd});try{sessionStorage.removeItem("bk-sea");let le=JSON.parse(sessionStorage.getItem("wild-go")||"{}");le.food=(le.food||0)+Be*2,le.sea=Xe,u&&u.end(le),sessionStorage.setItem("wild-go",JSON.stringify(le)),e.live?sessionStorage.setItem("wild-live",JSON.stringify(e.live)):sessionStorage.setItem("birdtown-go",e.id)}catch{}setTimeout(()=>location.reload(),1300)}},re=jt.__SEA={step:y=>Z(y),get X(){return u},p:N,ships:P,S:n,cam:s,R:a,K:ie,get on(){return ae},set on(y){ae=y,Ee.a=0},act:O,pick:be,get talk(){return w},get fish(){return Be},set fish(y){Be=y},set yaw(y){xe=y},render:()=>a.render(n,s),stop:!1};u=jt.__SEAX?jt.__SEAX({T:{Mesh:st,Group:Lt,Geo:Nt,Attr:ht,Std:Ya,Basic:wa,Shader:tr,Color:tt,V3:I,Inst:xr,M4:ot,Q:nr,Sphere:Pi,Cyl:Mr,Plane:Oa,Euler:sr,Fog:Tl,Dbl:It},opts:e,scene:n,cam:s,sun:h,sky:d,U:c,waves:ra,wave:(y,V)=>Sr(y,V,q),P:S,pos:N,me:j,crew:ge,ships:P,bird:oe,geo:Y,size:$a,tex:_,mat:f,keys:ie,joy:Pe,beep:J,hint:fe,talk:ve,R:a,coarse:r,fishGeo:ye,fishMat:He,close:()=>{w=null,Ne.hidden=!0},get talking(){return w},get ship(){return ae},get time(){return q},get yaw(){return xe},set yaw(y){xe=y},get pitch(){return se},set pitch(y){se=y},get speed(){return Ue},set speed(y){Ue=y},get st(){return ze},set st(y){ze=Math.max(0,Math.min(100,y))},get fish(){return Be},set fish(y){Be=Math.max(0,y)},get rest(){return ce},set rest(y){ce=y},set roll(y){Ie=y},look:we}):null;{const y=Z;Z=V=>{u&&u.pre(V),y(V),u&&u.post(V)}}s.position.set(0,10.5,6),Z(.016),a.compile(n,s),a.render(n,s),jt.__FLY&&jt.__FLY.hide();let Te=()=>{if(re.stop)return;let y=performance.now(),V=Math.min(.05,(y-U)/1e3);U=y,Z(V),a.render(n,s),requestAnimationFrame(Te)};return Te(),re}jt.__runSea=Yl;{let e=null;try{e=JSON.parse(sessionStorage.getItem("bk-sea")||"null")}catch{}if(e){let t=()=>Yl(e);if(jt.__FLOCK3D)t();else{let r=document.createElement("script");r.src="flock.js",r.onload=t,r.onerror=t,document.head.appendChild(r)}}}})();/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
