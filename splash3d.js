/* 엄마·아빠 노래방 첫 화면 3D (three.js r128). 글자 모양: Black Han Sans (SIL OFL 1.1) */
(function(){
var GL={"엄":{"w":822,"p":[["M",762,760],["L",762,336],["L",574,336],["L",574,471],["L",504,471],["Q",487,403,430.5,366.5],["Q",374,330,285,330],["Q",179,330,119.5,381.5],["Q",60,433,60,525],["L",60,565],["Q",60,657,119.5,708.5],["Q",179,760,285,760],["Q",372,760,428.0,725.0],["Q",484,690,502,626],["L",574,626],["L",574,760],["Z"],["M",320,575],["Q",320,592,311.0,601.0],["Q",302,610,285,610],["Q",269,610,259.5,601.0],["Q",250,592,250,575],["L",250,515],["Q",250,499,259.5,489.5],["Q",269,480,285,480],["Q",302,480,311.0,489.5],["Q",320,499,320,515],["Z"],["M",80,0],["L",80,300],["L",762,300],["L",762,0],["Z"],["M",268,169],["L",268,131],["L",574,131],["L",574,169],["Z"]]},"마":{"w":838,"p":[["M",763,760],["L",575,760],["L",575,0],["L",763,0],["L",763,311],["L",838,311],["L",838,461],["L",763,461],["Z"],["M",507,752],["L",60,752],["L",60,30],["L",507,30],["Z"],["M",319,602],["L",319,180],["L",248,180],["L",248,602],["Z"]]},"아":{"w":835,"p":[["M",60,535],["Q",60,646,117.0,703.0],["Q",174,760,285,760],["Q",396,760,453.0,703.0],["Q",510,646,510,535],["L",510,235],["Q",510,124,453.0,67.0],["Q",396,10,285,10],["Q",174,10,117.0,67.0],["Q",60,124,60,235],["Z"],["M",760,760],["L",572,760],["L",572,0],["L",760,0],["L",760,321],["L",835,321],["L",835,471],["L",760,471],["Z"],["M",250,195],["Q",250,160,285,160],["Q",320,160,320,195],["L",320,575],["Q",320,610,285,610],["Q",250,610,250,575],["Z"]]},"빠":{"w":837,"p":[["M",762,760],["L",602,760],["L",602,0],["L",762,0],["L",762,311],["L",837,311],["L",837,461],["L",762,461],["Z"],["M",564,30],["L",564,752],["L",421,752],["L",421,526],["L",383,526],["L",383,752],["L",240,752],["L",240,526],["L",203,526],["L",203,752],["L",60,752],["L",60,30],["Z"],["M",240,170],["L",203,170],["L",203,386],["L",240,386],["Z"],["M",421,386],["L",421,170],["L",383,170],["L",383,386],["Z"]]},"노":{"w":840,"p":[["M",267,500],["L",267,750],["L",80,750],["L",80,350],["L",760,350],["L",760,500],["Z"],["M",514,180],["L",514,300],["L",326,300],["L",326,180],["L",60,180],["L",60,30],["L",780,30],["L",780,180],["Z"]]},"래":{"w":860,"p":[["M",622,760],["L",800,760],["L",800,0],["L",622,0],["L",622,310],["L",591,310],["L",591,10],["L",413,10],["L",413,760],["L",591,760],["L",591,460],["L",622,460],["Z"],["M",238,321],["L",238,180],["L",376,180],["L",376,30],["L",60,30],["L",60,471],["L",185,471],["L",185,601],["L",60,601],["L",60,752],["L",361,752],["L",361,321],["Z"]]},"방":{"w":837,"p":[["M",762,760],["L",574,760],["L",574,336],["L",762,336],["L",762,476],["L",837,476],["L",837,621],["L",762,621],["Z"],["M",60,750],["L",60,346],["L",506,346],["L",506,750],["L",318,750],["L",318,696],["L",248,696],["L",248,750],["Z"],["M",248,496],["L",248,546],["L",318,546],["L",318,496],["Z"],["M",762,154],["Q",762,221,717.5,264.5],["Q",673,308,605,308],["L",239,308],["Q",171,308,126.5,264.5],["Q",82,221,82,154],["Q",82,87,126.5,43.5],["Q",171,0,239,0],["L",605,0],["Q",673,0,717.5,43.5],["Q",762,87,762,154],["Z"],["M",555,173],["Q",563,173,568.5,167.5],["Q",574,162,574,154],["Q",574,146,568.5,140.5],["Q",563,135,555,135],["L",289,135],["Q",281,135,275.5,140.5],["Q",270,146,270,154],["Q",270,162,275.5,167.5],["Q",281,173,289,173],["Z"]]}};
var o=window.SP3||{}, T=window.THREE, host=document.getElementById('splash'); if(!T||!host) return;
var DAD=o.word==='아빠', cv=document.createElement('canvas'); cv.id='sp-cv';
var R; try{ R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}); }catch(e){ return; }
if(!R.getContext()) return;
R.outputEncoding=T.sRGBEncoding; R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.05;
var S=new T.Scene(), cam=new T.PerspectiveCamera(38,1,.1,60); S.background=new T.Color(0x14040c).convertSRGBToLinear(); S.fog=new T.Fog(0x14040c,14,26);
function C(h){ return new T.Color(h).convertSRGBToLinear(); }
function tex(w,h,f){ var c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); var t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; t.anisotropy=8; return t; }
/* 반사용 조명 방 */
var env=(function(){ var s=new T.Scene(), g=new T.BoxGeometry(1,1,1); function b(x,y,z,w,h,d,c,k){ var m=new T.Mesh(g,new T.MeshBasicMaterial({color:C(c).multiplyScalar(k||1),side:T.DoubleSide})); m.position.set(x,y,z); m.scale.set(w,h,d); s.add(m); }
  b(0,0,0,20,12,20,0x2a0a14); b(0,5.6,2,8,.2,4,0xfff0d0,9); b(-9,2,3,.2,6,5,0xff3f9a,5); b(9,2,3,.2,6,5,0x3fc8ff,5); b(0,2,9.5,7,2,.2,0xffd890,6); b(-4,-3,9.5,2,3,.2,0xffffff,5); b(5,0,-9.5,4,5,.2,0xff9030,4);
  var p=new T.PMREMGenerator(R), r=p.fromScene(s,.03).texture; p.dispose(); return r; })();
