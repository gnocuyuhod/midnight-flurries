import{W as Yt}from"./three-renderer-BDeOgsBa.js";import{s as $,T as E,c as _e,a as Ve,e as L,S as Se,F as ke,g as Nt,b as ce,d as ze,f as Bt,l as X,h as Ot}from"./index-BT2UIMF9.js";import{c6 as Me,c7 as Oe,i as wt,H as Ht,bt as Ut,an as me,e as Ge,c8 as xe,c9 as Zt,C as We,ca as bt,cb as Mt,al as Ce,cc as Xe,cd as Kt,g as fe,V as ue,ce as Jt,M as zt,cf as Tt,ak as Re,D as Ye,bE as re,cg as Te,ch as Ne,ci as Be,am as Ae,cj as He,ck as Qt,cl as $t,S as eo,av as to,bs as St,cm as Ue,aE as oo,a1 as ao,a3 as so,cn as no,aB as io,co as ut,P as ft,a as dt,cp as vt,cq as ht,cr as ro,bR as co,cs as lo}from"./three-core-2msxDRLT.js";import"./react-CrowJ5J7.js";const C=(o=0,s=0,e=0)=>new Ge(o,s,e),Y=(o,s,e)=>C(Math.sin(o)*s,e,Math.cos(o)*s);function po(){return{uTime:{value:0},uWave:{value:-1},uGuide:{value:0},uTouch:{value:new ue(0,0,0,0)},uHead:{value:C()},uFlash:{value:0},uRise:{value:-1},uRear:{value:0},uRatio:{value:1},uSpeed:{value:0}}}const kt=`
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
`,At=`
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
`,uo=`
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
`;function Ct(o,s,e){return o.customProgramCacheKey=()=>"ice:"+s,o.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vAt;
`+t.vertexShader.replace("#include <project_vertex>",`
      vec4 obj = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        obj = instanceMatrix * obj;
      #endif
      vAt = (modelMatrix*obj).xyz;
      #include <project_vertex>
    `),t.fragmentShader=kt+t.fragmentShader.replace("#include <opaque_fragment>",(s==="tree"?At:uo)+`
#include <opaque_fragment>`)},o}function N(o,s,e,t){const n=new xe(s,e,t.length),i=new Zt;return t.forEach((a,r)=>{i.position.copy(a.pos),typeof a.size=="number"?i.scale.setScalar(a.size):i.scale.copy(a.size),a.rot?i.rotation.copy(a.rot):i.rotation.set(0,0,0),i.updateMatrix(),n.setMatrixAt(r,i.matrix),a.color!==void 0&&n.setColorAt(r,new We(a.color))}),o.add(n),n}function ae(o,s,e,t=C()){const n=new me(s,e);return n.position.copy(t),o.add(n),n}function he(o,s=96){return new Kt(o.map(([e,t])=>new fe(e,t)),s)}function fo(){const e=new Uint16Array(131072),t=$(2512);for(let i=0;i<128;i++)for(let a=0;a<256;a++){const r=a/256,c=i/128,p=Math.pow(c,2.5);let f=.046+p*.65,d=.08+p*.87,h=.135+p*1.26;c<.32&&(f+=.44,d+=.46,h+=.49),c>.48&&c<.65&&t()<.025&&(f+=12,d+=10,h+=6);for(const[R,S,M,w,A,m]of[[.14,.66,.056,.112,4,0],[.36,.53,.011,.21,6,0],[.67,.755,.085,.077,7,1],[.923,.54,.024,.21,4,0],[.56,.62,.009,.17,8,1],[.78,.46,.075,.012,3,0]]){const F=A*_e((1-Math.pow((r-R)/M,6)-Math.pow((c-S)/w,6))*4);f+=F*(m?1:.71),d+=F*.87,h+=F*(m?.69:1)}const k=(i*256+a)*4;e[k]=Me.toHalfFloat(f),e[k+1]=Me.toHalfFloat(d),e[k+2]=Me.toHalfFloat(h),e[k+3]=Me.toHalfFloat(1)}const n=new Oe(e,256,128,wt,Ht);return n.mapping=Ut,n.needsUpdate=!0,n}function Rt(){const o=[],s=[],e=(i,a,r)=>{const c=i*E/10,p=(i%2?.438:1)*a;return C(Math.sin(c)*p,Math.cos(c)*p,r)},t=(i,a,r,c)=>{o.push(...i.toArray(),...a.toArray(),...r.toArray());for(let p=0;p<3;p++)s.push(c,c*.72+.28,c*.45+.55)};for(const i of[1,-1])for(let a=0;a<10;a++){const r=e(a,1,0),c=e(a+1,1,0),p=e(a,.73,i*(a%2?.16:.11)),f=e(a+1,.73,i*(a%2?.11:.16));t(r,p,c,a%2?.49:1),t(c,p,f,a%2?1:.82),t(p,C(0,0,i*.385),f,a%2?.94:.32)}const n=new Ce;return n.setAttribute("position",new Xe(o,3)),n.setAttribute("color",new Xe(s,3)),n.computeVertexNormals(),n}function Ft(){const o=new bt,s=[[0,1],[.052,.952],[.052,.749],[.233,.861],[.26,.795],[.052,.635],[.052,.498],[.28,.643],[.313,.573],[.052,.38],[.052,.24],[.125,.216]];for(let e=0;e<6;e++){const t=e*E/6;for(const[n,i]of[...s,...s.slice(1,-1).reverse().map(([a,r])=>[-a,r])]){const a=n<0?t+E/6:t,r=Math.cos(a)*n+Math.sin(a)*i,c=Math.cos(a)*i-Math.sin(a)*n;!e&&n===0?o.moveTo(r,c):o.lineTo(r,c)}}return o.closePath(),new Mt(o,{depth:.045,bevelSize:.012,bevelThickness:.018,bevelSegments:1})}function mt(o,s,e,t,n){const i=new Jt,a=new zt,r=new Ge,c=new Ge,p=w=>{const A=[];return w.traverse(m=>{m instanceof xe&&m.userData.pick&&A.push(m)}),A},f=p(o),d=p(s);let h;function k(){h&&(h.mesh.setMatrixAt(h.i,h.matrix),h.mesh.instanceMatrix.needsUpdate=!0,h=void 0)}function R(w){if(!h)return;const{at:A,mesh:m,i:F,matrix:V}=h,j=w.clock-A;if(j>=1.14||j<0||w.phase==="INTRO"){k(),n.uTouch.value.w=0;return}const _=m.userData.pick==="flake"?1-.99*L(.04,.38,j)*(1-L(.52,1.14,j)):1+.18*Math.sin(Math.PI*L(0,.56,j));a.copy(V).scale(r.setScalar(_)),m.setMatrixAt(F,a),m.instanceMatrix.needsUpdate=!0,r.setFromMatrixPosition(V).applyMatrix4(m.matrixWorld),n.uTouch.value.set(r.x,r.y,r.z,4.1*Math.exp(-3.7*j))}function S(w,A,m,F,V){const j=m.phase==="TREE_INTERACTIVE"||m.phase==="FINAL_INTERACTIVE"&&Ve(m)==="tree"&&!m.hideWishes?f:d,P={kind:"sky",index:-1,mesh:void 0,x:0,y:0};let _=1/0;const T=t.position;function v(x,g,z){if(V&&x!==V||r.x*T.x+r.z*T.z<0)return;c.copy(r).project(t);const I=(c.x+1)*.5*w,W=(1-c.y)*.5*A,B=Math.hypot(I-(F?.x??.54*w),W-(F?.y??.48*A)),Z=B+(x==="lamp"?5:0);Z>=_||F&&B>(x==="lamp"?12:Math.max(18,.025*Math.min(w,A)))||(_=Z,Object.assign(P,{kind:x,index:g,mesh:z,x:I,y:W}))}for(const x of j)if(x.userData.pick!=="candle")for(let g=0;g<x.count;g++)x.getMatrixAt(g,a),r.setFromMatrixPosition(a).applyMatrix4(x.matrixWorld),v(x.userData.pick,g,x);return j===f&&e.forEach((x,g)=>{r.copy(x.p).applyMatrix4(o.matrixWorld),v("lamp",g)}),P}function M(w,A,m,F){const V=m.phase==="TREE_INTERACTIVE"||m.phase==="FINAL_INTERACTIVE"&&Ve(m)==="tree"&&!m.hideWishes?f:d;i.setFromCamera(new fe(F.x/w*2-1,1-F.y/A*2),t);const j=i.intersectObjects(V,!1).find(v=>v.object.userData.pick==="candle"||v.point.x*t.position.x+v.point.z*t.position.z>=0),{mesh:P,index:_,kind:T}=j?{mesh:j.object,index:j.instanceId,kind:j.object.userData.pick}:S(w,A,m,F);return P&&T!=="candle"&&(k(),P.getMatrixAt(_,a),h={mesh:P,i:_,at:m.clock,matrix:a.clone()}),{kind:T,index:_}}return{pick:M,update:R,targets:S}}const ge=o=>Math.max(.06,(5.64-o)*.35+.055);function vo(o,s){const e=$(15561),t=o?138e3:31e4,n=new Float32Array(t*9),i=new Uint8Array(t*9);let a=0;const r=(d,h,k,R,S)=>{if(!(a+9>n.length))for(const M of[d,h,k]){const w=M===k?S:R;i[a]=Math.min(255,w.r*255),n[a++]=M.x,i[a]=Math.min(255,w.g*255),n[a++]=M.y,i[a]=Math.min(255,w.b*255),n[a++]=M.z}},c=new We("#0d3454"),p=new We("#d5eeff");for(let d=-1;d<18;d++){const h=.56+d*.282,k=Math.max(5,Math.round(16-d*.58)),R=d*2.403;for(let S=0;S<k;S++){const M=R+E*(S+e()*.21)/k,w=Y(M,1,0),A=Y(M+E/4,1,0),m=ge(h)*(.87+e()*.185),F=h+(e()-.5)*.22,V=(e()-.5)*.34,j=T=>w.clone().multiplyScalar(m*T).addScaledVector(A,V*T*T).setY(F+m*(.15-.43*T+.162*Math.pow(T,5))+.122*T*T),P=Math.round(5+m*5.3),_=e()*.37+.59;e()<.75&&s.push({p:j(.89+e()*.13).addScaledVector(A,(e()-.5)*.46),size:.7+e()*.8,warm:e()<.59,seed:e()});for(let T=0;T<=P;T++)for(let v=-1;v<2;v+=2){if(T===P&&v===1)continue;const x=.095+.905*T/P,g=j(x),z=w.clone().multiplyScalar(.6+e()*.34).addScaledVector(A,T===P?0:v*(1.09-.56*x+e()*.31)).setY(.11+e()*.39+x*.19).normalize(),I=C(z.z,0,-z.x).normalize(),W=(.13+(1-x)*m*.36+.06*m)*(.77+e()*.47),B=_e((e()*1.21-.27+x*.4)*_),Z=Math.floor((o?11:22)+W*(o?17:36)),K=(.19+.81*x)*(.72+.41*e()),ee=c.clone().multiplyScalar(K*.51),u=c.clone().lerp(p,.016+B*.15).multiplyScalar(K*.61),y=p.clone().multiplyScalar(K*(.12+.94*B)),l=g.clone().addScaledVector(z,W);r(g.clone().addScaledVector(I,-.032),g.clone().addScaledVector(I,.032),l,ee,u);for(let b=0;b<Z;b++){const q=e(),J=b*2.4+e(),D=Math.cos(J),G=Math.sin(J),Q=(.047+.06*e())*(1-.36*q),te=(o?.024:.015)*(.6+e()*.62),H=g.clone().addScaledVector(z,q*W);H.y+=q*q*.062;const se=H.clone().addScaledVector(I,te);se.y+=te*.46;const oe=H.clone().addScaledVector(I,-te);oe.y-=te*.46;const U=H.clone().addScaledVector(z,.047+e()*.089).addScaledVector(I,Q*D);U.y+=G*Q;const ne=_e(.37+G*.46+e()*.42+q*.18),de=u.clone().lerp(y,ne).multiplyScalar(.69+e()*.7);r(se,oe,U,ee.clone().lerp(u,ne),de)}if(B>.43){const b=p.clone().multiplyScalar((.49+e()*.66)*(.4+.6*x));let q=g,J=g;const D=o?3:5;for(let G=1;G<=D;G++){const Q=G/D,te=(.021+.043*e())*B*Math.sin(Q*2.92),H=g.clone().addScaledVector(z,W*Q);H.y+=.051+Q*Q*.078+e()*.027;const se=H.clone().addScaledVector(I,-te),oe=H.clone().addScaledVector(I,te),U=b.clone().multiplyScalar(.48+Q*.58);r(q,J,se,U,b),r(se,J,oe,b,U),q=se,J=oe}}}}}const f=new Ce;return f.setAttribute("position",new Ae(n.slice(0,a),3)),f.setAttribute("tint",new Ae(i.slice(0,a),3,!0)),f}function ho(o,s){const e=new Tt,t=[],n=new Re({uniforms:o,side:Ye,vertexShader:`
      attribute vec3 tint;
      varying vec3 vAt,vColor;
      void main(){
        vColor=tint*vec3(.84,.92,1.06);
        vAt=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vAt,1.);
      }`,fragmentShader:kt+`
      varying vec3 vColor;
      void main(){
        float side=clamp(.5-vAt.x*.27,0.,1.);
        vec3 outgoingLight=vColor*mix(vec3(.42,.59,.86),vec3(1.,1.07,1.12),side);
        outgoingLight+=vec3(.015,.051,.12)*pow(smoothstep(.4,1.9,abs(vAt.x)),2.);
        `+At+`
        gl_FragColor=vec4(outgoingLight,1.);
        #include <colorspace_fragment>
      }`});ae(e,vo(s,t),n);const i=(M,w,A={})=>Ct(new He({metalness:M,roughness:w,...A}),"tree",o),a=[],r=[],c=[],p=[],f=[],d=$(1225),h=[11919871,16439701,1398450,15595263,3506634,410260,15515001];for(let M=0;M<12;M++){const w=.644+M*.386,A=Math.round(14-M*.91),m=M*1.99-.64;for(let F=0;F<A;F++){const V=m+E*(F+d()*.3)/A,j=(.098+d()*.083)*(1-w*.076),P=Y(V,ge(w)*(.913+d()*.088)+.087,w+(d()-.5)*.21),_=(M+F*3)%h.length,T=.186+d()*.133;if(f.push({pos:P.clone().add(C(0,j+T*.5,0)),size:C(.004,T,.004)}),(F+M)%5===3)c.push({pos:P,size:j*1.34,rot:new re(0,V,d()*E,"YXZ")});else if(a.push({pos:P,size:j,color:h[_]}),r.push({pos:P.clone().add(C(0,j,0)),size:C(.235*j,.29*j,.235*j)}),_===2||_===4||_===5){const v=new re(1.22,V,-.25,"YXZ");p.push({pos:P,size:j,rot:v})}}}N(e,new Te(1,s?14:24,s?10:16),i(.71,.157),a).userData.pick="ball";const k=i(.82,.23,{color:16767889});N(e,new Ne(.88,1,1,8),k,r),N(e,new Ne(.85,1,1,4),k,f),N(e,new Be(1,.021,4,32),k,p),N(e,Ft(),i(.6,.29,{emissive:6720444,emissiveIntensity:.56}),c).userData.pick="flake";const R=i(.6,.174,{vertexColors:!0,side:Ye,emissive:5737944,emissiveIntensity:.28}),S=ae(e,Rt(),R,C(0,Se,.044));S.scale.setScalar(.452);for(let M=0;M<470;M++){const w=(M+d())/470,A=w*E*8.3,m=.428+w*4.76+Math.sin(A*3)*.097+(d()-.5)*.21;t.push({p:Y(A,ge(m)*(.928+d()*.162)+.108,m),size:.42+d()*.76,warm:d()<.64,seed:d()})}return{root:e,lamps:t,star:S,crystal:R}}function Pt(o,s,e){const t=document.createElement("canvas");t.width=o,t.height=s,e(t.getContext("2d"));const n=new $t(t);return n.colorSpace=eo,n.anisotropy=4,n}function mo(o){return Pt(1024,512,s=>{const e=$(11235),t=s.createLinearGradient(0,0,0,512),n=o?["#b5cfe4","#fffdf7","#eff9ff","#d1ecff","#99bcd9"]:["#7599bd","#e4f7ff","#bde6ff","#80b8e1","#437bb2"];[0,.18,.4,.83,1].forEach((i,a)=>t.addColorStop(i,n[a])),s.fillStyle=t,s.fillRect(0,0,1024,512);for(let i=0;i<1400;i++)s.fillStyle=e()<.49?"rgba(61,95,121,.038)":"rgba(255,255,255,.092)",s.fillRect(e()*1024-200,e()*512,e()*470,e()*2.6);for(let i=0;i<17e3;i++)s.fillStyle=e()<.49?"rgba(24,55,78,.124)":"rgba(255,255,255,.24)",s.fillRect(1024*e(),512*e(),e()*2+.4,e()*2)})}function xo(o,s){const e=he([[o-.15,-.11],[o+.004,-.135],[o+.026,-.125],[o+.042,-.102],[o+.047,-.072],[o+.038,-.03],[o+.02,.003],[o-.02,.023],[o-.109,.033],[o-.29,.04],[0,.04]],192),t=e.attributes.position;for(let n=0;n<t.count;n++){const i=t.getX(n),a=t.getZ(n),r=Math.atan2(i,a),p=(.06+.14*Math.pow(.5+.5*Math.cos(r*s+.13),2))*(.87+.25*Math.cos(3*r)+.12*Math.sin(7*r));t.setY(n,t.getY(n)-p*Math.min(1,Math.max(0,(.006-t.getY(n))*10)))}return e.computeVertexNormals(),e}function go(){const o=he([[.52,0],[.86,.12],[1,.28],[.96,.47],[.81,.72],[.62,.96],[.48,1.13],[.335,1.29],[.18,1.41],[.064,1.51],[0,1.56]],40),s=o.attributes.position;for(let e=0;e<s.count;e++){const t=s.getY(e),n=Math.atan2(s.getX(e),s.getZ(e)),i=Math.hypot(s.getX(e),s.getZ(e))*(1+.171*Math.cos(n*8));s.setXYZ(e,Math.sin(n+t*1.21)*i+t*t*.135,t,Math.cos(n+t*1.21)*i)}return o.computeVertexNormals(),o}function yo(){return Pt(1024,512,o=>{const s=o.createLinearGradient(0,0,0,512);s.addColorStop(0,"#e1f2ff"),s.addColorStop(.48,"#fffef6"),s.addColorStop(1,"#edf2ff"),o.fillStyle=s,o.fillRect(0,0,1024,512),o.fillStyle="#13345d",o.textAlign="center",o.font='314px "Great Vibes"',o.fillText(Nt.recipient,504,353,745);for(const e of[104,920])o.beginPath(),o.moveTo(e,211),o.lineTo(e+9,247),o.lineTo(e+37,256),o.lineTo(e+9,265),o.lineTo(e,301),o.lineTo(e-9,265),o.lineTo(e-37,256),o.lineTo(e-9,247),o.fillStyle="#b48441",o.fill()})}function xt(o,s){const e=new bt;e.moveTo(-.263,.555),e.bezierCurveTo(-.255,.726,-.134,.8,.006,.8),e.bezierCurveTo(.17,.8,.264,.699,.264,.571),e.bezierCurveTo(.264,.463,.22,.384,.109,.278),e.lineTo(-.061,.123),e.lineTo(.229,.123),e.quadraticCurveTo(.266,.123,.266,.092),e.lineTo(.266,.039),e.quadraticCurveTo(.266,0,.23,0),e.lineTo(-.223,0),e.quadraticCurveTo(-.263,0,-.263,.042),e.lineTo(-.263,.087),e.quadraticCurveTo(-.263,.117,-.231,.149),e.lineTo(.013,.387),e.bezierCurveTo(.093,.469,.117,.509,.117,.566),e.bezierCurveTo(.117,.637,.076,.674,.005,.674),e.bezierCurveTo(-.059,.674,-.113,.639,-.119,.545),e.quadraticCurveTo(-.125,.506,-.158,.506),e.lineTo(-.221,.506),e.quadraticCurveTo(-.263,.506,-.263,.555),e.closePath();const t=o?.104:.135;return new Mt(e,{curveSegments:s?6:10,depth:t,bevelSegments:s?2:4,bevelThickness:o?.024:.022,bevelSize:o?.031:.008}).translate(0,0,-t/2)}function wo(o,s){const e=new Tt,t=$(28081),n=(v,x=.48,g=.035,z={})=>Ct(new He({color:v,roughness:x,metalness:g,...z}),"cake",o),i=n(16767639,.21,.8),a=n(16777215,.23,.36),r=n(16449535,.56,.01),c=n(15004927,.25,.74),p=n(16777215,.142,.66),f=n(13233663,.29,.45,{emissive:2377080,emissiveIntensity:.21}),d=n(15332863,.22,.23),h=(v,x,g,z)=>{const I=ae(e,new Be(v,x,7,128),z,C(0,g,0));I.rotation.x=Math.PI*.5};ae(e,he([[0,0],[1.44,0],[1.47,.021],[1.47,.06],[1.89,.093],[1.95,.121],[1.964,.154],[1.949,.18],[1.914,.188],[1.795,.157],[1.73,.156],[0,.167]],128),d),h(1.96,.016,.155,i),h(1.9,.008,.185,c),h(1.766,.012,.158,i);const k=[],R=[],S=[],M=[],w=[],A=[607618,1796030,10408703,16187391,13889023,16373140],m=(v,x,g,z)=>{const I=x+g,W=he([[v-.12,0],[v-.045,0],[v,.036],[v,g*.27],[v,g*.6],[v,g-.1],[v-.022,g-.02],[v-.064,g],[0,g]],128),B=W.attributes.uv;for(let u=0;u<B.count;u++)B.setY(u,W.attributes.position.getY(u)/g);ae(e,W,n(16777215,.66,0,{map:mo(z)}),C(0,x,0)),ae(e,xo(v,z?16:22),r,C(0,I,0)),h(v+.018,.046,x+.045,r),h(v+.018,.011,x+.158,i);for(let u=0,y=z?52:72;u<y;u++){const l=u*E/y;k.push({pos:Y(l,v+.03,x+.015),size:C(.083,.082,.086),rot:new re(0,l,-.7,"YXZ")})}const Z=z?8:11;for(let u=0;u<Z;u++){const y=(u+.5)/Z*E;for(let l=0;l<17;l++){const b=I-.285-.205*Math.sin(l*Math.PI/17);R.push({pos:Y(y+E*l/17/Z,v+.024,b),size:l===0?.051:.022})}}const K=z?10:14;for(let u=0;u<K;u++){const y=E*u/K;if(!z&&(u<=1||u>=K-1))continue;const l=Y(y,v+.05,x+g*.433),b=new re(-.02,y,t()*.48-.24,"YXZ");u%2?w.push({pos:l,rot:b,size:.099,color:16770740}):M.push({pos:l,rot:b,size:z?.218:.239})}for(let u=0;u<(z?64:110);u++){const y=t()*E,l=x+.2+t()*(g-.56);!z&&Math.cos(y)>.9||R.push({pos:Y(y,v+.005,l),size:.01+.025*t()})}const ee=z?16:32;for(let u=0;u<ee;u++){const y=E*u/ee,l=z?.154:.107;if(k.push({pos:Y(y,v-.106,I+.022),size:C(l,l*(.83+t()*.21),l),rot:new re(0,y,-.13,"YXZ")}),R.push({pos:Y(y+Math.PI/ee,v-.037,I+.085),size:z?.042:.033}),!z&&u%2===0){const b=Y(y,1.33,I+.119);S.push({pos:b,size:.073+t()*.057,color:A[u/2%6]})}}};m(1.605,.165,1.27,!1),m(1.094,1.467,1.232,!0);for(const[v,x,g,z,I]of[[-1.26,.966,2.94,.218,1],[1.05,.936,2.93,.19,0],[1.63,.89,2.85,.126,2],[.57,.861,2.868,.146,4],[-.71,.904,2.883,.149,5],[.18,.835,2.807,.091,1],[-.26,.961,2.84,.079,2],[2.6,.783,2.95,.196,1],[-2.65,.902,2.9,.174,4],[-.93,1.47,1.635,.186,1],[1.04,1.442,1.596,.133,0],[.79,1.47,1.57,.094,5],[-1.08,1.65,.34,.175,1],[-.9,1.68,.271,.098,5],[.94,1.651,.312,.143,0],[1.061,1.695,.251,.089,4],[-1.23,1.699,.265,.107,2]])S.push({pos:Y(v,x,g),size:z,color:A[I]});for(const v of[-1,1])M.push({pos:C(v*.957,3.08,.14),rot:new re(-.25,.32*v,.23*v),size:v<0?.28:.237}),w.push({pos:C(.55*v,3.05,.62),rot:new re(-.13,.27*v,.26*v),size:.136,color:16777215});N(e,go(),r,k),N(e,new Te(1,s?7:10,s?5:7),a,R),N(e,new Te(1,24,16),p,S).userData.pick="decoration",N(e,Ft(),f,M).userData.pick="flake",N(e,Rt(),n(16777215,.206,.72,{vertexColors:!0,side:Ye}),w).userData.pick="decoration",ae(e,new Te(1,64,24),d,C(0,.763,1.608)).scale.set(.646,.341,.097);for(const[v,x,g,z]of[[.628,.015,1.65,i],[.584,.007,1.668,i]]){const I=ae(e,new Be(v,x,7,80),z,C(0,.763,g));I.scale.y=.515}ae(e,new Qt(1,80),n(16777215,.48,.02,{map:yo()}),C(0,.763,1.711)).scale.set(.58,.298,1);const j=n(16776439,.26,.22,{emissive:14544639,emissiveIntensity:.12}),P=n(16764286,.215,.63),_=ke.map(({x:v,y:x,z:g})=>({pos:C(v,x-.94,g),size:1}));N(e,xt(!0,s),P,_).userData.pick="candle",N(e,xt(!1,s),j,_).userData.pick="candle";const T=he([[.072,-.41],[.072,-.359],[.055,-.344],[.034,-.337],[.03,-.104],[.052,-.085],[.055,-.064],[.089,-.051],[.089,-.018]],20);return N(e,T,i,_),N(e,new Ne(.009,.013,.091,8),n(3680042),ke.map(({x:v,y:x,z:g},z)=>({pos:C(v,x-.086,g),rot:new re(0,0,z?.121:-.108),size:1}))),e}function bo(){const o=$(1325),s=new Uint8Array(256*256);for(let t=0;t<s.length;t++)s[t]=o()*255;const e=new Oe(s,256,256,oo);return e.wrapS=e.wrapT=ao,e.magFilter=so,e.minFilter=no,e.generateMipmaps=!0,e.needsUpdate=!0,e}function Mo(o,s,e){const t=bo(),n={value:new ue},i={value:new ue},a={value:new ue},r={value:0},c={value:new ue},p={value:0},f=new Re({uniforms:{...o,screen:n,floorPos:i,rear:a,focus:r,side:c,soft:p,cakeLayer:{value:e},far:{value:s},noiseMap:{value:t}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 tex;
      void main(){tex=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`
      varying vec2 tex;
      uniform sampler2D noiseMap, far, cakeLayer;
      uniform float focus,soft;
      uniform vec4 side;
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
            if(focus>.999){blur=texture2D(far,coord)*16.;}
            else for(int i=0;i<16;i++){
              float a=float(i)*2.39996;
              vec2 delta=vec2(cos(a),sin(a))*sqrt(float(i))*.00196*(1.-focus);
              blur+=texture2D(far,coord+delta);
            }
            blur/=16.;
            c=c*(1.-blur.w*rear.w)+rear.w*mix(blur.rgb*1.45,pow(blur.rgb,vec3(mix(.535,.4545,focus))),smoothstep(.0,.46,blur.w))*mix(.82,1.,focus);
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
        if(side.w>0.){
          vec2 q=(uv-side.xy)*v/side.z;
          c+=vec3(.033,.1,.168)*exp(-sq(q)*4.)*side.w*soft;
          if(max(abs(q.x),abs(q.y))<.66){
            vec4 b=vec4(0.);
            for(int j=0;j<9;j++){
              float a=float(j)*2.39996;
              vec2 delta=vec2(cos(a),sin(a))*sqrt(float(j))*.00072*soft;
              b+=texture2D(cakeLayer,tex+delta/v);
            }
            b/=9.;
            c=c*(1.-b.w*side.w)+side.w*mix(b.rgb*1.6,pow(b.rgb,vec3(.4545)),smoothstep(.0,.35,b.w))*(1.-.22*soft);
          }
        }
        c*=1.-.46*smoothstep(.26,.92,length((uv-.5)*vec2(1.09,1.)));
        float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        gl_FragColor=vec4(c+d*.009,1.);
      }
    `}),d=new me(new to(2,2),f);return d.frustumCulled=!1,d.renderOrder=-100,{bg:d,screen:n,floor:i,rear:a,noise:t,focus:r,side:c,soft:p}}function zo(o,s){const e=$(4175),t=s?2200:3800,n=new Float32Array(3*t),i=new Float32Array(4*t);for(let f=0;f<t;f++)n.set([e(),e(),e()],3*f),i.set([e(),e(),e(),e()],4*f);const a=new Ce;a.setAttribute("position",new Ae(n,3)),a.setAttribute("spec",new Ae(i,4));const r={value:new ue},c=new Re({uniforms:{...o,gaze:r},transparent:!0,depthTest:!0,depthWrite:!1,blending:St,vertexShader:`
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
      }`});c.uniforms.gazeScale={value:1};const p=new Ue(a,c);return p.frustumCulled=!1,p.renderOrder=13,{flakes:p,update(f,d,h,k,R,S){r.value.set(f,h,k,R),c.uniforms.gazeScale.value=Math.min(2.45,d/608),a.setDrawRange(0,Math.min(t,Math.round(t*S*Math.min(1,f*.61+.19))))}}}const To=`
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
`,Fe=`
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
`,le=(o,s,e,t=Fe,n={})=>{const i=new Ce;for(const[c,[p,f]]of Object.entries(s))i.setAttribute(c,new Xe(p,f));const a=new Re({vertexShader:To+e,fragmentShader:t,uniforms:{...o,...n},depthWrite:!1,transparent:!0,blending:St}),r=new Ue(i,a);return r.frustumCulled=!1,r.renderOrder=5,r},jt=`
  vec3 spin(vec3 p,float a) {
    float s=sin(a),c=cos(a);
    return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);
  }
