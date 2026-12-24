import{W as Ft}from"./three-renderer-BpolrP5s.js";import{s as K,T as E,c as qe,e as P,S as Ve,F as ze,g as Pt,a as ie,b as Me,f as jt,l as H,d as qt}from"./index-CwGTGj44.js";import{c6 as we,c7 as We,i as rt,H as Dt,bt as Lt,an as he,e as De,c8 as me,c9 as Et,C as Le,ca as ct,cb as lt,al as Te,cc as Ee,cd as _t,g as fe,V as de,ce as It,M as pt,cf as ut,ak as ke,D as _e,bE as se,cg as be,ch as Ie,ci as Ge,am as Se,cj as Xe,ck as Gt,cl as Vt,S as Wt,av as Xt,bs as ft,cm as Be,aE as Bt,a1 as Ot,a3 as Yt,cn as Ht,aB as Ut,co as et,P as tt,a as Nt,cp as ot,cq as at,cr as Zt,bR as Kt}from"./three-core-Cf1p2m8y.js";import"./react-CrowJ5J7.js";const A=(o=0,s=0,e=0)=>new De(o,s,e),X=(o,s,e)=>A(Math.sin(o)*s,e,Math.cos(o)*s);function Jt(){return{uTime:{value:0},uWave:{value:-1},uGuide:{value:0},uTouch:{value:new de(0,0,0,0)},uHead:{value:A()},uFlash:{value:0},uRise:{value:-1},uRear:{value:0},uRatio:{value:1},uSpeed:{value:0}}}const dt=`
  uniform float uTime, uRise, uFlash, uRear;
  uniform vec3 uHead;
  uniform vec4 uTouch;
  varying vec3 vAt;
  float hash31(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float wave(vec3 p){
    return p.y+.12*sin(p.x*4.7+p.z*3.)+.06*sin(p.z*9.+p.y*12.);
  }
  float releaseTime(vec3 p){return 17.62+(6.1-wave(p))*.421;}
  float joinTime(vec3 p){return 21.59+wave(p)*.524;}
`,vt=`
  float light = smoothstep(-.12,1.05, uRise-vAt.y+.16*sin(vAt.x*3.+vAt.z*4.));
  float nearTip = max(0.,1.-distance(vAt,uHead)*.69)*smoothstep(2.92,3.52,uTime)*(1.-smoothstep(10.48,11.36,uTime));
  light = max(light,nearTip);
  float dt = releaseTime(vAt)-uTime;
  float grain = hash31(floor(vAt*92.));
  if (uRear<.5) {
    if (light<.003+grain*.057 || dt<-.26+grain*.36) discard;
    vec3 edge = vec3(.24,.64,1.)*(1.-smoothstep(-.12,.32,dt));
    float dawn = 1. - smoothstep(0.,.78,abs((uTime-10.48)*4.35+vAt.y-5.82));
    outgoingLight *= light * (.46+.55*smoothstep(10.48,11.1,uTime+vAt.y*.18-1.05));
    float sky = 1.-smoothstep(.01,.51,light);
    outgoingLight += vec3(.54,.76,1.)*uTouch.w*exp(-distance(vAt,uTouch.xyz)*5.);
    outgoingLight += sky * vec3(.005,.028,.106);
    outgoingLight += edge+vec3(.23,.54,1.)*(nearTip*nearTip*.78+dawn*.35+uFlash*.19*max(0.,vAt.y-3.6));
  }
`,Qt=`
  float dt = uTime-joinTime(vAt);
  // Bóng tiếp xúc ở hai lớp viền kem và mặt đĩa.
  float radius=length(vAt.xz);
  float up=clamp((vAt.y-1.15)*3.1,0.,1.);
  float edge=mix(1.62,1.104,up);
  vec2 dist=vec2(max(0.,radius-edge),abs(vAt.y-mix(.17,1.474,up)));
  float occlusion=1.-.39*exp(-length(dist)*8.);
  float below=1.-.21*exp(-abs(vAt.y-mix(1.26,2.517,smoothstep(1.44,1.92,vAt.y)))*17.);
  vec3 shaded=mix(vec3(1.01,.99,.95),vec3(.54,.717,.94),smoothstep(-1.22,1.41,vAt.x));
  outgoingLight += vec3(.54,.76,1.)*uTouch.w*exp(-distance(vAt,uTouch.xyz)*7.);
  outgoingLight*=occlusion*below*shaded;
  vec3 high=max(vec3(0.),outgoingLight-.57);
  outgoingLight=min(outgoingLight,vec3(.57))+.443*(1.-exp(-high*2.18));
  if(dt < -.08+hash31(floor(vAt*102.))*.38) discard;
  outgoingLight = mix(vec3(.52,.82,1.25),outgoingLight,smoothstep(.02,.56,dt));
`;function ht(o,s,e){return o.customProgramCacheKey=()=>"ice:"+s,o.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vAt;
`+t.vertexShader.replace("#include <project_vertex>",`
      vec4 obj = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        obj = instanceMatrix * obj;
      #endif
      vAt = (modelMatrix*obj).xyz;
      #include <project_vertex>
    `),t.fragmentShader=dt+t.fragmentShader.replace("#include <opaque_fragment>",(s==="tree"?vt:Qt)+`
#include <opaque_fragment>`)},o}function Y(o,s,e,t){const n=new me(s,e,t.length),i=new Et;return t.forEach((a,c)=>{i.position.copy(a.pos),typeof a.size=="number"?i.scale.setScalar(a.size):i.scale.copy(a.size),a.rot?i.rotation.copy(a.rot):i.rotation.set(0,0,0),i.updateMatrix(),n.setMatrixAt(c,i.matrix),a.color!==void 0&&n.setColorAt(c,new Le(a.color))}),o.add(n),n}function ee(o,s,e,t=A()){const n=new he(s,e);return n.position.copy(t),o.add(n),n}function ve(o,s=96){return new _t(o.map(([e,t])=>new fe(e,t)),s)}function $t(){const e=new Uint16Array(131072),t=K(2512);for(let i=0;i<128;i++)for(let a=0;a<256;a++){const c=a/256,l=i/128,p=Math.pow(l,2.5);let u=.046+p*.65,d=.08+p*.87,v=.135+p*1.26;l<.32&&(u+=.44,d+=.46,v+=.49),l>.48&&l<.65&&t()<.025&&(u+=12,d+=10,v+=6);for(const[R,z,x,g,k,w]of[[.14,.66,.056,.112,4,0],[.36,.53,.011,.21,6,0],[.67,.755,.085,.077,7,1],[.923,.54,.024,.21,4,0],[.56,.62,.009,.17,8,1],[.78,.46,.075,.012,3,0]]){const D=k*qe((1-Math.pow((c-R)/x,6)-Math.pow((l-z)/g,6))*4);u+=D*(w?1:.71),d+=D*.87,v+=D*(w?.69:1)}const T=(i*256+a)*4;e[T]=we.toHalfFloat(u),e[T+1]=we.toHalfFloat(d),e[T+2]=we.toHalfFloat(v),e[T+3]=we.toHalfFloat(1)}const n=new We(e,256,128,rt,Dt);return n.mapping=Lt,n.needsUpdate=!0,n}function mt(){const o=[],s=[],e=(i,a,c)=>{const l=i*E/10,p=(i%2?.438:1)*a;return A(Math.sin(l)*p,Math.cos(l)*p,c)},t=(i,a,c,l)=>{o.push(...i.toArray(),...a.toArray(),...c.toArray());for(let p=0;p<3;p++)s.push(l,l*.72+.28,l*.45+.55)};for(const i of[1,-1])for(let a=0;a<10;a++){const c=e(a,1,0),l=e(a+1,1,0),p=e(a,.73,i*(a%2?.16:.11)),u=e(a+1,.73,i*(a%2?.11:.16));t(c,p,l,a%2?.49:1),t(l,p,u,a%2?1:.82),t(p,A(0,0,i*.385),u,a%2?.94:.32)}const n=new Te;return n.setAttribute("position",new Ee(o,3)),n.setAttribute("color",new Ee(s,3)),n.computeVertexNormals(),n}function gt(){const o=new ct,s=[[0,1],[.052,.952],[.052,.749],[.233,.861],[.26,.795],[.052,.635],[.052,.498],[.28,.643],[.313,.573],[.052,.38],[.052,.24],[.125,.216]];for(let e=0;e<6;e++){const t=e*E/6;for(const[n,i]of[...s,...s.slice(1,-1).reverse().map(([a,c])=>[-a,c])]){const a=n<0?t+E/6:t,c=Math.cos(a)*n+Math.sin(a)*i,l=Math.cos(a)*i-Math.sin(a)*n;!e&&n===0?o.moveTo(c,l):o.lineTo(c,l)}}return o.closePath(),new lt(o,{depth:.045,bevelSize:.012,bevelThickness:.018,bevelSegments:1})}function eo(o,s,e,t,n){const i=new It,a=new pt,c=new De,l=new De,p=g=>{const k=[];return g.traverse(w=>{w instanceof me&&w.userData.pick&&k.push(w)}),k},u=p(o),d=p(s);let v;function T(){v&&(v.mesh.setMatrixAt(v.i,v.matrix),v.mesh.instanceMatrix.needsUpdate=!0,v=void 0)}function R(g){if(!v)return;const{at:k,mesh:w,i:D,matrix:I}=v,F=g.clock-k;if(F>=1.14||F<0||g.phase==="INTRO"){T(),n.uTouch.value.w=0;return}const _=w.userData.pick==="flake"?1-.99*P(.04,.38,F)*(1-P(.52,1.14,F)):1+.18*Math.sin(Math.PI*P(0,.56,F));a.copy(I).scale(c.setScalar(_)),w.setMatrixAt(D,a),w.instanceMatrix.needsUpdate=!0,c.setFromMatrixPosition(I).applyMatrix4(w.matrixWorld),n.uTouch.value.set(c.x,c.y,c.z,4.1*Math.exp(-3.7*F))}function z(g,k,w,D,I){const F=w.phase==="TREE_INTERACTIVE"?u:d,C={kind:"sky",index:-1,mesh:void 0,x:0,y:0};let _=1/0;const j=t.position;function f(h,m,b){if(I&&h!==I||c.x*j.x+c.z*j.z<0)return;l.copy(c).project(t);const L=(l.x+1)*.5*g,B=(1-l.y)*.5*k,O=Math.hypot(L-(D?.x??.54*g),B-(D?.y??.48*k)),U=O+(h==="lamp"?5:0);U>=_||D&&O>(h==="lamp"?12:Math.max(18,.025*Math.min(g,k)))||(_=U,Object.assign(C,{kind:h,index:m,mesh:b,x:L,y:B}))}for(const h of F)if(h.userData.pick!=="candle")for(let m=0;m<h.count;m++)h.getMatrixAt(m,a),c.setFromMatrixPosition(a).applyMatrix4(h.matrixWorld),f(h.userData.pick,m,h);return F===u&&e.forEach((h,m)=>{c.copy(h.p).applyMatrix4(o.matrixWorld),f("lamp",m)}),C}function x(g,k,w,D){const I=w.phase==="TREE_INTERACTIVE"?u:d;i.setFromCamera(new fe(D.x/g*2-1,1-D.y/k*2),t);const F=i.intersectObjects(I,!1).find(f=>f.object.userData.pick==="candle"||f.point.x*t.position.x+f.point.z*t.position.z>=0),{mesh:C,index:_,kind:j}=F?{mesh:F.object,index:F.instanceId,kind:F.object.userData.pick}:z(g,k,w,D);return C&&j!=="candle"&&(T(),C.getMatrixAt(_,a),v={mesh:C,i:_,at:w.clock,matrix:a.clone()}),{kind:j,index:_}}return{pick:x,update:R,targets:z}}const ge=o=>Math.max(.06,(5.64-o)*.35+.055);function to(o,s){const e=K(15561),t=o?138e3:31e4,n=new Float32Array(t*9),i=new Uint8Array(t*9);let a=0;const c=(d,v,T,R,z)=>{if(!(a+9>n.length))for(const x of[d,v,T]){const g=x===T?z:R;i[a]=Math.min(255,g.r*255),n[a++]=x.x,i[a]=Math.min(255,g.g*255),n[a++]=x.y,i[a]=Math.min(255,g.b*255),n[a++]=x.z}},l=new Le("#0d3454"),p=new Le("#d5eeff");for(let d=-1;d<18;d++){const v=.56+d*.282,T=Math.max(5,Math.round(16-d*.58)),R=d*2.403;for(let z=0;z<T;z++){const x=R+E*(z+e()*.21)/T,g=X(x,1,0),k=X(x+E/4,1,0),w=ge(v)*(.87+e()*.185),D=v+(e()-.5)*.22,I=(e()-.5)*.34,F=j=>g.clone().multiplyScalar(w*j).addScaledVector(k,I*j*j).setY(D+w*(.15-.43*j+.162*Math.pow(j,5))+.122*j*j),C=Math.round(5+w*5.3),_=e()*.37+.59;e()<.75&&s.push({p:F(.89+e()*.13).addScaledVector(k,(e()-.5)*.46),size:.7+e()*.8,warm:e()<.59,seed:e()});for(let j=0;j<=C;j++)for(let f=-1;f<2;f+=2){if(j===C&&f===1)continue;const h=.095+.905*j/C,m=F(h),b=g.clone().multiplyScalar(.6+e()*.34).addScaledVector(k,j===C?0:f*(1.09-.56*h+e()*.31)).setY(.11+e()*.39+h*.19).normalize(),L=A(b.z,0,-b.x).normalize(),B=(.13+(1-h)*w*.36+.06*w)*(.77+e()*.47),O=qe((e()*1.21-.27+h*.4)*_),U=Math.floor((o?11:22)+B*(o?17:36)),S=(.19+.81*h)*(.72+.41*e()),q=l.clone().multiplyScalar(S*.51),r=l.clone().lerp(p,.016+O*.15).multiplyScalar(S*.61),y=p.clone().multiplyScalar(S*(.12+.94*O)),M=m.clone().addScaledVector(b,B);c(m.clone().addScaledVector(L,-.032),m.clone().addScaledVector(L,.032),M,q,r);for(let V=0;V<U;V++){const G=e(),W=V*2.4+e(),re=Math.cos(W),te=Math.sin(W),N=(.047+.06*e())*(1-.36*G),Q=(o?.024:.015)*(.6+e()*.62),Z=m.clone().addScaledVector(b,G*B);Z.y+=G*G*.062;const oe=Z.clone().addScaledVector(L,Q);oe.y+=Q*.46;const J=Z.clone().addScaledVector(L,-Q);J.y-=Q*.46;const $=Z.clone().addScaledVector(b,.047+e()*.089).addScaledVector(L,N*re);$.y+=te*N;const ce=qe(.37+te*.46+e()*.42+G*.18),pe=r.clone().lerp(y,ce).multiplyScalar(.69+e()*.7);c(oe,J,$,q.clone().lerp(r,ce),pe)}if(O>.43){const V=p.clone().multiplyScalar((.49+e()*.66)*(.4+.6*h));let G=m,W=m;const re=o?3:5;for(let te=1;te<=re;te++){const N=te/re,Q=(.021+.043*e())*O*Math.sin(N*2.92),Z=m.clone().addScaledVector(b,B*N);Z.y+=.051+N*N*.078+e()*.027;const oe=Z.clone().addScaledVector(L,-Q),J=Z.clone().addScaledVector(L,Q),$=V.clone().multiplyScalar(.48+N*.58);c(G,W,oe,$,V),c(oe,W,J,V,$),G=oe,W=J}}}}}const u=new Te;return u.setAttribute("position",new Se(n.slice(0,a),3)),u.setAttribute("tint",new Se(i.slice(0,a),3,!0)),u}function oo(o,s){const e=new ut,t=[],n=new ke({uniforms:o,side:_e,vertexShader:`
      attribute vec3 tint;
      varying vec3 vAt,vColor;
      void main(){
        vColor=tint*vec3(.84,.92,1.06);
        vAt=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vAt,1.);
      }`,fragmentShader:dt+`
      varying vec3 vColor;
      void main(){
        float side=clamp(.5-vAt.x*.27,0.,1.);
        vec3 outgoingLight=vColor*mix(vec3(.42,.59,.86),vec3(1.,1.07,1.12),side);
        outgoingLight+=vec3(.015,.051,.12)*pow(smoothstep(.4,1.9,abs(vAt.x)),2.);
        `+vt+`
        gl_FragColor=vec4(outgoingLight,1.);
        #include <colorspace_fragment>
      }`});ee(e,to(s,t),n);const i=(x,g,k={})=>ht(new Xe({metalness:x,roughness:g,...k}),"tree",o),a=[],c=[],l=[],p=[],u=[],d=K(1225),v=[11919871,16439701,1398450,15595263,3506634,410260,15515001];for(let x=0;x<12;x++){const g=.644+x*.386,k=Math.round(14-x*.91),w=x*1.99-.64;for(let D=0;D<k;D++){const I=w+E*(D+d()*.3)/k,F=(.098+d()*.083)*(1-g*.076),C=X(I,ge(g)*(.913+d()*.088)+.087,g+(d()-.5)*.21),_=(x+D*3)%v.length,j=.186+d()*.133;if(u.push({pos:C.clone().add(A(0,F+j*.5,0)),size:A(.004,j,.004)}),(D+x)%5===3)l.push({pos:C,size:F*1.34,rot:new se(0,I,d()*E,"YXZ")});else if(a.push({pos:C,size:F,color:v[_]}),c.push({pos:C.clone().add(A(0,F,0)),size:A(.235*F,.29*F,.235*F)}),_===2||_===4||_===5){const f=new se(1.22,I,-.25,"YXZ");p.push({pos:C,size:F,rot:f})}}}Y(e,new be(1,s?14:24,s?10:16),i(.71,.157),a).userData.pick="ball";const T=i(.82,.23,{color:16767889});Y(e,new Ie(.88,1,1,8),T,c),Y(e,new Ie(.85,1,1,4),T,u),Y(e,new Ge(1,.021,4,32),T,p),Y(e,gt(),i(.6,.29,{emissive:6720444,emissiveIntensity:.56}),l).userData.pick="flake";const R=i(.6,.174,{vertexColors:!0,side:_e,emissive:5737944,emissiveIntensity:.28}),z=ee(e,mt(),R,A(0,Ve,.044));z.scale.setScalar(.452);for(let x=0;x<470;x++){const g=(x+d())/470,k=g*E*8.3,w=.428+g*4.76+Math.sin(k*3)*.097+(d()-.5)*.21;t.push({p:X(k,ge(w)*(.928+d()*.162)+.108,w),size:.42+d()*.76,warm:d()<.64,seed:d()})}return{root:e,lamps:t,star:z,crystal:R}}function xt(o,s,e){const t=document.createElement("canvas");t.width=o,t.height=s,e(t.getContext("2d"));const n=new Vt(t);return n.colorSpace=Wt,n.anisotropy=4,n}function ao(o){return xt(1024,512,s=>{const e=K(11235),t=s.createLinearGradient(0,0,0,512),n=o?["#b5cfe4","#fffdf7","#eff9ff","#d1ecff","#99bcd9"]:["#7599bd","#e4f7ff","#bde6ff","#80b8e1","#437bb2"];[0,.18,.4,.83,1].forEach((i,a)=>t.addColorStop(i,n[a])),s.fillStyle=t,s.fillRect(0,0,1024,512);for(let i=0;i<1400;i++)s.fillStyle=e()<.49?"rgba(61,95,121,.038)":"rgba(255,255,255,.092)",s.fillRect(e()*1024-200,e()*512,e()*470,e()*2.6);for(let i=0;i<17e3;i++)s.fillStyle=e()<.49?"rgba(24,55,78,.124)":"rgba(255,255,255,.24)",s.fillRect(1024*e(),512*e(),e()*2+.4,e()*2)})}function no(o,s){const e=ve([[o-.15,-.11],[o+.004,-.135],[o+.026,-.125],[o+.042,-.102],[o+.047,-.072],[o+.038,-.03],[o+.02,.003],[o-.02,.023],[o-.109,.033],[o-.29,.04],[0,.04]],192),t=e.attributes.position;for(let n=0;n<t.count;n++){const i=t.getX(n),a=t.getZ(n),c=Math.atan2(i,a),p=(.06+.14*Math.pow(.5+.5*Math.cos(c*s+.13),2))*(.87+.25*Math.cos(3*c)+.12*Math.sin(7*c));t.setY(n,t.getY(n)-p*Math.min(1,Math.max(0,(.006-t.getY(n))*10)))}return e.computeVertexNormals(),e}function so(){const o=ve([[.52,0],[.86,.12],[1,.28],[.96,.47],[.81,.72],[.62,.96],[.48,1.13],[.335,1.29],[.18,1.41],[.064,1.51],[0,1.56]],40),s=o.attributes.position;for(let e=0;e<s.count;e++){const t=s.getY(e),n=Math.atan2(s.getX(e),s.getZ(e)),i=Math.hypot(s.getX(e),s.getZ(e))*(1+.171*Math.cos(n*8));s.setXYZ(e,Math.sin(n+t*1.21)*i+t*t*.135,t,Math.cos(n+t*1.21)*i)}return o.computeVertexNormals(),o}function io(){return xt(1024,512,o=>{const s=o.createLinearGradient(0,0,0,512);s.addColorStop(0,"#e1f2ff"),s.addColorStop(.48,"#fffef6"),s.addColorStop(1,"#edf2ff"),o.fillStyle=s,o.fillRect(0,0,1024,512),o.fillStyle="#13345d",o.textAlign="center",o.font='314px "Great Vibes"',o.fillText(Pt.recipient,504,353,745);for(const e of[104,920])o.beginPath(),o.moveTo(e,211),o.lineTo(e+9,247),o.lineTo(e+37,256),o.lineTo(e+9,265),o.lineTo(e,301),o.lineTo(e-9,265),o.lineTo(e-37,256),o.lineTo(e-9,247),o.fillStyle="#b48441",o.fill()})}function nt(o,s){const e=new ct;e.moveTo(-.263,.555),e.bezierCurveTo(-.255,.726,-.134,.8,.006,.8),e.bezierCurveTo(.17,.8,.264,.699,.264,.571),e.bezierCurveTo(.264,.463,.22,.384,.109,.278),e.lineTo(-.061,.123),e.lineTo(.229,.123),e.quadraticCurveTo(.266,.123,.266,.092),e.lineTo(.266,.039),e.quadraticCurveTo(.266,0,.23,0),e.lineTo(-.223,0),e.quadraticCurveTo(-.263,0,-.263,.042),e.lineTo(-.263,.087),e.quadraticCurveTo(-.263,.117,-.231,.149),e.lineTo(.013,.387),e.bezierCurveTo(.093,.469,.117,.509,.117,.566),e.bezierCurveTo(.117,.637,.076,.674,.005,.674),e.bezierCurveTo(-.059,.674,-.113,.639,-.119,.545),e.quadraticCurveTo(-.125,.506,-.158,.506),e.lineTo(-.221,.506),e.quadraticCurveTo(-.263,.506,-.263,.555),e.closePath();const t=o?.104:.135;return new lt(e,{curveSegments:s?6:10,depth:t,bevelSegments:s?2:4,bevelThickness:o?.024:.022,bevelSize:o?.031:.008}).translate(0,0,-t/2)}function ro(o,s){const e=new ut,t=K(28081),n=(f,h=.48,m=.035,b={})=>ht(new Xe({color:f,roughness:h,metalness:m,...b}),"cake",o),i=n(16767639,.21,.8),a=n(16777215,.23,.36),c=n(16449535,.56,.01),l=n(15004927,.25,.74),p=n(16777215,.142,.66),u=n(13233663,.29,.45,{emissive:2377080,emissiveIntensity:.21}),d=n(15332863,.22,.23),v=(f,h,m,b)=>{const L=ee(e,new Ge(f,h,7,128),b,A(0,m,0));L.rotation.x=Math.PI*.5};ee(e,ve([[0,0],[1.44,0],[1.47,.021],[1.47,.06],[1.89,.093],[1.95,.121],[1.964,.154],[1.949,.18],[1.914,.188],[1.795,.157],[1.73,.156],[0,.167]],128),d),v(1.96,.016,.155,i),v(1.9,.008,.185,l),v(1.766,.012,.158,i);const T=[],R=[],z=[],x=[],g=[],k=[607618,1796030,10408703,16187391,13889023,16373140],w=(f,h,m,b)=>{const L=h+m,B=ve([[f-.12,0],[f-.045,0],[f,.036],[f,m*.27],[f,m*.6],[f,m-.1],[f-.022,m-.02],[f-.064,m],[0,m]],128),O=B.attributes.uv;for(let r=0;r<O.count;r++)O.setY(r,B.attributes.position.getY(r)/m);ee(e,B,n(16777215,.66,0,{map:ao(b)}),A(0,h,0)),ee(e,no(f,b?16:22),c,A(0,L,0)),v(f+.018,.046,h+.045,c),v(f+.018,.011,h+.158,i);for(let r=0,y=b?52:72;r<y;r++){const M=r*E/y;T.push({pos:X(M,f+.03,h+.015),size:A(.083,.082,.086),rot:new se(0,M,-.7,"YXZ")})}const U=b?8:11;for(let r=0;r<U;r++){const y=(r+.5)/U*E;for(let M=0;M<17;M++){const V=L-.285-.205*Math.sin(M*Math.PI/17);R.push({pos:X(y+E*M/17/U,f+.024,V),size:M===0?.051:.022})}}const S=b?10:14;for(let r=0;r<S;r++){const y=E*r/S;if(!b&&(r<=1||r>=S-1))continue;const M=X(y,f+.05,h+m*.433),V=new se(-.02,y,t()*.48-.24,"YXZ");r%2?g.push({pos:M,rot:V,size:.099,color:16770740}):x.push({pos:M,rot:V,size:b?.218:.239})}for(let r=0;r<(b?64:110);r++){const y=t()*E,M=h+.2+t()*(m-.56);!b&&Math.cos(y)>.9||R.push({pos:X(y,f+.005,M),size:.01+.025*t()})}const q=b?16:32;for(let r=0;r<q;r++){const y=E*r/q,M=b?.154:.107;if(T.push({pos:X(y,f-.106,L+.022),size:A(M,M*(.83+t()*.21),M),rot:new se(0,y,-.13,"YXZ")}),R.push({pos:X(y+Math.PI/q,f-.037,L+.085),size:b?.042:.033}),!b&&r%2===0){const V=X(y,1.33,L+.119);z.push({pos:V,size:.073+t()*.057,color:k[r/2%6]})}}};w(1.605,.165,1.27,!1),w(1.094,1.467,1.232,!0);for(const[f,h,m,b,L]of[[-1.26,.966,2.94,.218,1],[1.05,.936,2.93,.19,0],[1.63,.89,2.85,.126,2],[.57,.861,2.868,.146,4],[-.71,.904,2.883,.149,5],[.18,.835,2.807,.091,1],[-.26,.961,2.84,.079,2],[2.6,.783,2.95,.196,1],[-2.65,.902,2.9,.174,4],[-.93,1.47,1.635,.186,1],[1.04,1.442,1.596,.133,0],[.79,1.47,1.57,.094,5],[-1.08,1.65,.34,.175,1],[-.9,1.68,.271,.098,5],[.94,1.651,.312,.143,0],[1.061,1.695,.251,.089,4],[-1.23,1.699,.265,.107,2]])z.push({pos:X(f,h,m),size:b,color:k[L]});for(const f of[-1,1])x.push({pos:A(f*.957,3.08,.14),rot:new se(-.25,.32*f,.23*f),size:f<0?.28:.237}),g.push({pos:A(.55*f,3.05,.62),rot:new se(-.13,.27*f,.26*f),size:.136,color:16777215});Y(e,so(),c,T),Y(e,new be(1,s?7:10,s?5:7),a,R),Y(e,new be(1,24,16),p,z).userData.pick="decoration",Y(e,gt(),u,x).userData.pick="flake",Y(e,mt(),n(16777215,.206,.72,{vertexColors:!0,side:_e}),g).userData.pick="decoration",ee(e,new be(1,64,24),d,A(0,.763,1.608)).scale.set(.646,.341,.097);for(const[f,h,m,b]of[[.628,.015,1.65,i],[.584,.007,1.668,i]]){const L=ee(e,new Ge(f,h,7,80),b,A(0,.763,m));L.scale.y=.515}ee(e,new Gt(1,80),n(16777215,.48,.02,{map:io()}),A(0,.763,1.711)).scale.set(.58,.298,1);const F=n(16776439,.26,.22,{emissive:14544639,emissiveIntensity:.12}),C=n(16764286,.215,.63),_=ze.map(({x:f,y:h,z:m})=>({pos:A(f,h-.94,m),size:1}));Y(e,nt(!0,s),C,_).userData.pick="candle",Y(e,nt(!1,s),F,_).userData.pick="candle";const j=ve([[.072,-.41],[.072,-.359],[.055,-.344],[.034,-.337],[.03,-.104],[.052,-.085],[.055,-.064],[.089,-.051],[.089,-.018]],20);return Y(e,j,i,_),Y(e,new Ie(.009,.013,.091,8),n(3680042),ze.map(({x:f,y:h,z:m},b)=>({pos:A(f,h-.086,m),rot:new se(0,0,b?.121:-.108),size:1}))),e}function co(){const o=K(1325),s=new Uint8Array(256*256);for(let t=0;t<s.length;t++)s[t]=o()*255;const e=new We(s,256,256,Bt);return e.wrapS=e.wrapT=Ot,e.magFilter=Yt,e.minFilter=Ht,e.generateMipmaps=!0,e.needsUpdate=!0,e}function lo(o,s){const e=co(),t={value:new de},n={value:new de},i={value:new de},a=new ke({uniforms:{...o,screen:t,floorPos:n,rear:i,far:{value:s},noiseMap:{value:e}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 tex;
      void main(){tex=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`
      varying vec2 tex;
      uniform sampler2D noiseMap, far;
      uniform vec4 screen, floorPos, rear;
      uniform float uTime, uSpeed, uFlash;
      float noise(vec2 p){return texture2D(noiseMap,p*(1./256.)).r;}
      float fbm(vec2 p){return noise(p)*.55+noise(2.19*p+4.35)*.29+noise(p*5.98)*.16;}
      float sq(vec2 d){return dot(d,d);}
      void main(){
        vec2 uv=vec2(tex.x,1.-tex.y);
        vec2 v=vec2(screen.x,1.);
        vec2 p=(uv-.5)*v;
        float fade=smoothstep(0.,3.82,uTime);
        float mist=fbm(p*vec2(3.,6.)+vec2(uSpeed*.041,9.7));
        float clouds=fbm(p*vec2(5.,8.)+mist*1.76+3.9);
        vec2 subject=(uv-vec2(screen.y,.53))*v;
        vec2 field=(uv-vec2(screen.y,screen.z))*v;
        float haze=exp(-sq(subject*vec2(1.73,1.18))*2.05);
        vec3 c=vec3(.004,.014,.043);
        c+=vec3(.025,.085,.162)*exp(-sq(p)*1.18)*(.4+clouds);
        c+=vec3(.028,.128,.235)*haze*(.28+1.25*clouds*mist);
        c+=vec3(.046,.21,.39)*exp(-sq(field)*11.)*screen.w*(.4+.84*mist);
        c+=vec3(.19,.362,.52)*exp(-sq(field)*18.)*uFlash;
        c*=.73+.27*fade;
        if(rear.w>0.){
          vec2 q=(uv-rear.xy)*v/rear.z;
          c+=vec3(.054,.173,.32)*exp(-sq(q)*5.)*rear.w;
          vec2 coord=vec2(q.x,-q.y)*.85+.5;
          if(max(abs(coord.x-.5),abs(coord.y-.5))<.5){
            vec4 blur=vec4(0.);
            for(int i=0;i<16;i++){
              float a=float(i)*2.39996;
              vec2 delta=vec2(cos(a),sin(a))*sqrt(float(i))*.0025;
              blur+=texture2D(far,coord+delta);
            }
            blur/=16.;
            c=c*(1.-blur.w*rear.w*.86)+rear.w*pow(blur.rgb,vec3(.63))*.72;
          }
        }
        if(floorPos.w>0.){
          vec2 g=(uv-floorPos.xy)*v/max(.1,floorPos.z);
          float horizon=g.y+.079+.023*(mist-.5);
          if(horizon>-.1){
            vec2 uvIce=g*vec2(9.,64.);
            float snow=fbm(uvIce);
            float ripple=fbm(uvIce*.3);
            float n=noise(vec2(g.x*463.,g.y*139.));
            float strength=exp(-sq(g*vec2(.75,2.4))*2.6);
            vec3 ice=vec3(.008,.031,.078)+vec3(.19,.39,.565)*(.38+.76*ripple+.13*n)*strength*(.56+.76*snow);
            ice+=vec3(.20,.29,.36)*exp(-sq(g*vec2(1.71,8.)))*(.38+ripple);
            float shade=exp(-pow(length(g*vec2(2.11,13.8)),3.));
            ice*=1.-.77*shade;
            ice+=vec3(.48,.66,.8)*pow(n,39.)*strength;
            c=mix(c,ice,smoothstep(-.051,.098,horizon)*floorPos.w);
          }
        }
        c*=1.-.46*smoothstep(.26,.92,length((uv-.5)*vec2(1.09,1.)));
        float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        gl_FragColor=vec4(c+d*.009,1.);
      }
    `}),c=new he(new Xt(2,2),a);return c.frustumCulled=!1,c.renderOrder=-100,{bg:c,screen:t,floor:n,rear:i,noise:e}}function po(o,s){const e=K(4175),t=s?2200:3800,n=new Float32Array(3*t),i=new Float32Array(4*t);for(let u=0;u<t;u++)n.set([e(),e(),e()],3*u),i.set([e(),e(),e(),e()],4*u);const a=new Te;a.setAttribute("position",new Se(n,3)),a.setAttribute("spec",new Se(i,4));const c={value:new de},l=new ke({uniforms:{...o,gaze:c},transparent:!0,depthTest:!0,depthWrite:!1,blending:ft,vertexShader:`
      uniform vec4 gaze;
      attribute vec4 spec;
      uniform float uSpeed,uTime;
      varying vec4 tint;
      varying vec2 shape;
      void main(){
        float z=position.z;
        float slow=spec.w<.23? .09:1.;
        float travel=uSpeed*(.071+spec.y*.09)*slow;
        float drift=sin(uSpeed*.39+spec.x*63.)*.068+.016*sin(uSpeed*1.54+spec.w*125.);
        float x=fract(position.x+.09*gaze.y+(drift+travel*.12+gaze.z)*(.036+z*z)/gaze.x);
        float y=fract(position.y+travel*(.046+z*z)+sin(uSpeed*.47+spec.w*7.)*.013+gaze.w*z);
        vec2 screen=vec2(x,y)*2.26-1.13;
        float depth=1.8+17.*pow(1.-z,1.1);
        vec4 projected=projectionMatrix*vec4(0.,0.,-depth,1.);
        gl_Position=vec4(screen.x,-screen.y,projected.z/projected.w,1.);
        float bokeh=smoothstep(.9,1.,z)*spec.x;
        if(spec.w<.021)bokeh=.35+spec.x*.64;
        float shine=pow(.5+.5*sin(3.6*uSpeed+spec.y*422.),5.);
        float size=(.64+spec.y*2.39)*(.42+z*.89)+bokeh*(15.+spec.z*27.);
        if(spec.w<.065&&spec.w>.025)size+=shine*12.;
        gl_PointSize=max(1.,size*gazeScale);
        shape=vec2(bokeh,spec.w>.025&&spec.w<.065?shine:0.);
        vec3 c=mix(vec3(.37,.69,1.),vec3(.96,1.,1.),spec.x);
        if(spec.x<.052)c=vec3(1.,.75,.46);
        float a=(.14+spec.z*.53)*(.36+.48*z+shine*.48);
        if(bokeh>.03)a=(.037+.22*pow(1.-bokeh,3.))*(.83+.33*shine);
        tint=vec4(c,a*(.81+.19*smoothstep(.02,1.74,uTime)));
      }
    `.replace("uniform vec4 gaze;","uniform vec4 gaze;uniform float gazeScale;"),fragmentShader:`
      varying vec4 tint;
      varying vec2 shape;
      void main(){
        vec2 p=abs(gl_PointCoord-.5)*2.;
        float r=length(p);
        if(r>1.)discard;
        float edge=mix(exp(-r*r*3.95),1.-smoothstep(.47,1.,r),shape.x);
        if(shape.y>.13)edge=exp(-r*r*46.)+exp(-min(p.x,p.y)*21.)*pow(1.-r,2.)*shape.y;
        gl_FragColor=vec4(tint.rgb,edge*tint.a);
      }`});l.uniforms.gazeScale={value:1};const p=new Be(a,l);return p.frustumCulled=!1,p.renderOrder=13,{flakes:p,update(u,d,v,T,R,z){c.value.set(u,v,T,R),l.uniforms.gazeScale.value=Math.min(2.45,d/608),a.setDrawRange(0,Math.min(t,Math.round(t*z*Math.min(1,u*.61+.19))))}}}const uo=`
  uniform float uTime, uSpeed, uRatio, uFlash, uRear, uRise;
  varying vec4 vColor;
  varying vec2 vShape;
  void point(vec3 p, float diameter, vec3 color, float alpha, float shine, float halo) {
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float s=diameter*uRatio/max(.1,-mv.z);
    gl_PointSize=max(1.,s);
    vColor=vec4(color,alpha*min(1.,s));
    vShape=vec2(shine,halo);
  }