S.environment=env;
var gold=new T.MeshStandardMaterial({color:C(0xffc04a),metalness:1,roughness:.2,envMapIntensity:1.35}), chrome=new T.MeshStandardMaterial({color:C(0xf2f4ff),metalness:1,roughness:.12,envMapIntensity:1.3});
var dark=new T.MeshStandardMaterial({color:C(0x2a0512),metalness:.3,roughness:.4});
S.add(new T.HemisphereLight(0xffe6d0,0x401028,.28));
var key=new T.DirectionalLight(0xfff0d8,.85); key.position.set(2,7,8); S.add(key);
var pk=new T.PointLight(0xff3fa0,1.3,14,1.6), cy=new T.PointLight(0x35c8ff,1.3,14,1.6); S.add(pk,cy);

/* 글자 */
function shapes(ch){ var cs=[], c=null; GL[ch].p.forEach(function(q){ if(q[0]=='M'){ c=new T.Path(); cs.push(c); c.moveTo(q[1],q[2]); } else if(q[0]=='L') c.lineTo(q[1],q[2]); else if(q[0]=='Q') c.quadraticCurveTo(q[1],q[2],q[3],q[4]); else if(q[0]=='C') c.bezierCurveTo(q[1],q[2],q[3],q[4],q[5],q[6]); });
  var P=cs.map(function(p){ return p.getPoints(10); });
  function inside(pt,g){ var r=false; for(var i=0,j=g.length-1;i<g.length;j=i++){ if((g[i].y>pt.y)!==(g[j].y>pt.y)&&pt.x<(g[j].x-g[i].x)*(pt.y-g[i].y)/(g[j].y-g[i].y)+g[i].x) r=!r; } return r; }
  var par=P.map(function(p,i){ var best=-1; P.forEach(function(g,k){ if(k!==i&&inside(p[0],g)&&Math.abs(T.ShapeUtils.area(g))>Math.abs(T.ShapeUtils.area(p))) best=k; }); return best; }), map={}, out=[];
  cs.forEach(function(p,i){ if(par[i]<0){ var h=new T.Shape(); h.curves=p.curves; h.currentPoint=p.currentPoint; map[i]=h; out.push(h); } }); cs.forEach(function(p,i){ if(par[i]>=0&&map[par[i]]) map[par[i]].holes.push(p); }); return out; }