`;function So(o,s){const e=[],t=[];for(const{p:n,size:i,warm:a,seed:r}of s)for(let c=0;c<2;c++)e.push(...n.toArray()),t.push(i,+a,r,c);return le(o,{position:[e,3],spec:[t,4]},`
    uniform float uWave;
    attribute vec4 spec;
    void main(){
      float a = uRear>.5 ? 1. : smoothstep(.0,.75,uRise-position.y)*(1.-smoothstep(17.38,17.82,uTime-(6.1-position.y)*.421));
      float ripple=0.;
      if(uRear<.5){
        float dawn=(uTime-10.49)*4.55+position.y-5.82;
        a*=.42+.58*smoothstep(-.04,.58,dawn);
        ripple=.48*(1.-smoothstep(0.,1.05,abs(dawn)));
      }
        if(uWave>=0. && uWave<2.05){
          float phase=atan(position.x,position.z)-uWave*5.7+position.y*1.3;
          ripple+=pow(.5+.5*cos(phase),6.)*smoothstep(.0,.11,uWave)*(1.-smoothstep(1.42,2.05,uWave));
        }
      float blink = pow(.5+.5*sin(spec.z*50.+uSpeed*(2.+spec.z*3.)),4.);
      float sz=spec.x*(.9+blink*.55+.66*ripple);
      vec3 color=mix(vec3(.52,.81,1.),vec3(1.,.738,.382),spec.y);
      color=mix(color,vec3(.61,.884,1.),ripple);
      a*=1.+ripple*1.02;
      if(spec.w<.5)point(position,.109*sz,mix(color,vec3(1.),.29),a*(.85+blink),1.4,1.);
      else point(position,(.41+blink*.36)*sz,color,a*(.113+.099*blink),blink*1.26,1.34);
    }`)}function gt(o,s,e){o.updateMatrixWorld(!0);const t=[];let n=0;o.traverse(f=>{if(!(f instanceof me))return;const d=f.geometry,h=d.getAttribute("tint")?8:f instanceof xe?1.24:d.type==="LatheGeometry"?1:.22;n+=h,t.push({mesh:f,end:n})});const i=new Float32Array(s*3),a=C(),r=C(),c=C(),p=new zt;for(let f=0;f<s;f++){const d=e()*n,h=t.find(m=>m.end>=d).mesh,k=h.geometry,R=k.attributes.position,S=k.index,M=Math.floor(e()*(S?.count??R.count)/3)*3;a.fromBufferAttribute(R,S?S.getX(M):M),r.fromBufferAttribute(R,S?S.getX(M+1):M+1),c.fromBufferAttribute(R,S?S.getX(M+2):M+2);const w=Math.sqrt(e()),A=e();a.multiplyScalar(1-w).addScaledVector(r,w*(1-A)).addScaledVector(c,w*A),h instanceof xe&&(h.getMatrixAt(Math.floor(e()*h.count),p),a.applyMatrix4(p)),a.applyMatrix4(h.matrixWorld).toArray(i,f*3)}return i}function ko(o,s,e,t){const n=t?23500:43e3,i=$(2007),a={value:new fe},r=new Float32Array(n*4);for(let p=0;p<r.length;p++)r[p]=i();const c=le(o,{position:[gt(s,n,i),3],target:[gt(e,n,i),3],rnd:[r,4]},jt+`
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
    }`,Fe,{angles:a});return{points:c,update(p,f,d,h){c.visible=p>17&&p<24.6,a.value.set(f,d),c.geometry.setDrawRange(0,Math.floor(n*Math.max(.62,h)))}}}function It(o,s){if(o<3){const t=ze(.32,3,o),n=L(.32,3,o),i=ge(.11)+.38,a=Math.min(1,s*1.49),r=L(.28,1.04,o),c=.96+.01*Math.max(5.86,5.54/s,s>=1.13?0:7.75);return C(r*(-1.58*a*Math.cos(t*E)+.43*a*Math.sin(t*E)-(-Math.sin(-1.11)*i-1.58*a)*n),c*(1-r)+r*(.11+1.62*(1-n)+.58*Math.sin(t*E*1.12)*(1-n)),r*(1.4*(1-n)+Math.cos(-1.11)*i*n+.69*Math.sin(t*E)))}if(o<16){const t=ze(3,10.48,o),n=-1.11+t*E*3.68,i=(ge(.11+t*5.71)+.38)*(1-L(.89,1,t));return Y(n,i,.11+t*5.71)}const e=ze(23.88,30.88,o);return Y(-2.62+e*E*2.06,2.207-.48*e,.286+e*2.78+.31*Math.sin(e*E*2.4))}function Ao(o,s){const e=s?2600:5200,t=$(2586),n=160,i=[],a=[];for(let d=0;d<e;d++){const h=t()**2,k=t()*E;i.push(t()**1.35,t(),t(),t()),a.push(Math.cos(k)*h,Math.sin(k)*h,(t()-.5)*h)}const r=new Float32Array(n*4),c=new Oe(r,n,1,wt,io);c.needsUpdate=!0;const p={value:0},f=le(o,{position:[a,3],rnd:[i,4]},`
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
    }`.replace("attribute vec4 rnd;",jt+"attribute vec4 rnd;"),Fe,{path:{value:c},power:p});return{pts:f,path:c,update(d,h){if(p.value=ce(.25,.64,10.54,11.73,d)+ce(23.88,24.88,30,31.2,d)*.74,f.visible=p.value>0,!f.visible)return;const k=d<16;for(let R=0;R<n;R++){const S=d-R/(n-1)*(k?1.49:1.88);It(S,h).toArray(r,R*4),r[R*4+3]=k?ce(.27,.52,10.48,10.56,S):L(23.94,24.24,S)}c.needsUpdate=!0}}}function yt(o){const s={value:0},e={value:1},t=le(o,{position:[[0,0,0],3]},`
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
    }`,{intensity:s,scale:e});return t.renderOrder=9,{pts:t,place(n,i,a){t.position.copy(n),s.value=i,e.value=a,t.visible=i>.001}}}function Co(o){const s=$(28),e=[],t=[];for(let a=0;a<1750;a++){const r=Y(s()*E,s(),s()-.5).normalize().multiplyScalar(.28+s()*3.18);e.push(...r.toArray()),t.push(s(),s())}const n={value:0},i=le(o,{position:[e,3],rnd:[t,2]},`
    uniform float event;
    attribute vec2 rnd;
    void main(){
      float p=clamp(event*.55,0.,1.);
      vec3 at=vec3(0.,5.82,0.)+position*(1.-pow(1.-p,3.));
      at.y-=2.6*p*p;
      point(at,.028+rnd.x*.118,vec3(.64,.86,1.),(1.-p)*(1.-p)*(.42+rnd.y),1.,.43);
    }`,Fe,{event:n});return i.position.y=Se-5.82,{pts:i,update(a){i.visible=a>=0&&a<1.82,n.value=a}}}function Ro(o,s){const e=s?390:690,t=$(5659),n=[],i=[];for(let r=0;r<e;r++)n.push(t()*E,t(),t()),i.push(t(),t(),t());const a=le(o,{position:[n,3],spec:[i,3]},`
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
    }`);return a.renderOrder=7,a}function Fo(o){const s=[],e=[];ke.forEach(({x:a,y:r,z:c,at:p},f)=>{s.push(a,r,c),e.push(p,f)});const t={value:new fe(1,1)},n={value:new fe},i=le(o,{position:[s,3],extra:[e,2]},`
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
    }`,{heat:t,wind:n});return i.renderOrder=8,{pts:i,update(a,r){t.value.set(a[0],a[1]),n.value.set(r[0],r[1]),i.visible=a[0]>0||a[1]>0}}}function qo(o,s){const e=o.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!e)return null;const t=new Yt({canvas:o,context:e,antialias:!0,alpha:!1});t.setClearColor(0,0);const n=fo(),i=new ut,a=new ut,r=new ft(32,1,.1,210),c=po(),p=ho(c,s),f=wo(c,s),d=mt(p.root,f,p.lamps,r,c),h=ko(c,p.root,f,s),k=So(c,p.lamps),R=Fo(c),S=Ao(c,s),M=yt(c),w=yt(c),A=Co(c),m=new dt(s?256:448,s?256:448),F=new ft(32,1,.1,40);F.position.set(0,3.02,12.5);const V=new dt(2,2),j=mt(p.root,f,p.lamps,F,c),P=Mo(c,m.texture,V.texture),_=zo(c,s),T=new vt(16774371,1.72);T.position.set(-6,5,3.4);const v=new vt(9554175,1.66);v.position.set(3.5,4,-3);const x=new ht(16756559,0,3.1,1.65),g=new ht(10283775,0,2.36,1.56);for(const u of[i,a])u.environment=n,u.environmentIntensity=u===i?.49:.64,u.add(u===i?T:T.clone(),v.clone(),new ro(14281983,5531544,.31));s||(t.shadowMap.enabled=!0,t.shadowMap.type=co,T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-2.6,right:2.6,top:4.3,bottom:-1.891,near:.15,far:14}),T.shadow.camera.updateProjectionMatrix(),T.shadow.bias=-37e-5,T.shadow.normalBias=.007,f.traverse(u=>{u instanceof me&&(u.receiveShadow=!0,u.castShadow=!0)})),i.add(p.root,f,P.bg,_.flakes,Ro(c,s),S.pts,w.pts,M.pts,A.pts,h.points,x,g),f.traverse(u=>u.layers.enable(1)),i.children.forEach(u=>{u instanceof lo&&u.layers.enable(1)}),p.root.add(k),f.add(R.pts),R.pts.layers.enable(1);const z=2*Math.tan(r.fov*Math.PI/360),I=new fe;let W=-10,B=0,Z=0;const K=(u,y,l)=>(u.project(r),{x:(u.x+1)*y/2,y:(1-u.y)*l/2});function ee(u,y,l,b,q,J){const D=Bt(u,y,l,q),{a:G,treeSize:Q,treeBottom:te,cakeSize:H,cakeBase:se,cakeX:oe,end:U}=D,ne=q.mouse.x,de=q.mouse.y,ve=Math.min(l>=17.33?l-17.33:l>=10.48?l-10.48:99,b-q.starAt),ye=q.phase==="TREE_INTERACTIVE"?L(5,6,q.age):0;c.uWave.value=b-q.waveAt,c.uGuide.value=ye;const we=ve<0?0:Math.exp(-ve*2.72)*L(-.03,.047,ve),Pe=ze(3,10.48,l),Lt=L(2.46,3.6,l);c.uFlash.value=we,c.uTime.value=l,c.uSpeed.value=b,c.uRise.value=X(-1.58,.54,Lt)+Pe*5.77+L(10.17,10.66,l)*1.37,c.uHead.value.copy(It(l,G)),l>11.6&&l<23.6&&c.uHead.value.set(0,12,0);const qt=1-L(.1,3.45,l),be=L(8.93,13.09,l),ie=L(17.66,24.96,l),Ze=Math.max(4.74-.91*Pe+1.12*qt,(5.54-3.14*Pe)/G,D.wide?0:Math.max(7.75,4.76/G)),Et=X(.96,D.wide?5.04:Ze*.325,L(3.21,10.34,l)),Dt=6.32/Q,_t=4.46/H,je=X(X(Ze,Dt,be),_t,ie)+ce(17.3,19.88,20.3,23.9,l)*Math.max(.33,2.2/G),pe=-.22+.41*L(0,8.64,l)-.18*L(9,16.9,l)+.48*L(17,23.45,l)-.58*L(23.62,31.4,l)+.044*Math.sin(b*.24)+ne*.036,Ie=X(.068+.042*Math.sin(l*.73),.058,be)+.22*L(17.8,21.36,l)-.095*L(22.35,28.28,l)+.039*L(28.9,33,l)+de*.013,Le=X(X(Et,3.11,be),1.926,ie),qe=je/z/D.scale*(1+.006*Math.cos(.61*b)),Vt=X(0,oe-.5,ie)+ne*.0055,Ee=X(X(.51,te-Q*.503,be),se-H*.518,ie)+de*.0055+(1-ie)*Math.max(0,q.zoom-1)*.37;r.position.set(Math.sin(pe)*Math.cos(Ie)*qe,Le+Math.sin(Ie)*qe,Math.cos(pe)*Math.cos(Ie)*qe),r.lookAt(0,Le,0),r.aspect=G,r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-Vt*2,r.projectionMatrix.elements[9]=Ee*2-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(),t.getDrawingBufferSize(I),c.uRatio.value=I.y/z;const Gt=l<20.95?-.28+.043*l:0,Wt=pe+.36*(1-L(21.75,27.5,l))-.124*L(26.15,31.5,l)+.101*L(31.6,38.38,l)+.103*Math.sin(b*.338-.54);p.root.rotation.y=Gt+(l<21?q.turn:0),p.star.rotation.y=pe-p.root.rotation.y+.14*Math.sin(b*.68),p.crystal.emissiveIntensity=.39+.156*Math.sin(b*2.69)+we*3.8+ye*(1.2+1.1*Math.sin(b*3.9)),f.rotation.y=Wt+(U>0?D.cakeYaw:l>21?q.turn:0),f.visible=l>21.36,T.shadow.intensity=.51*L(22.16,23.79,l),p.root.visible=l>=2.8&&l<20.89;const Ke=ce(.25,.81,10.48,10.81,l)+.71*ce(23.91,24.77,30,30.88,l);g.position.copy(c.uHead.value),g.intensity=Ke*2.06;const[Je,Qe]=q.levels;x.position.set((Qe-Je)*.34+.04*Math.sin(b*2.8),3.74,.22),x.position.applyAxisAngle(C(0,1,0),f.rotation.y),x.intensity=(Je*L(23.93,24.15,l)+Qe*L(24.38,24.6,l))*(.86+.073*Math.sin(11.5*b)+.045*Math.sin(17.22*b)),R.update(q.levels,q.bend),d.update(q),j.update(q);const $e=C(0,Se,.213).applyAxisAngle(C(0,1,0),pe),et=ce(10.1,10.54,17.38,18.02,l);M.place($e,et*(.47+.196*Math.cos(b*3.15)+we*1.85+ye*(.54+.42*Math.sin(b*3.9))),1.36+we*3.22+ye*.73),w.place(c.uHead.value,Ke*1.61,.99+.074*Math.sin(12.18*b)),A.update(l<21?ve:-1),S.update(l,G),h.update(l,p.root.rotation.y,f.rotation.y,J),q.star=et>.1?K($e,u,y):void 0,q.candles=l>23.1?ke.filter(O=>l>O.at).map(O=>K(C(O.x,O.y,O.z).applyAxisAngle(C(0,1,0),f.rotation.y),u,y)):[];const tt=L(36.04,39.55,l);if(tt>0){const O=D.treeFocus,st=D.treeX+ne*.007,nt=D.lastTreeBase-D.lastTree*.5,it=tt*D.treeFade,rt=O>.01,De=rt?Math.min(s?896:1280,Math.max(512,Math.ceil(I.y*.91))):s?288:480;if(m.width!==De&&m.setSize(De,De),rt||b-W>.12||b<W||ve<.8){p.root.parent!==a&&a.add(p.root),p.root.visible=!0,p.root.rotation.y=.22+D.treeYaw,p.star.rotation.y=-p.root.rotation.y+.13*Math.sin(b*.64);const pt=16.6-4.2*O;F.position.set(ne*.41,3.15+O*.67,pt),F.lookAt(0,3.04,0),F.zoom=pt/12.5,F.updateProjectionMatrix(),t.setRenderTarget(m),c.uRear.value=1,c.uRatio.value=m.height*F.zoom/z,t.render(a,F),t.setRenderTarget(null),c.uRear.value=0,c.uRatio.value=I.y/z,p.root.visible=!1,W=b}P.rear.value.set(st,nt,D.lastTree,it),P.focus.value=O;const ct=C(0,Se,.19).project(F),lt=D.lastTree*y/.85*.5;q.star=it>.01?{x:st*u+ct.x*lt,y:nt*y-ct.y*lt}:void 0}else p.root.parent!==i&&i.add(p.root),P.rear.value.w=0;if(P.side.value.w=0,U>0&&D.cakeFocus<.9999){const O=s?.61:.77;V.setSize(Math.max(2,Math.round(I.x*O)),Math.max(2,Math.round(I.y*O))),r.layers.set(1),t.setRenderTarget(V),c.uRatio.value=V.height/z,t.render(i,r),t.setRenderTarget(null),r.layers.set(0),c.uRatio.value=I.y/z,P.side.value.set(oe,Ee,H,D.cakeFade),P.soft.value=1-D.cakeFocus,f.visible=!1}const ot=K(C(0,0,0),u,y),Xt=ce(2.4,4.61,17.93,20.54,l)+L(20.54,22.91,l),at=X(6.27/je,4.41/je,ie);P.floor.value.set(ot.x/u,ot.y/y,X(at*.739,at,ie),Xt*(1-U)),P.screen.value.set(G,X(oe,.5,U),X(X(Ee,.27,1-ie),.48,U),.29+.26*U),_.update(G,I.y,pe,ne*.014,de*.008+Le*.013,J),t.render(i,r),B=t.info.render.calls,Z=t.info.render.triangles}return{render:ee,pick(u,y,l,b){if(l.phase==="FINAL_INTERACTIVE"&&Ve(l)==="tree"&&!l.hideWishes){const{x:q,y:J,z:D}=P.rear.value,G=D*y/.85;return j.pick(G,G,l,{x:b.x-q*u+G/2,y:b.y-J*y+G/2})}return d.pick(u,y,l,b)},targets:d.targets,async prime(){t.setSize(96,128,!1),await t.compileAsync(i,r);const u=Ot();for(const l of[10.59,18.5,25.33,46])ee(96,128,l,l,u,1);W=-10;const y=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(e.flush(),y){const l=performance.now();for(;performance.now()-l<4200&&e.clientWaitSync(y,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(b=>setTimeout(b,12));e.deleteSync(y)}},resize(u,y,l){t.setPixelRatio(l),t.setSize(u,y,!1)},stats:()=>({draws:B,triangles:Z,width:o.width,height:o.height}),dispose(){const u=new Set;for(const y of[i,a])y.traverse(l=>{(l instanceof me||l instanceof Ue)&&(l.geometry.dispose(),l instanceof xe&&l.dispose(),u.add(l.material))});u.forEach(y=>{y instanceof He&&y.map?.dispose(),y.dispose()}),T.shadow.dispose(),S.path.dispose(),P.noise.dispose(),n.dispose(),m.dispose(),V.dispose(),t.dispose()}}}export{qo as makeWorld};