`,Ae=`
  varying vec4 vColor;
  varying vec2 vShape;
  void main(){
    vec2 d=abs(gl_PointCoord-.5)*2.;
    float r=length(d);
    if(r>1.)discard;
    float core=exp(-r*r*34.)+vShape.y*(exp(-r*4.0)-.0183);
    float spikes=pow(max(0.,1.-r),2.8)*exp(-min(d.x,d.y)*53.);
    gl_FragColor=vec4(vColor.rgb,vColor.a*(core+vShape.x*spikes));
  }
`,le=(o,s,e,t=Ae,n={})=>{const i=new Te;for(const[l,[p,u]]of Object.entries(s))i.setAttribute(l,new Ee(p,u));const a=new ke({vertexShader:uo+e,fragmentShader:t,uniforms:{...o,...n},depthWrite:!1,transparent:!0,blending:ft}),c=new Be(i,a);return c.frustumCulled=!1,c.renderOrder=5,c},yt=`
  vec3 spin(vec3 p,float a) {
    float s=sin(a),c=cos(a);
    return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);
  }
`;function fo(o,s){const e=[],t=[];for(const{p:n,size:i,warm:a,seed:c}of s)for(let l=0;l<2;l++)e.push(...n.toArray()),t.push(i,+a,c,l);return le(o,{position:[e,3],spec:[t,4]},`
    uniform float uWave;
    attribute vec4 spec;
    void main(){
      float a = uRear>.5 ? 1. : smoothstep(.0,.75,uRise-position.y)*(1.-smoothstep(17.38,17.82,uTime-(6.1-position.y)*.421));
      float ripple=0.;
      if(uRear<.5){
        float dawn=(uTime-10.49)*4.55+position.y-5.82;
        a*=.42+.58*smoothstep(-.04,.58,dawn);
        ripple=.48*(1.-smoothstep(0.,1.05,abs(dawn)));
        if(uWave>=0. && uWave<2.05){
          float phase=atan(position.x,position.z)-uWave*5.7+position.y*1.3;
          ripple+=pow(.5+.5*cos(phase),6.)*smoothstep(.0,.11,uWave)*(1.-smoothstep(1.42,2.05,uWave));
        }
      }
      float blink = pow(.5+.5*sin(spec.z*50.+uSpeed*(2.+spec.z*3.)),4.);
      float sz=spec.x*(.9+blink*.55+.66*ripple);
      vec3 color=mix(vec3(.52,.81,1.),vec3(1.,.738,.382),spec.y);
      color=mix(color,vec3(.61,.884,1.),ripple);
      a*=1.+ripple*1.02;
      if(spec.w<.5)point(position,.109*sz,mix(color,vec3(1.),.29),a*(.85+blink),1.4,1.);
      else point(position,(.41+blink*.36)*sz,color,a*(.113+.099*blink),blink*1.26,1.34);
    }`)}function st(o,s,e){o.updateMatrixWorld(!0);const t=[];let n=0;o.traverse(u=>{if(!(u instanceof he))return;const d=u.geometry,v=d.getAttribute("tint")?8:u instanceof me?1.24:d.type==="LatheGeometry"?1:.22;n+=v,t.push({mesh:u,end:n})});const i=new Float32Array(s*3),a=A(),c=A(),l=A(),p=new pt;for(let u=0;u<s;u++){const d=e()*n,v=t.find(w=>w.end>=d).mesh,T=v.geometry,R=T.attributes.position,z=T.index,x=Math.floor(e()*(z?.count??R.count)/3)*3;a.fromBufferAttribute(R,z?z.getX(x):x),c.fromBufferAttribute(R,z?z.getX(x+1):x+1),l.fromBufferAttribute(R,z?z.getX(x+2):x+2);const g=Math.sqrt(e()),k=e();a.multiplyScalar(1-g).addScaledVector(c,g*(1-k)).addScaledVector(l,g*k),v instanceof me&&(v.getMatrixAt(Math.floor(e()*v.count),p),a.applyMatrix4(p)),a.applyMatrix4(v.matrixWorld).toArray(i,u*3)}return i}function vo(o,s,e,t){const n=t?23500:43e3,i=K(2007),a={value:new fe},c=new Float32Array(n*4);for(let p=0;p<c.length;p++)c[p]=i();const l=le(o,{position:[st(s,n,i),3],target:[st(e,n,i),3],rnd:[c,4]},yt+`
    attribute vec3 target;
    attribute vec4 rnd;
    uniform vec2 angles;
    float wave(vec3 p){return p.y+.12*sin(p.x*4.7+p.z*3.)+.06*sin(p.z*9.+p.y*12.);}
    // Curl của thế vectơ gồm ba sóng xiên. Đạo hàm giải tích nên chỉ
    // cần một lần tính cos cho mỗi lớp nhiễu, không cần tra texture.
    vec3 curl(vec3 p){
      vec3 k0=vec3(.76,1.83,-.52);
      vec3 k1=vec3(-1.41,.65,1.15);
      vec3 k2=vec3(.91,-1.38,.57);
      vec3 v=cos(vec3(dot(p,k0),dot(p,k1),dot(p,k2)));
      return vec3(k2.y*v.z-k1.z*v.y, k0.z*v.x-k2.x*v.z, k1.x*v.y-k0.y*v.x);
    }
    void main(){
      vec3 start=spin(position,angles.x);
      vec3 end=spin(target,angles.y);
      float lift=17.62+(6.1-wave(start))*.421+(rnd.z-.5)*.33;
      float land=21.59+wave(end)*.524+(rnd.y-.5)*.45;
      float launch=smoothstep(lift,min(lift+1.91,20.913),uTime);
      float gather=smoothstep(max(20.845,land-1.79),land,uTime);
      float free=launch*(1.-gather);
      float progress=clamp((uTime-lift)/(land-lift),0.,1.);
      float turn=progress*progress*(3.-2.*progress);
      float arm=floor(3.*rnd.y)*2.094395;
      float r=.056+pow(rnd.x,1.21)*3.36;
      float a=arm+(uTime-20.78)*1.69-r*1.84+rnd.z*.61+sin(rnd.w*65.)*.16;
      vec3 disk=vec3(sin(a)*r,2.54+r*.405*sin(a-.62)+(.5-rnd.w)*(.35+.181*r)+.115*sin(r*4.2),cos(a)*r);
      vec3 at=mix(mix(start,disk,launch),end,gather);
      float flow=sin(turn*3.14159);
      at.y+=flow*(1.-turn)*1.42*(1.-free);
      vec3 q=at*1.24+vec3(.43,-.71,.31)*(uTime-20.7);
      at+=flow*(curl(q)+.32*curl(q*2.22+vec3(.64,.1,-.47)*uTime))*.079;
      at.xz+=free*vec2(sin(uTime+rnd.y*65.),cos(rnd.y*112.+uTime))*.066;
      float fade=smoothstep(lift-.31,lift+.08,uTime)*(1.-smoothstep(land+.05,land+.54,uTime));
      float flash=pow(.5+.5*sin(uSpeed*4.94+rnd.y*242.),9.);
      float dia=(.012+rnd.w*rnd.w*.057)*(1.+flash*.81);
      vec3 c=mix(vec3(.18,.53,1.),vec3(.9,.986,1.),rnd.z);
      if(rnd.y>.958)c=vec3(1.,.79,.52);
      point(at,dia,c,fade*(.32+.59*rnd.z+flash*.8),flash*1.38,.38);
    }`,Ae,{angles:a});return{points:l,update(p,u,d,v){l.visible=p>17&&p<24.6,a.value.set(u,d),l.geometry.setDrawRange(0,Math.floor(n*Math.max(.62,v)))}}}function wt(o,s){if(o<3){const t=Me(.32,3,o),n=P(.32,3,o),i=ge(.11)+.38,a=Math.min(1,s*1.49),c=P(.28,1.04,o),l=.96+.01*Math.max(5.86,5.54/s,s>=1.13?0:7.75);return A(c*(-1.58*a*Math.cos(t*E)+.43*a*Math.sin(t*E)-(-Math.sin(-1.11)*i-1.58*a)*n),l*(1-c)+c*(.11+1.62*(1-n)+.58*Math.sin(t*E*1.12)*(1-n)),c*(1.4*(1-n)+Math.cos(-1.11)*i*n+.69*Math.sin(t*E)))}if(o<16){const t=Me(3,10.48,o),n=-1.11+t*E*3.68,i=(ge(.11+t*5.71)+.38)*(1-P(.89,1,t));return X(n,i,.11+t*5.71)}const e=Me(23.88,30.88,o);return X(-2.62+e*E*2.06,2.207-.48*e,.286+e*2.78+.31*Math.sin(e*E*2.4))}function ho(o,s){const e=s?2600:5200,t=K(2586),n=160,i=[],a=[];for(let d=0;d<e;d++){const v=t()**2,T=t()*E;i.push(t()**1.35,t(),t(),t()),a.push(Math.cos(T)*v,Math.sin(T)*v,(t()-.5)*v)}const c=new Float32Array(n*4),l=new We(c,n,1,rt,Ut);l.needsUpdate=!0;const p={value:0},u=le(o,{position:[a,3],rnd:[i,4]},`
    attribute vec4 rnd;
    uniform sampler2D path;
    uniform float power;
    void main(){
      float i=rnd.x*159.;
      float v=(floor(i)+.5)/160.;
      vec4 head=mix(texture2D(path,vec2(v,.5)),texture2D(path,vec2(v+.00625,.5)),fract(i));
      vec3 puff=spin(position,2.52*rnd.x+uSpeed*.61)*(.039+.48*rnd.x);
      vec3 pos=head.xyz+puff;
      float flare=pow(max(0.,sin(rnd.z*55.+uSpeed*7.3)),8.);
      float alpha=(1.-rnd.x)*head.w*power*(.34+.63*rnd.w);
      vec3 c=mix(vec3(.22,.61,1.),vec3(.91,1.,1.),rnd.z);
      if(rnd.w>.966)c=vec3(1.,.76,.43);
      point(pos,(.019+.065*rnd.y*rnd.y)*(1.+flare*1.45),c,alpha,flare*1.78,.51);
    }`.replace("attribute vec4 rnd;",yt+"attribute vec4 rnd;"),Ae,{path:{value:l},power:p});return{pts:u,path:l,update(d,v){if(p.value=ie(.25,.64,10.54,11.73,d)+ie(23.88,24.88,30,31.2,d)*.74,u.visible=p.value>0,!u.visible)return;const T=d<16;for(let R=0;R<n;R++){const z=d-R/(n-1)*(T?1.49:1.88);wt(z,v).toArray(c,R*4),c[R*4+3]=T?ie(.27,.52,10.48,10.56,z):P(23.94,24.24,z)}l.needsUpdate=!0}}}function it(o){const s={value:0},e={value:1},t=le(o,{position:[[0,0,0],3]},`
    uniform float scale;
    void main(){point(position,scale,vec3(1.),1.,1.,1.);}`,`
    uniform float intensity;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=length(p);
      if(r>1.)discard;
      vec2 diag=abs(vec2(p.x+p.y,p.x-p.y))*.707;
      vec2 d=abs(p);
      float rays=(exp(-d.x*84.)+exp(-d.y*149.)*1.5+exp(-min(diag.x,diag.y)*118.)*.5)*pow(1.-r,2.);
      vec3 light=mix(vec3(.19,.54,1.),vec3(.95,1.,1.),exp(-r*9.));
      gl_FragColor=vec4(light,intensity*(rays+(exp(-r*5.)-.00674)*.81+exp(-r*r*423.)));
    }`,{intensity:s,scale:e});return t.renderOrder=9,{pts:t,place(n,i,a){t.position.copy(n),s.value=i,e.value=a,t.visible=i>.001}}}function mo(o){const s=K(28),e=[],t=[];for(let a=0;a<1750;a++){const c=X(s()*E,s(),s()-.5).normalize().multiplyScalar(.28+s()*3.18);e.push(...c.toArray()),t.push(s(),s())}const n={value:0},i=le(o,{position:[e,3],rnd:[t,2]},`
    uniform float event;
    attribute vec2 rnd;
    void main(){
      float p=clamp(event*.55,0.,1.);
      vec3 at=vec3(0.,5.82,0.)+position*(1.-pow(1.-p,3.));
      at.y-=2.6*p*p;
      point(at,.028+rnd.x*.118,vec3(.64,.86,1.),(1.-p)*(1.-p)*(.42+rnd.y),1.,.43);
    }`,Ae,{event:n});return i.position.y=Ve-5.82,{pts:i,update(a){i.visible=a>=0&&a<1.82,n.value=a}}}function go(o,s){const e=s?390:690,t=K(5659),n=[],i=[];for(let c=0;c<e;c++)n.push(t()*E,t(),t()),i.push(t(),t(),t());const a=le(o,{position:[n,3],spec:[i,3]},`
    uniform float uGuide;
    attribute vec3 spec;
    void main(){
      float cake=smoothstep(19.,23.,uTime);
      float h=fract(position.y+uSpeed*(.009+.016*spec.x));
      float y=h*mix(6.43,4.12,cake);
      float r=mix(2.17-1.85*h,2.02-.82*h,cake)+position.z*.956;
      float a=position.x+uSpeed*(.086+spec.x*.061);
      float flick=pow(.5+.5*cos(spec.z*85.+uSpeed*(2.24+spec.y*1.67)),18.);
      float energy=mix(smoothstep(.12,.63,uRise-y)*(1.-smoothstep(17.81,19.9,uTime)),smoothstep(21.91,24.7,uTime),cake);
      vec3 at=vec3(sin(a)*r,y+.114*sin(uSpeed*.76+a*4.),cos(a)*r);
      float shine=.36+pow(spec.x,4.)*1.12;
      float fade=smoothstep(.0,.061,h)*(1.-smoothstep(.83,1.,h));
      vec3 color=spec.z<.17 ? vec3(1.,.76,.42):vec3(.52,.802,1.);
      if(uGuide>.0 && spec.z>.91){
        float u=fract(position.y+uSpeed*(.22+.134*spec.x));
        float spin=position.x+u*(3.2+spec.y*2.8);
        float radius=(1.-u)*(.83+position.z);
        vec3 route=vec3(sin(spin)*radius,5.82-(1.-u)*(1.4+2.3*spec.y),cos(spin)*radius);
        at=mix(at,route,uGuide);
        fade=mix(fade,smoothstep(.04,.21,u)*(1.-smoothstep(.9,1.,u)),uGuide);
        shine+=uGuide*.44;
        flick+=uGuide*.52;
      }
      point(at,(.044+.047*flick)*shine,color,fade*energy*(.146+.72*flick),1.65*flick,.86);
    }`);return a.renderOrder=7,a}function xo(o){const s=[],e=[];ze.forEach(({x:a,y:c,z:l,at:p},u)=>{s.push(a,c,l),e.push(p,u)});const t={value:new fe(1,1)},n={value:new fe},i=le(o,{position:[s,3],extra:[e,2]},`
    attribute vec2 extra;
    uniform vec2 heat, wind;
    varying vec3 flick;
    void main(){
      float t=uSpeed+extra.y*4.51;
      float gust=mix(wind.x,wind.y,extra.y);
      float level=mix(heat.x,heat.y,extra.y);
      flick=vec3(.018*sin(t*6.72)+.007*sin(t*15.),1.+.09*sin(t*9.8)+.038*cos(t*15.),gust);
      float a=level*smoothstep(extra.x,extra.x+.216,uTime);
      point(position,1.24,vec3(1.),a,0.,0.);
    }`,`
    varying vec3 flick;
    varying vec4 vColor;
    void main(){
      if(vColor.a<.001)discard;
      // Co về đúng đầu bấc. Đáy lửa cố định khi đầu lửa bị gió đẩy.
      vec2 d=(gl_PointCoord-.5)*vec2(1.24,-1.24);
      d.y+=.067;
      d/=sqrt(vColor.a);
      float r=length(d-vec2(flick.z*.056,.085));
      d.y/=flick.y*(1.-abs(flick.z)*.37);
      float h=clamp(d.y/.248,0.,1.);
      d.x-=(flick.x+.171*flick.z)*h*(.4+.6*h);
      float flame=length(vec2(d.x*(1.+h*h*3.4)*17.,(d.y-.124)*8.1));
      float fire=1.-smoothstep(.83,1.07,flame);
      vec3 c=vec3(1.,.47,.076)*(exp(-r*9.)*.84+.29*exp(-r*5.))*(1.-smoothstep(.28,.535,r))*flick.y;
      c+=mix(vec3(1.,.46,.02),vec3(1.,1.,.83),1.-smoothstep(.51,1.,flame))*fire;
      gl_FragColor=vec4(c,vColor.a);
    }`,{heat:t,wind:n});return i.renderOrder=8,{pts:i,update(a,c){t.value.set(a[0],a[1]),n.value.set(c[0],c[1]),i.visible=a[0]>0||a[1]>0}}}function zo(o,s){const e=o.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!e)return null;const t=new Ft({canvas:o,context:e,antialias:!0,alpha:!1});t.setClearColor(0,0);const n=$t(),i=new et,a=new et,c=new tt(32,1,.1,72),l=Jt(),p=oo(l,s),u=ro(l,s),d=eo(p.root,u,p.lamps,c,l),v=vo(l,p.root,u,s),T=fo(l,p.lamps),R=xo(l),z=ho(l,s),x=it(l),g=it(l),k=mo(l),w=new Nt(s?256:448,s?256:448),D=new tt(32,1,.1,40);D.position.set(0,3.02,12.5);const I=lo(l,w.texture),F=po(l,s),C=new ot(16774371,1.72);C.position.set(-6,5,3.4);const _=new ot(9554175,1.66);_.position.set(3.5,4,-3);const j=new at(16756559,0,3.1,1.65),f=new at(10283775,0,2.36,1.56);for(const S of[i,a])S.environment=n,S.environmentIntensity=S===i?.49:.64,S.add(S===i?C:C.clone(),_.clone(),new Zt(14281983,5531544,.31));s||(t.shadowMap.enabled=!0,t.shadowMap.type=Kt,C.castShadow=!0,C.shadow.mapSize.set(1024,1024),Object.assign(C.shadow.camera,{left:-2.6,right:2.6,top:4.3,bottom:-1.891,near:.15,far:14}),C.shadow.camera.updateProjectionMatrix(),C.shadow.bias=-37e-5,C.shadow.normalBias=.007,u.traverse(S=>{S instanceof he&&(S.receiveShadow=!0,S.castShadow=!0)})),i.add(p.root,u,I.bg,F.flakes,go(l,s),z.pts,g.pts,x.pts,k.pts,v.points,j,f),p.root.add(T),u.add(R.pts);const h=2*Math.tan(c.fov*Math.PI/360),m=new fe;let b=-10,L=0,B=0;const O=(S,q,r)=>(S.project(c),{x:(S.x+1)*q/2,y:(1-S.y)*r/2});function U(S,q,r,y,M,V){const G=jt(S,q,r,M.portrait),{a:W,treeSize:re,treeBottom:te,cakeSize:N,cakeBase:Q,cakeX:Z,end:oe}=G,J=M.mouse.x,$=M.mouse.y,ce=Math.min(r>=17.33?r-17.33:r>=10.48?r-10.48:99,y-M.starAt),pe=M.phase==="TREE_INTERACTIVE"?P(5,6,M.age):0;l.uWave.value=y-M.waveAt,l.uGuide.value=pe;const xe=ce<0?0:Math.exp(-ce*2.72)*P(-.03,.047,ce),Ce=Me(3,10.48,r),Mt=P(2.46,3.6,r);l.uFlash.value=xe,l.uTime.value=r,l.uSpeed.value=y,l.uRise.value=H(-1.58,.54,Mt)+Ce*5.77+P(10.17,10.66,r)*1.37,l.uHead.value.copy(wt(r,W)),r>11.6&&r<23.6&&l.uHead.value.set(0,12,0);const bt=1-P(.1,3.45,r),ye=P(8.93,13.09,r),ae=P(17.66,24.96,r),Oe=Math.max(4.74-.91*Ce+1.12*bt,(5.54-3.14*Ce)/W,G.wide?0:Math.max(7.75,4.76/W)),zt=H(.96,G.wide?5.04:Oe*.325,P(3.21,10.34,r)),St=6.32/re,Tt=4.46/N,Re=H(H(Oe,St,ye),Tt,ae)+ie(17.3,19.88,20.3,23.9,r)*Math.max(.33,2.2/W),ue=-.22+.41*P(0,8.64,r)-.18*P(9,16.9,r)+.48*P(17,23.45,r)-.58*P(23.62,31.4,r)+.044*Math.sin(y*.24)+J*.036,Fe=H(.068+.042*Math.sin(r*.73),.058,ye)+.22*P(17.8,21.36,r)-.095*P(22.35,28.28,r)+.039*P(28.9,33,r)+$*.013,Pe=H(H(zt,3.11,ye),1.926,ae),je=Re/h/M.zoom*(1+.006*Math.cos(.61*y)),kt=H(0,Z-.5,ae)+J*.0055,Ye=H(H(.51,te-re*.503,ye),Q-N*.518,ae)+$*.0055+(1-ae)*Math.max(0,M.zoom-1)*.37;c.position.set(Math.sin(ue)*Math.cos(Fe)*je,Pe+Math.sin(Fe)*je,Math.cos(ue)*Math.cos(Fe)*je),c.lookAt(0,Pe,0),c.aspect=W,c.updateProjectionMatrix(),c.projectionMatrix.elements[8]=-kt*2,c.projectionMatrix.elements[9]=Ye*2-1,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),c.updateMatrixWorld(),t.getDrawingBufferSize(m),l.uRatio.value=m.y/h;const At=r<20.95?-.28+.043*r:0,Ct=ue+.36*(1-P(21.75,27.5,r))-.124*P(26.15,31.5,r)+.101*P(31.6,38.38,r)+.103*Math.sin(y*.338-.54);p.root.rotation.y=At+(r<21?M.turn:0),p.star.rotation.y=ue-p.root.rotation.y+.14*Math.sin(y*.68),p.crystal.emissiveIntensity=.39+.156*Math.sin(y*2.69)+xe*3.8+pe*(1.2+1.1*Math.sin(y*3.9)),u.rotation.y=Ct+(r>21?M.turn:0),u.visible=r>21.36,C.shadow.intensity=.51*P(22.16,23.79,r),p.root.visible=r>=2.8&&r<20.89;const He=ie(.25,.81,10.48,10.81,r)+.71*ie(23.91,24.77,30,30.88,r);f.position.copy(l.uHead.value),f.intensity=He*2.06;const[Ue,Ne]=M.levels;j.position.set((Ne-Ue)*.34+.04*Math.sin(y*2.8),3.74,.22),j.position.applyAxisAngle(A(0,1,0),u.rotation.y),j.intensity=(Ue*P(23.93,24.15,r)+Ne*P(24.38,24.6,r))*(.86+.073*Math.sin(11.5*y)+.045*Math.sin(17.22*y)),R.update(M.levels,M.bend),d.update(M);const Ze=A(0,Ve,.213).applyAxisAngle(A(0,1,0),ue),Ke=ie(10.1,10.54,17.38,18.02,r);x.place(Ze,Ke*(.47+.196*Math.cos(y*3.15)+xe*1.85+pe*(.54+.42*Math.sin(y*3.9))),1.36+xe*3.22+pe*.73),g.place(l.uHead.value,He*1.61,.99+.074*Math.sin(12.18*y)),k.update(r<21?ce:-1),z.update(r,W),v.update(r,p.root.rotation.y,u.rotation.y,V),M.star=Ke>.1?O(Ze,S,q):void 0,M.candles=r>23.1?ze.filter(ne=>r>ne.at).map(ne=>O(A(ne.x,ne.y,ne.z).applyAxisAngle(A(0,1,0),u.rotation.y),S,q)):[];const Je=P(36.04,39.55,r);if(Je>0){(y-b>.26||y<b)&&(a.add(p.root),p.root.visible=!0,p.root.rotation.y=.22+.12*Math.sin(y*.19),p.star.rotation.y=-p.root.rotation.y,t.setRenderTarget(w),l.uRear.value=1,l.uRatio.value=w.height/h,t.render(a,D),t.setRenderTarget(null),l.uRear.value=0,l.uRatio.value=m.y/h,p.root.visible=!1,b=y);const ne=G.treeX+J*.009;I.rear.value.set(ne,G.lastTreeBase-G.lastTree*.5,G.lastTree,Je),M.star={x:ne*S,y:(G.lastTreeBase-G.lastTree*.962)*q}}else p.root.parent!==i&&i.add(p.root),I.rear.value.w=0;const Qe=O(A(0,0,0),S,q),Rt=ie(2.4,4.61,17.93,20.54,r)+P(20.54,22.91,r),$e=H(6.27/Re,4.41/Re,ae);I.floor.value.set(Qe.x/S,Qe.y/q,H($e*.739,$e,ae),Rt),I.screen.value.set(W,Z,H(Ye,.27,1-ae),.29+.26*oe),F.update(W,m.y,ue,J*.014,$*.008+Pe*.013,V),t.render(i,c),L=t.info.render.calls,B=t.info.render.triangles}return{render:U,pick:d.pick,targets:d.targets,async prime(){t.setSize(96,128,!1),await t.compileAsync(i,c);const S=qt();for(const r of[10.59,18.5,25.33,46])U(96,128,r,r,S,1);b=-10;const q=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(e.flush(),q){const r=performance.now();for(;performance.now()-r<4200&&e.clientWaitSync(q,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(y=>setTimeout(y,12));e.deleteSync(q)}},resize(S,q,r){t.setPixelRatio(r),t.setSize(S,q,!1)},stats:()=>({draws:L,triangles:B,width:o.width,height:o.height}),dispose(){const S=new Set;for(const q of[i,a])q.traverse(r=>{(r instanceof he||r instanceof Be)&&(r.geometry.dispose(),r instanceof me&&r.dispose(),S.add(r.material))});S.forEach(q=>{q instanceof Xe&&q.map?.dispose(),q.dispose()}),C.shadow.dispose(),z.path.dispose(),I.noise.dispose(),n.dispose(),w.dispose(),t.dispose()}}}export{zo as makeWorld};