function glyph(ch,size,face,side){ var k=size/1000, sh=shapes(ch), g=new T.Group();
  var a=new T.ExtrudeGeometry(sh,{depth:210,bevelEnabled:true,bevelThickness:34,bevelSize:17,bevelSegments:5,curveSegments:10});
  var b=new T.ExtrudeGeometry(sh,{depth:120,bevelEnabled:true,bevelThickness:20,bevelSize:52,bevelSegments:3,curveSegments:8});
  a.computeBoundingBox(); var B=a.boundingBox, cx=(B.min.x+B.max.x)/2, cyy=(B.min.y+B.max.y)/2;
  var f=new T.Mesh(a,[face,side]); f.position.set(-cx,-cyy,0); var h=new T.Mesh(b,[gold,gold]); h.position.set(-cx,-cyy,-150);
  var inn=new T.Group(); inn.add(f,h); inn.scale.set(k,k,k); g.add(inn); g.userData.w=(B.max.x-B.min.x)*k; return g; }
var c1=DAD?0x0a6cff:0xff0f78, c1e=DAD?0x0050ff:0xff0068;
var face1=new T.MeshPhysicalMaterial({toneMapped:false,color:C(c1),emissive:C(c1e),emissiveIntensity:.5,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.4}), side1=new T.MeshStandardMaterial({envMapIntensity:.5,color:C(0xfff3e2),roughness:.3,metalness:.1,emissive:C(c1),emissiveIntensity:.18});
var face2=new T.MeshPhysicalMaterial({toneMapped:false,color:C(0xffc400),emissive:C(0xffa000),emissiveIntensity:.42,roughness:.22,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.4}), side2=new T.MeshStandardMaterial({envMapIntensity:.5,color:C(0xe0252b),roughness:.3,metalness:.15,emissive:C(0x900010),emissiveIntensity:.3});
var glowT=tex(128,128,function(x,w){ var g=x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.18,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,.12)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,w,w); });
var lpT=tex(1024,1024,function(x,w){ x.fillStyle='#0b0b0f'; x.fillRect(0,0,w,w); x.translate(512,512); for(var r=508;r>196;r-=4.2){ var v=18+Math.random()*30; x.strokeStyle='rgb('+v+','+v+','+(v+5)+')'; x.lineWidth=r%60<5?5:1.8; x.beginPath(); x.arc(0,0,r,0,7); x.stroke(); }
  if(x.createConicGradient){ var g=x.createConicGradient(0,0,0); [0,.5].forEach(function(b){ g.addColorStop(b,'rgba(255,255,255,0)'); g.addColorStop(b+.06,'rgba(255,240,220,.42)'); g.addColorStop(b+.12,'rgba(255,255,255,0)'); g.addColorStop(b+.27,'rgba(255,120,190,0)'); g.addColorStop(b+.33,'rgba(120,210,255,.26)'); g.addColorStop(b+.4,'rgba(255,255,255,0)'); }); x.fillStyle=g; x.beginPath(); x.arc(0,0,506,0,7); x.arc(0,0,196,0,7,true); x.fill(); }
  x.fillStyle=DAD?'#1565c0':'#8e1028'; x.beginPath(); x.arc(0,0,190,0,7); x.fill(); x.strokeStyle='#ffd54a'; x.lineWidth=10; x.beginPath(); x.arc(0,0,176,0,7); x.stroke(); });

var silver=new T.MeshStandardMaterial({color:C(0xe9e4da),roughness:.16,metalness:1,envMapIntensity:1.05});
/* 무대 세트: 진짜 하나, 바닥에 비친 것 하나 */
var bulbG=new T.SphereGeometry(.085,14,10), NB=36, BEAT=.5, RL=2.62;
var ballTiles=(function(){ var a=[],n=15; for(var i=0;i<n;i++){ var th=Math.PI*(i+.5)/n, m=Math.max(4,Math.round(2*n*Math.sin(th))); for(var j=0;j<m;j++) a.push([th,2*Math.PI*j/m]); } return a; })();
function makeSet(ref){ var G=new T.Group(), L=[];
  var row=function(w,size,y,z,f,s){ var gs=w.split('').map(function(c){ return glyph(c,size,f,s); }), gap=size*.1, W=gs.reduce(function(a,g){ return a+g.userData.w; },0)+gap*(gs.length-1), x=-W/2; gs.forEach(function(g){ g.position.set(x+g.userData.w/2,y,z); g.userData.y=y; x+=g.userData.w+gap; G.add(g); L.push(g); }); };
  row(o.word||'엄마',1.92,3.83,.55,face1,side1); row('노래방',1.5,2.03,.95,face2,side2);
  var lp=new T.Group(); lp.position.set(0,3.02,-.55); G.add(lp);
  var disc=new T.Mesh(new T.CylinderGeometry(2.42,2.42,.12,96),[new T.MeshStandardMaterial({color:0x050507,roughness:.3}),new T.MeshStandardMaterial({map:lpT,roughness:.35,metalness:.1,envMapIntensity:.35}),dark]); disc.rotation.x=Math.PI/2; var spin=new T.Group(); spin.add(disc); lp.add(spin);
  lp.add(new T.Mesh(new T.TorusGeometry(RL,.2,18,110),new T.MeshStandardMaterial({color:C(DAD?0x0b2f80:0xa3082c),roughness:.25,metalness:.35,emissive:C(DAD?0x06205c:0x5c0018),emissiveIntensity:.5,envMapIntensity:.45})));
  [RL-.2,RL+.2].forEach(function(r){ lp.add(new T.Mesh(new T.TorusGeometry(r,.05,10,110),gold)); });
  var bm=new T.InstancedMesh(bulbG,new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),NB), M=new T.Matrix4(), hal=[]; 
  for(var i=0;i<NB;i++){ var a=i/NB*Math.PI*2; M.makeTranslation(Math.sin(a)*RL,Math.cos(a)*RL,.2); bm.setMatrixAt(i,M); bm.setColorAt(i,new T.Color(1,1,1)); if(!ref){ var sp=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffb040,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false})); sp.position.set(Math.sin(a)*RL,Math.cos(a)*RL,.3); sp.scale.set(.75,.75,1); lp.add(sp); hal.push(sp); } }
  lp.add(bm);
  /* 미러볼 */
  var ball=new T.Group(); ball.position.set(0,6.72,.1); var core=new T.Mesh(new T.SphereGeometry(.72,32,24),new T.MeshStandardMaterial({color:0x333340,metalness:1,roughness:.4})); ball.add(core);
  var tm=new T.InstancedMesh(new T.BoxGeometry(.135,.135,.03),new T.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:.06,envMapIntensity:2}),ballTiles.length), q=new T.Object3D();
  ballTiles.forEach(function(t,i){ q.position.set(.735*Math.sin(t[0])*Math.sin(t[1]),.735*Math.cos(t[0]),.735*Math.sin(t[0])*Math.cos(t[1])); q.lookAt(q.position.clone().multiplyScalar(2)); q.rotateX((Math.random()-.5)*.13); q.rotateY((Math.random()-.5)*.13); q.updateMatrix(); tm.setMatrixAt(i,q.matrix); var c=[0xffffff,0xffffff,0xffd9ec,0xd9f3ff,0xfff0c0][i%5]; tm.setColorAt(i,C(c)); }); ball.add(tm); G.add(ball);
  if(!ref){ var w=new T.Mesh(new T.CylinderGeometry(.025,.025,4,8),chrome); w.position.set(0,9.4,.1); G.add(w); var cap=new T.Mesh(new T.CylinderGeometry(.13,.16,.14,20),gold); cap.position.set(0,7.48,.1); G.add(cap); }
  /* 옛날 마이크 */
  var mics=[-1,1].map(function(s){ var m=new T.Group(), hd=new T.Group();
    var a=.34,bb=.52,c=.27,n=2.7, P=function(v,e){ return (v<0?-1:1)*Math.pow(Math.abs(v),e); };
    function loop(ax,v,rad,mt){ var k=Math.pow(1-Math.pow(Math.abs(v),n),1/n), pt=[]; for(var i=0;i<40;i++){ var u=i/40*Math.PI*2, p=P(Math.cos(u),2/n)*k, q=P(Math.sin(u),2/n)*k; pt.push(ax==='x'?new T.Vector3(v*a,p*bb,q*c):new T.Vector3(p*a,v*bb,q*c)); } var r=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt,true),64,rad,7,true),mt); hd.add(r); }
    var cg=new T.SphereGeometry(1,36,28), cpv=cg.attributes.position; for(var i=0;i<cpv.count;i++){ var x=cpv.getX(i),y=cpv.getY(i),z=cpv.getZ(i), l=Math.pow(Math.pow(Math.abs(x),n)+Math.pow(Math.abs(y),n)+Math.pow(Math.abs(z),n),-1/n)*.95; cpv.setXYZ(i,x*l*a,y*l*bb,z*l*c); } cg.computeVertexNormals();
    hd.add(new T.Mesh(cg,new T.MeshStandardMaterial({color:0x08080b,roughness:.7,metalness:.3,envMapIntensity:.3})));
    [-.78,-.52,-.26,0,.26,.52,.78].forEach(function(v){ loop('x',v,.021,silver); });
    [-.2,.2].forEach(function(v){ loop('y',v,.024,silver); }); loop('y',0,.05,silver); loop('y',-.86,.045,silver); loop('x',0,.034,silver);
    var bd=new T.Mesh(new T.BoxGeometry(.2,.1,.04),gold); bd.position.set(0,0,c+.045); hd.add(bd);
    hd.position.y=2.02; hd.rotation.x=-.2; m.add(hd);
    var nk=new T.Mesh(new T.CylinderGeometry(.075,.055,.26,20),silver); nk.position.y=1.42; m.add(nk); var st=new T.Mesh(new T.CylinderGeometry(.035,.035,1.25,12),chrome); st.position.y=.66; m.add(st);
    var bs=new T.Mesh(new T.CylinderGeometry(.3,.4,.1,40),silver); bs.position.y=.06; m.add(bs); m.position.set(s*2.12,0,1.9); m.userData.s=s; m.userData.hd=hd; G.add(m); return m; });
  S.add(G); return {G:G,L:L,spin:spin,bm:bm,hal:hal,ball:ball,mics:mics}; }
var A=makeSet(false), B=makeSet(true); B.G.scale.y=-1;

/* 불 들어오는 디스코 바닥 */
var FX=21,FZ=17,fl=new T.InstancedMesh(new T.PlaneGeometry(.94,.94),new T.MeshBasicMaterial({transparent:true,opacity:.8,map:tex(128,128,function(x){ var g=x.createRadialGradient(64,64,4,64,64,88); g.addColorStop(0,'#fff'); g.addColorStop(.6,'#b9b9b9'); g.addColorStop(1,'#5a5a5a'); x.fillStyle=g; x.fillRect(0,0,128,128); })}),FX*FZ), fc=[], pal=(DAD?[0x1e6bff,0x18b0e8,0xffa21a,0x4a2ce0,0x0d46b8]:[0xff2470,0xffa21a,0xc2184f,0x7a1fd0,0xff5a2c]).map(C);
(function(){ var q=new T.Object3D(),i=0; for(var z=0;z<FZ;z++) for(var x=0;x<FX;x++){ q.position.set(x-(FX-1)/2,.002,11.2-z); q.rotation.x=-Math.PI/2; q.updateMatrix(); fl.setMatrixAt(i,q.matrix); fc.push({x:x,z:z,r:Math.random()}); fl.setColorAt(i,pal[0]); i++; } fl.renderOrder=2; S.add(fl); })();
var fr=new T.Mesh(new T.PlaneGeometry(60,50),new T.MeshBasicMaterial({color:C(0x1a0610),transparent:true,opacity:.6})); fr.rotation.x=-Math.PI/2; fr.position.y=-.01; fr.renderOrder=1; S.add(fr);
/* 벨벳 커튼 */
(function(){ function cur(x0,w,z,amp,h){ var g=new T.PlaneGeometry(w,h,Math.round(w*12),1), p=g.attributes.position; for(var i=0;i<p.count;i++){ var x=p.getX(i); p.setZ(i,Math.sin(x*4.2)*amp+Math.sin(x*9.1+1)*amp*.25); } g.computeVertexNormals(); var m=new T.Mesh(g,new T.MeshStandardMaterial({color:C(DAD?0x123a8c:0xa30d2c),roughness:.62,metalness:.05,side:T.DoubleSide,envMapIntensity:.12})); m.position.set(x0,h/2-.02,z); S.add(m); return m; }
  cur(0,34,-5.3,.2,13);
  [-1,1].forEach(function(sd){ var g=new T.PlaneGeometry(1,1,90,60), p=g.attributes.position; for(var i=0;i<p.count;i++){ var u=p.getX(i)+.5, v=p.getY(i)+.5, y=v*12, d=(y-3.3), pin=d<0?1-.62*Math.exp(-d*d/1.1):1-.62*Math.exp(-d*d/7), w=5.2*pin, x=6.9+2.6*(1-pin)*1.6+u*w; p.setXYZ(i,sd*x,y,Math.sin(u*46)*.17*(.55+.45*pin)+Math.sin(u*19+1)*.09); } g.computeVertexNormals(); var m=new T.Mesh(g,new T.MeshStandardMaterial({color:C(DAD?0x0f3580:0x8f0a26),roughness:.5,metalness:.08,side:T.DoubleSide,envMapIntensity:.22})); m.position.z=-3.1; S.add(m);
    var tr=new T.Mesh(new T.CylinderGeometry(1.06,1.06,.3,40,1,true,-Math.PI/2,Math.PI),new T.MeshStandardMaterial({color:C(0xe0a030),roughness:.35,metalness:.7,side:T.DoubleSide,envMapIntensity:.6})); tr.scale.z=.42; tr.rotation.z=sd*.14; tr.position.set(sd*10.47,3.3,-3.05); S.add(tr); }); })();
/* 조명 빛줄기 */
var bmT=tex(128,256,function(x,w,h){ var im=x.createImageData(w,h); for(var j=0;j<h;j++) for(var i=0;i<w;i++){ var v=j/h, hw=.06+.42*v, u=Math.abs(i/w-.5)/hw, k=Math.max(0,1-u*u), al=k*k*Math.pow(1-v,1.3)*Math.min(1,v*14); var p=(j*w+i)*4; im.data[p]=im.data[p+1]=im.data[p+2]=255; im.data[p+3]=al*255; } x.putImageData(im,0,0); });
var beams=[[-5.2,DAD?0xbcd4ff:0xffd9a8],[-2.4,DAD?0x9fc0ff:0xffb0c8],[2.4,DAD?0x9fc0ff:0xffb0c8],[5.2,DAD?0xbcd4ff:0xffd9a8]].map(function(b,i){ var g=new T.PlaneGeometry(4.6,11); g.translate(0,-5.5,0); var m=new T.Mesh(g,new T.MeshBasicMaterial({map:bmT,color:C(b[1]),transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false})); m.position.set(b[0],9.6,-2.4); m.userData.i=i; m.renderOrder=3; S.add(m); return m; });
/* 미러볼 빛 점 */
var ND=90, dm=new T.InstancedMesh(new T.PlaneGeometry(.34,.34),new T.MeshBasicMaterial({map:glowT,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false,fog:false}),ND), dd=[]; for(var i=0;i<ND;i++){ dd.push([Math.random()*Math.PI*2,(Math.random()-.55)*1.5]); dm.setColorAt(i,C([0xffffff,0xffe9c4,0xffd98a][i%3])); } dm.frustumCulled=false; dm.renderOrder=4; S.add(dm);
/* 떠다니는 음표 */
var ngold=new T.MeshStandardMaterial({color:C(0xffb92e),roughness:.42,metalness:.55,emissive:C(0xb86a00),emissiveIntensity:.35,envMapIntensity:.45});
var notes=(function(){ function head(sh,x,y){ sh.absellipse(x,y,.17,.12,0,Math.PI*2,false,.42); return sh; } var ex={depth:.05,bevelEnabled:true,bevelThickness:.025,bevelSize:.018,bevelSegments:4,curveSegments:22}, a=[];
  function geo(dbl){ var L=[head(new T.Shape(),0,0)], st=function(x,y0,y1){ var q=new T.Shape(); q.moveTo(x,y0); q.lineTo(x+.035,y0); q.lineTo(x+.035,y1); q.lineTo(x,y1); return q; }; if(dbl){ L.push(head(new T.Shape(),.56,.1),st(.125,.03,.84),st(.685,.13,.94)); var b=new T.Shape(); b.moveTo(.125,.72); b.lineTo(.72,.82); b.lineTo(.72,.96); b.lineTo(.125,.86); L.push(b); } else { L.push(st(.125,.03,.92)); var f=new T.Shape(); f.moveTo(.14,.92); f.bezierCurveTo(.17,.7,.46,.64,.36,.3); f.bezierCurveTo(.4,.52,.22,.58,.14,.62); L.push(f); } return new T.ExtrudeGeometry(L,ex); }
  var G1=geo(0),G2=geo(1); [[-3.6,-1.2],[3.5,-.8],[-5.4,-2.2],[5.6,-2],[-2.9,-2.6],[3.0,-2.8]].forEach(function(v,i){ var g=new T.Group(), h=new T.Mesh(i%2?G2:G1,ngold); h.position.x=i%2?-.32:-.1; g.add(h); g.userData={p:i*.171%1,x:v[0],z:v[1],v:.036+i*.003}; S.add(g); a.push(g); }); return a; })();

var W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),mx=0,my=0,tx=0,ty=0,base=new T.Vector3(),look=new T.Vector3();
function size(){ var w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight; if(w===W&&h===H) return; W=w;H=h; R.setPixelRatio(dpr); R.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); var t=Math.tan(cam.fov*Math.PI/360), top=7.75, bot=-1.75, dv=(top-bot)/2/t, dh=(3.05)/(t*cam.aspect)+.4, d=Math.max(dv,dh); var vis=d*t; look.set(0,Math.min(3.0,top-vis+(vis-(top-bot)/2)*.55),0); if(dh>dv) look.y=3.0-(d*t-(top-bot)/2)*.12; base.set(0,look.y+.35,d); S.fog.near=d+2; S.fog.far=d+15; }
host.addEventListener('pointermove',function(e){ tx=(e.clientX/W-.5)*2; ty=(e.clientY/H-.5)*2; });
var cc=new T.Color(), q=new T.Object3D(), ON=C(0xfff2b8).multiplyScalar(1.5), OFF=C(0x8a4a10);
function step(t){ var bt=t/BEAT, b=Math.floor(bt), f=bt-b, hit=Math.pow(1-f,2.2);
  [A,B].forEach(function(s){ s.L.forEach(function(g,i){ var k=(bt-i*.5)%4; if(k<0) k+=4; var j=k<1?Math.sin(k*Math.PI):0; g.position.y=g.userData.y+j*.3; g.rotation.z=Math.sin(t*2.1+i*1.3)*.035+(k<1?Math.sin(k*Math.PI*2)*.07:0); g.rotation.y=Math.sin(t*1.25+i*.55)*.2; var sq=1+(k>=1&&k<1.35?-Math.sin((k-1)/.35*Math.PI)*.07:0); g.scale.set(2-sq,sq,1); });
    s.spin.rotation.z=-t*2.1; s.ball.rotation.y=t*.7; s.mics.forEach(function(m){ m.rotation.z=Math.sin(t*Math.PI/BEAT/2+(m.userData.s>0?Math.PI:0))*.11; m.rotation.y=-m.userData.s*.45+Math.sin(t*1.7)*.25; });
    for(var i=0;i<NB;i++) s.bm.setColorAt(i,(i+b)%3===0?ON:OFF); s.bm.instanceColor.needsUpdate=true; });
  A.hal.forEach(function(h,i){ var on=(i+b)%3===0; h.material.opacity=on?.95:.14; });
  face1.emissiveIntensity=.1+hit*.4; face2.emissiveIntensity=.06+hit*.34;
  for(var i=0;i<fc.length;i++){ var c=fc[i], m=(c.x*3+c.z*5+b*2+Math.floor(c.r*3))%5, r=Math.hypot(c.x-10,c.z-9), w=.5+.9*Math.max(0,Math.sin(r*1.1-t*5))*(.6+hit*.6); var pi=(c.x+c.z+Math.floor(b/2))%pal.length; cc.copy(pal[pi<0?pi+pal.length:pi]).multiplyScalar(m<2?w+.35:w*.55); fl.setColorAt(i,cc); } fl.instanceColor.needsUpdate=true;
  beams.forEach(function(m,i){ m.rotation.z=(i<2?1:-1)*(.24+Math.sin(t*1.1+i*1.7)*.34); m.rotation.x=.16+Math.sin(t*.8+i)*.12; m.material.opacity=.26+hit*.12; });
  for(i=0;i<ND;i++){ var a=dd[i][0]+t*.35, e=dd[i][1], x=Math.sin(a), zz=Math.cos(a); if(zz<0){ var k=4.4/-zz; q.position.set(x*k,6.7+e*k*1.1,-4.3); q.rotation.set(0,0,0); q.scale.setScalar(Math.abs(x*k)<13?1+.25*Math.abs(x*k)/3:0); } else q.scale.setScalar(0); if(q.position.y<.2) q.scale.setScalar(0); q.updateMatrix(); dm.setMatrixAt(i,q.matrix); } dm.instanceMatrix.needsUpdate=true;
  notes.forEach(function(n,i){ var u=n.userData, p=(u.p+t*u.v)%1; n.position.set(u.x+Math.sin(t*1.3+i)*.3,p*9-.4,u.z); n.rotation.y=Math.sin(t*.9+i)*.7; n.rotation.z=Math.sin(t*1.3+i)*.14; n.scale.setScalar(Math.min(1,p*8,(1-p)*8)*1.05+.001); });
  pk.position.set(-3.5+Math.sin(t)*1.6,4.5,4); cy.position.set(3.5+Math.cos(t*.9)*1.6,3.5,4);
  mx+=(tx-mx)*.05; my+=(ty-my)*.05; cam.position.set(base.x+Math.sin(t*.45)*1.15+mx*1.2,base.y+Math.sin(t*.6)*.22-my*.5,base.z-hit*.06); cam.lookAt(look); }
var last=0,t0=0,acc=0,n=0,lv=0,on=false;
function draw(t){ size(); step(t); R.render(S,cam); }
function loop(ts){ if(host.classList.contains('hide')||document.hidden){ on=false; return; } requestAnimationFrame(loop); var d=Math.max(0,ts-last); last=ts; if(d<500){ t0+=Math.min(d,60)/1000; acc+=d; n++; if(n===40){ var a=acc/n; if(a>30&&lv<4){ lv++; if(lv===2) B.G.visible=false; dpr=Math.max(.7,dpr*.78); W=0; } n=0; acc=0; } } draw(t0); }
function start(){ if(!on&&!window.SP3HOLD){ on=true; last=performance.now(); requestAnimationFrame(loop); } }
try{ host.insertBefore(cv,host.firstChild); draw(1.2); }catch(e){ if(cv.parentNode) cv.parentNode.removeChild(cv); return; }
cv.addEventListener('webglcontextlost',function(e){ e.preventDefault(); host.classList.remove('d3'); });
host.classList.add('d3'); host.classList.remove('w3'); start();
new MutationObserver(start).observe(host,{attributes:true,attributeFilter:['class']}); document.addEventListener('visibilitychange',start);
window.__sp3={draw:draw,info:function(){ return {fps:n?1000/(acc/n):0,lv:lv,dpr:dpr,tri:R.info.render.triangles,calls:R.info.render.calls}; }};
})();
