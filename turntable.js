/* Vinyl Lounge 황금 턴테이블 (three.js r128) — 단위: cm, 상판 윗면 y=0 */
(function(){
  var box = document.getElementById('ttBox'), cv = document.getElementById('tt3c');
  if (!box || !cv || !window.THREE) return;
  var T = THREE, R, PI = Math.PI, MOB = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  try { R = new T.WebGLRenderer({canvas:cv, antialias:true, alpha:true, powerPreference:'high-performance'}); } catch (e) { return; }
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;   // 그림자는 톤암이 움직일 때만 다시 그림
  var AN = Math.min(16, R.capabilities.getMaxAnisotropy()), TX = MOB ? 1024 : 2048;
  var S = new T.Scene(), C = new T.PerspectiveCamera(30, 1.2, 0.4, 400);

  /* ---- 금속에 비칠 방(조명판) ---- */
  (function(){
    var E = new T.Scene();
    function pl(w, h, x, y, z, col, k){ var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(k), side:T.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); E.add(m); }
    E.add(new T.Mesh(new T.SphereGeometry(60, 32, 16), new T.MeshBasicMaterial({color:0x4a2f1c, side:T.BackSide})));
    pl(26, 12, -8, 34, -14, 0xfff0d8, 7); pl(9, 34, -38, 14, 6, 0xffe2b4, 4.5); pl(7, 30, 38, 14, -4, 0xffd9a0, 4);
    pl(44, 5, 0, 16, -40, 0xffe9c8, 3.2); pl(30, 8, 6, 22, 38, 0xfff2e0, 2.2); pl(120, 120, 0, -30, 0, 0x5a3416, 1);
    for (var i = 0; i < 9; i++) pl(3, 3, Math.cos(i * 0.7) * 42, 6 + (i % 3) * 6, Math.sin(i * 0.7) * 42, i % 2 ? 0xffb45e : 0xff7a5a, 4);
    var P = new T.PMREMGenerator(R); S.environment = P.fromScene(E, 0.015).texture; P.dispose();
  })();

  /* ---- 조명 ---- */
  S.add(new T.AmbientLight(0xffe8d0, 0.12));
  var key = new T.DirectionalLight(0xfff0d8, 1.5); key.position.set(-20, 46, 14); key.castShadow = true;
  key.shadow.mapSize.set(MOB ? 1024 : 2048, MOB ? 1024 : 2048); var sc = key.shadow.camera; sc.left = -32; sc.right = 32; sc.top = 30; sc.bottom = -30; sc.near = 10; sc.far = 90; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.04; key.shadow.radius = 3; S.add(key);
  var rim = new T.DirectionalLight(0xffc27a, 0.5); rim.position.set(26, 18, -26); S.add(rim);

  /* ---- 재료 ---- */
  function lin(c){ return new T.Color(c).convertSRGBToLinear(); }
  function std(c, r, m, o){ var p = {color:m > 0.9 ? new T.Color(c) : lin(c), roughness:r, metalness:m}; for (var k in (o || {})) p[k] = o[k]; return new T.MeshStandardMaterial(p); }
  var GOLD = std(0xffc24c, 0.15, 1), GOLDS = std(0xf2b34a, 0.34, 1), GOLDD = std(0xb87a26, 0.38, 1), ROSE = std(0xf0a578, 0.2, 1), STEEL = std(0xf4f1ea, 0.14, 1);
  var LACQ = new T.MeshPhysicalMaterial({color:lin(0x4a0a1a), roughness:0.3, metalness:0.1, clearcoat:1, clearcoatRoughness:0.04}), BLACK = std(0x0c0b0b, 0.45, 0.2);
  var G = new T.Group(); S.add(G);
  function add(par, geo, mat, x, y, z, rx, ry, rz){ var m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.rotation.set(rx || 0, ry || 0, rz || 0); m.castShadow = m.receiveShadow = true; par.add(m); return m; }
  function cyl(a, b, h, n){ return new T.CylinderGeometry(a, b, h, n || 64); }
  function lathe(pts, n){ return new T.LatheGeometry(pts.map(function(p){ return new T.Vector2(p[0], p[1]); }), n || 96); }
  function rrect(w, d, r){ var s = new T.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.lineTo(x + w, y + d - r); s.absarc(x + w - r, y + d - r, r, 0, PI / 2); s.lineTo(x + r, y + d); s.absarc(x + r, y + d - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5); return s; }
  function slab(w, d, r, h, bev, mat, y){ var g = new T.ExtrudeGeometry(rrect(w - bev * 2, d - bev * 2, r), {depth:h - bev * 2, bevelEnabled:true, bevelThickness:bev, bevelSize:bev, bevelSegments:5, curveSegments:20}); return add(G, g, mat, 0, y + bev, 0, -PI / 2); }
  function canvas(w, h){ var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function tex(c, srgb){ var t = new T.CanvasTexture(c); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = AN; return t; }
  var SERIF = '"Nanum Myeongjo","Batang","AppleMyungjo","Noto Serif KR","Noto Serif CJK KR",serif';

  /* ---- 몸체 ---- */
  var W = 47, D = 37, OX = -5.2, OZ = 0.2;          // OX,OZ = 판 가운데
  slab(W, D, 2.2, 1.5, 0.35, GOLD, -1.5); slab(W - 1, D - 1, 1.9, 3.0, 0.15, LACQ, -4.4); slab(W, D, 2.2, 1.1, 0.35, GOLD, -5.4);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(q){
    add(G, lathe([[0, 0], [2.0, 0], [2.3, 0.25], [2.3, 0.6], [1.7, 0.9], [1.5, 1.3], [2.0, 1.7], [2.2, 2.1], [0, 2.1]], 48), GOLD, q[0] * (W / 2 - 4.2), -7.4, q[1] * (D / 2 - 4.2));
  });
  // 상판 무늬 (금판에 새긴 선 + 자주색 옻칠)
  (function(){
    var k = TX / 46, c = canvas(TX, Math.round(36 * k)), x = c.getContext('2d'), rc = canvas(c.width, c.height), y = rc.getContext('2d');
    function P(X, Z){ return [(X + 23) * k, (Z + 18) * k]; }
    x.fillStyle = '#eaaa42'; x.fillRect(0, 0, c.width, c.height); y.fillStyle = '#5c5c5c'; y.fillRect(0, 0, c.width, c.height);
    for (var i = 0; i < c.height; i += 1) { var v = Math.random(); x.fillStyle = v > 0.5 ? 'rgba(255,235,180,' + (v - 0.5) * 0.1 + ')' : 'rgba(90,45,0,' + v * 0.12 + ')'; x.fillRect(0, i, c.width, 1); }
    function rr(g, a, r){ var q = P(-23 + a, -18 + a), w = (46 - 2 * a) * k, h = (36 - 2 * a) * k; r *= k; g.beginPath(); g.moveTo(q[0] + r, q[1]); g.arcTo(q[0] + w, q[1], q[0] + w, q[1] + h, r); g.arcTo(q[0] + w, q[1] + h, q[0], q[1] + h, r); g.arcTo(q[0], q[1] + h, q[0], q[1], r); g.arcTo(q[0], q[1], q[0] + w, q[1], r); g.closePath(); }
    rr(x, 1.5, 1.4); x.fillStyle = '#23060d'; x.fill(); rr(y, 1.5, 1.4); y.fillStyle = '#262626'; y.fill();
    var gold = '#f0b850'; x.strokeStyle = gold; x.fillStyle = gold;
    rr(x, 2.0, 1.1); x.lineWidth = 0.1 * k; x.stroke(); rr(x, 2.35, 0.9); x.lineWidth = 0.22 * k; x.stroke();
    function arc(cx, cz, r, a, b, w){ var q = P(cx, cz); x.lineWidth = w * k; x.beginPath(); x.arc(q[0], q[1], r * k, a, b); x.stroke(); }
    // 모서리 부채꼴 장식
    [[-20.4, -15.4, 0], [20.4, -15.4, 1]].forEach(function(f){
      var a = f[2] * PI / 2; for (var r = 0.8; r < 4.4; r += 0.6) arc(f[0], f[1], r, a, a + PI / 2, r > 3.7 ? 0.14 : 0.06);
      for (var j = 0; j <= 8; j++) { var t = a + j * PI / 16, p = P(f[0] + Math.cos(t) * 0.8, f[1] + Math.sin(t) * 0.8), q = P(f[0] + Math.cos(t) * 4.4, f[1] + Math.sin(t) * 4.4); x.lineWidth = 0.05 * k; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
    });
    // 판 둘레 햇살 무늬
    arc(OX, OZ, 16.35, 0, 7, 0.12); arc(OX, OZ, 17.0, 0, 7, 0.05);
    for (var n = 0; n < 144; n++) { var u = n * PI / 72, p1 = P(OX + Math.cos(u) * 16.45, OZ + Math.sin(u) * 16.45), p2 = P(OX + Math.cos(u) * 16.95, OZ + Math.sin(u) * 16.95); x.lineWidth = 0.05 * k; x.beginPath(); x.moveTo(p1[0], p1[1]); x.lineTo(p2[0], p2[1]); x.stroke(); }
    arc(12.3, -12.2, 4.35, 0, 7, 0.12);
    // 글자
    function tx(s, X, Z, h, st){ var q = P(X, Z); x.font = (st || 'bold ') + h * k + 'px ' + SERIF; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, q[0], q[1]); }
    tx('33', 15.0, 15.2, 0.8); tx('45', 17.6, 15.2, 0.8); tx('START · STOP', -18.4, 15.25, 0.55); tx('PITCH', 19.0, 0.3, 0.6);
    for (n = -4; n <= 4; n++) { var z = 5.6 + n * 0.95, a1 = P(20.0, z), a2 = P(n % 4 ? 20.35 : 20.6, z); x.lineWidth = 0.05 * k; x.beginPath(); x.moveTo(a1[0], a1[1]); x.lineTo(a2[0], a2[1]); x.stroke(); }
    var g = new T.ShapeGeometry(rrect(45.9, 35.9, 1.9), 20), uv = g.attributes.uv, ps = g.attributes.position;
    for (n = 0; n < uv.count; n++) uv.setXY(n, (ps.getX(n) + 23) / 46, (ps.getY(n) + 18) / 36);
    // 금색 = 금속, 자주색 = 옻칠 : 금속 지도는 색에서 뽑음
    var im = x.getImageData(0, 0, c.width, c.height).data, md = y.getImageData(0, 0, c.width, c.height), o = md.data;
    for (n = 0; n < o.length; n += 4) { var met = Math.max(0, Math.min(1, (im[n] - 40) / 150)); o[n] = 0; o[n + 1] = 45 + met * 30; o[n + 2] = met * 255; }
    y.putImageData(md, 0, 0); var mt = tex(rc);
    var m = new T.MeshPhysicalMaterial({map:tex(c, 1), roughness:1, metalness:1, roughnessMap:mt, metalnessMap:mt, clearcoat:0.8, clearcoatRoughness:0.06});
    var top = add(G, g, m, 0, 0.012, 0, -PI / 2); top.castShadow = false;
  })();
  var VLOGO = 'M26 12H66L92 -72H56L46 -21L36 -72H0ZM95.2 -37 122.7 -35V-53H95.2ZM95.2 12H122.7V-33H95.2ZM127.9 12H155.4V-53H127.9ZM156.4 -48.3 158.4 -26.3C162.3 -28.4 164.5 -29.2 166.3 -29.2C169 -29.2 169.9 -28.1 169.9 -24.7V12H197.4V-30.8C197.4 -47.9 191.9 -55 177.6 -55C170.6 -55 161.5 -52.1 156.4 -48.3ZM200.6 -53 225.4 12.3 218.1 30H245.6L276.1 -53H246.1L238.4 -16.5L230.6 -53ZM279.3 12H306.8V-72H279.3ZM405.2 -17H367.2V-72H333.2V12H405.2ZM448.4 14C471.9 14 487.4 0.2 487.4 -20.5C487.4 -41.2 471.9 -55 448.4 -55C425.5 -55 410.2 -41.9 409.4 -22.1L437.5 -20.1C437.6 -27 442.2 -31 448.4 -31C455.1 -31 459.4 -26.8 459.4 -20.6C459.4 -14.4 455.1 -10 448.4 -10C442.2 -10 438.1 -13.7 437.5 -19.1H409.4C410.1 0.8 425.4 14 448.4 14ZM561.1 -53H533.6V12H561.1ZM491.6 -10.2C491.6 6.9 497.1 14 511.4 14C518.4 14 527.5 11.1 532.6 7.3L530.6 -14.7C526.7 -12.6 524.5 -11.8 522.7 -11.8C520 -11.8 519.1 -12.9 519.1 -16.3V-53H491.6ZM566.3 12H593.8V-53H566.3ZM594.8 -48.3 596.8 -26.3C600.7 -28.4 602.9 -29.2 604.7 -29.2C607.4 -29.2 608.3 -28.1 608.3 -24.7V12H635.8V-30.8C635.8 -47.9 630.3 -55 616 -55C609 -55 599.9 -52.1 594.8 -48.3ZM693.5 -53V-30.5C693.5 -22.4 689.4 -18.7 680.7 -18.7C672.5 -18.7 668 -21.2 668 -25.7C668 -30.9 673.8 -33.9 683.8 -33.9H689.5L692.5 -53.1C684.4 -54.6 680.8 -55 673.7 -55C652.5 -55 640 -44.1 640 -25.8C640 -7.5 652.7 4.8 671.7 4.8C681.2 4.8 688.8 2.4 693.5 -2.1V0.4C693.5 5.8 686.9 9 675.6 9C666.8 9 660.6 7.9 651.3 4.8L648.3 25.3C657 29.1 669.9 31 684.4 31C709.9 31 721 20.1 721 -5V-53ZM754.2 -15.1H801.2V-20.4C801.2 -43 788.4 -55 764.2 -55C740.7 -55 725.2 -41.3 725.2 -20.6C725.2 1.2 739.6 14 764.2 14C778.7 14 789.9 11.2 798.7 5.2L793.7 -13.1C780.2 -9.8 773.4 -8.9 765.7 -8.9C758.8 -8.9 754.2 -11.2 754.2 -15.1ZM754.5 -27.3C754.5 -31 759.2 -33.5 764.7 -33.5C770.2 -33.5 774.9 -31 774.9 -27.3Z';   // Vinyl Lounge 글자 모양(Partial Sans KR 윤곽, 가로 804 · 기준선 y=0)
  // 앞면 이름판
  (function(){
    function plate(px, w, X, paint){ var c = canvas(px, 160), x = c.getContext('2d'), t = tex(c, 1); function go(){ x.clearRect(0, 0, px, 160); x.fillStyle = '#ffd27a'; x.textBaseline = 'middle'; paint(x); t.needsUpdate = true; } go();
      add(G, new T.PlaneGeometry(w, w * 160 / px), new T.MeshStandardMaterial({map:t, transparent:true, roughness:0.25, metalness:0.9, emissive:0xffc060, emissiveMap:t, emissiveIntensity:0.75}), X, -2.95, (D - 1) / 2 + 0.03).castShadow = false; return go; }
    plate(1024, 14.5, 0, function(x){ x.save(); x.translate(512 - 804 * .31, 100); x.scale(.62, .62); x.fill(new Path2D(VLOGO)); x.restore();
      x.fillRect(40, 78, 190, 4); x.fillRect(794, 78, 190, 4); [235, 789].forEach(function(p){ x.save(); x.translate(p, 80); x.rotate(PI / 4); x.fillRect(-9, -9, 18, 18); x.restore(); }); });
    var mk = plate(640, 9.06, 16.1, function(x){ x.font = '104px "Grand Hotel","Segoe Script","Brush Script MT",cursive'; x.textAlign = 'right'; x.fillText('Made by Mook', 630, 84); });   // 오른쪽 끝, 똑바로 선 필기체
    try { document.fonts.load('104px "Grand Hotel"', 'Made by Mook').then(mk).catch(function(){}); } catch (e) {}
  })();

  /* ---- 플래터 ---- */
  var PL = new T.Group(); PL.position.set(OX, 0, OZ); G.add(PL);
  add(G, cyl(13, 13.4, 0.3), BLACK, OX, 0.15, OZ);
  add(PL, lathe([[0, 0.3], [14.9, 0.3], [15.5, 0.5], [15.75, 0.65], [15.75, 2.0], [15.6, 2.25], [15.3, 2.35], [0, 2.35]], 160), GOLD);
  (function(){ // 둘레 스트로보 점
    var n = 150, g = new T.SphereGeometry(0.115, 8, 6), im = new T.InstancedMesh(g, STEEL, n * 3), o = new T.Object3D(), i = 0;
    for (var r = 0; r < 3; r++) for (var a = 0; a < n; a++) { var t = (a + (r % 2) * 0.5) / n * 2 * PI; o.position.set(Math.cos(t) * 15.74, 0.95 + r * 0.4, Math.sin(t) * 15.74); o.updateMatrix(); im.setMatrixAt(i++, o.matrix); }
    PL.add(im);
  })();
  add(PL, cyl(15.2, 15.2, 0.14, 128), std(0x3a0a14, 0.95, 0), 0, 2.42, 0);

  /* ---- LP판 ---- */
  var LPY = 2.72, REC = new T.Group(); PL.add(REC);
  var vin = new T.MeshPhysicalMaterial({color:lin(0x0b0b0c), roughness:0.5, metalness:0, clearcoat:0.25, clearcoatRoughness:0.3, envMapIntensity:0.28});
  vin.onBeforeCompile = function(s){
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vWp; varying vec3 vC;').replace('#include <project_vertex>', '#include <project_vertex>\nvO = position; vWp = (modelMatrix * vec4(position, 1.0)).xyz; vC = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vWp; varying vec3 vC;\n' +
      'float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }\n' +
      'float gap(float r){ float g = 0.0; g = max(g, 1.0 - smoothstep(0.03, 0.07, abs(r - 12.35))); g = max(g, 1.0 - smoothstep(0.03, 0.07, abs(r - 10.2))); g = max(g, 1.0 - smoothstep(0.03, 0.07, abs(r - 8.3))); g = max(g, smoothstep(14.65, 14.7, r)); g = max(g, 1.0 - smoothstep(6.0, 6.08, r)); return g; }')
      .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', [
      'float r = length(vO.xz), an = atan(vO.z, vO.x), gp = gap(r), fw = fwidth(r);',
      'vec3 rad = normalize(vec3(vWp.x - vC.x, 0.0, vWp.z - vC.z)), tan3 = vec3(-rad.z, 0.0, rad.x), V = normalize(cameraPosition - vWp);',
      // 소리골: 멀리서는 가는 결, 가까이서는 진짜 골
      'float loud = 0.75 + 0.25 * sin(r * 9.0 + h1(floor(r * 3.0)) * 6.0) * sin(an * 3.0 + r * 1.7) + 0.16 * sin(an * 11.0 + r * 5.0);',
      'float band = 0.8 + 0.35 * h1(floor(r * 14.0)); band = mix(band, 0.95, smoothstep(0.02, 0.09, fw));',
      'float ph = r * 6.28318 / 0.05 + 0.5 * sin(an * 260.0) * sin(an * 37.0 + r * 4.0); float cl = (1.0 - smoothstep(0.006, 0.028, fw)) * (1.0 - gp); float sl = cos(ph) * cl;',
      'vec3 N = normalize(vec3(0.0, 1.0, 0.0) + rad * sl * 0.55);',
      'vec3 acc = vec3(0.0); vec3 L; float th, sp;',
      '#define STREAK(DIR, COL, PW) L = normalize(DIR); { vec3 H = normalize(L + V); th = dot(tan3, H); sp = pow(max(0.0, 1.0 - th * th), PW); float rl = dot(H, N); acc += COL * sp * (0.25 + 0.75 * smoothstep(0.2, 1.0, rl)); }',
      'STREAK(vec3(-20.0, 46.0, 14.0), vec3(1.0, 0.9, 0.74), 260.0)', 'STREAK(vec3(26.0, 18.0, -26.0), vec3(0.95, 0.62, 0.34) * 0.8, 420.0)', 'STREAK(vec3(-8.0, 34.0, -30.0), vec3(1.0, 0.93, 0.84) * 0.7, 150.0)',
      'vec3 rb = 0.5 + 0.5 * cos(6.28318 * (r * 0.35 + dot(V, rad) * 1.6 + vec3(0.0, 0.33, 0.67)));',
      'acc *= mix(vec3(1.0), rb * 1.5, 0.16); float sm = getShadowMask();',
      'vec3 vc = outgoingLight * mix(0.75, 1.0, gp) + acc * (0.30 * loud * band * (1.0 - 0.8 * gp)) * mix(0.35, 1.0, sm);',
      'vc *= 1.0 - 0.45 * cl * (0.5 - 0.5 * cos(ph * 1.0 + 1.57));',
      'gl_FragColor = vec4( vc, diffuseColor.a );'].join('\n'));
  };
  vin.extensions = {derivatives:true};
  add(REC, lathe([[0, 2.5], [14.9, 2.5], [15.05, 2.56], [15.08, 2.62], [15.02, 2.69], [14.85, 2.725], [14.7, LPY], [5.3, LPY], [5.2, LPY + 0.02], [0, LPY + 0.02]], 192), vin);
  var lc = canvas(1024, 1024), lt = tex(lc, 1);
  function label(t, a){
    var x = lc.getContext('2d'), g = x.createRadialGradient(400, 360, 40, 512, 512, 520); g.addColorStop(0, '#8d1a30'); g.addColorStop(1, '#4e0a19'); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    x.strokeStyle = x.fillStyle = '#f2c469'; [500, 486, 200].forEach(function(r, i){ x.lineWidth = i ? 3 : 12; x.beginPath(); x.arc(512, 512, r, 0, 7); x.stroke(); });
    for (var i = 0; i < 72; i++) { var u = i * PI / 36; x.lineWidth = 3; x.beginPath(); x.moveTo(512 + Math.cos(u) * 455, 512 + Math.sin(u) * 455); x.lineTo(512 + Math.cos(u) * 478, 512 + Math.sin(u) * 478); x.stroke(); }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    function f(s, y, px, w, st){ do { x.font = (st || 'bold ') + px + 'px ' + SERIF; px -= 2; } while (x.measureText(s).width > w && px > 20); x.fillText(s, 512, y); }
    x.save(); x.translate(512 - 804 * .33, 214); x.scale(.66, .66); x.fill(new Path2D(VLOGO)); x.restore(); f('바이닐 라운지 노래방', 272, 40, 520); f(t || '오늘은 당신이 부를 차례', 740, 74, 660); f(a || 'STEREO · 33⅓', 822, 50, 520);
    x.font = 'bold 34px ' + SERIF; x.fillText('SIDE A', 250, 512); x.fillText('33⅓', 774, 512); lt.needsUpdate = true;
  }
  label();
  var lm = add(REC, new T.CircleGeometry(5.0, 96), new T.MeshPhysicalMaterial({map:lt, roughness:0.55, metalness:0.05, clearcoat:0.2, clearcoatRoughness:0.35, envMapIntensity:0.55}), 0, LPY + 0.035, 0, -PI / 2); lm.castShadow = false;
  // 가운데 금색 누름쇠
  add(PL, lathe([[0, 0], [1.55, 0], [1.6, 0.08], [1.6, 0.35], [1.35, 0.5], [1.2, 1.2], [1.28, 1.35], [1.1, 1.5], [0.35, 1.56], [0, 1.6]], 72), GOLD, 0, LPY + 0.04, 0);
  for (var kn = 0; kn < 28; kn++) { var ka = kn * PI / 14; add(PL, cyl(0.045, 0.045, 0.6, 8), GOLDD, Math.cos(ka) * 1.26, LPY + 0.9, Math.sin(ka) * 1.26); }

  /* ---- 톤암 ---- */
  var PX = 12.3, PZ = -12.2, HB = 5.7, LEN = 23, DD = Math.hypot(PX - OX, PZ - OZ), AL = Math.atan2(OX - PX, OZ - PZ);
  add(G, lathe([[0, 0], [3.9, 0], [4.0, 0.15], [4.0, 0.7], [3.7, 0.95], [2.6, 1.05], [2.3, 1.4], [2.15, 2.6], [2.35, 2.85], [2.35, 3.2], [1.6, 3.4], [0, 3.4]], 96), GOLD, PX, 0, PZ);
  for (kn = 0; kn < 6; kn++) { ka = kn * PI / 3 + 0.3; add(G, cyl(0.22, 0.22, 0.2, 6), STEEL, PX + Math.cos(ka) * 3.25, 1.05, PZ + Math.sin(ka) * 3.25); }
  // 높이 눈금 고리
  (function(){ var c = canvas(1024, 64), x = c.getContext('2d'); x.fillStyle = '#17110c'; x.fillRect(0, 0, 1024, 64); x.fillStyle = '#ffd98a'; for (var i = 0; i < 60; i++) x.fillRect(i * 1024 / 60, 0, 3, i % 5 ? 22 : 40); x.font = 'bold 22px sans-serif'; for (i = 0; i < 12; i++) x.fillText(i % 7, i * 1024 / 12 + 8, 58);
    var t = tex(c, 1); add(G, new T.CylinderGeometry(2.37, 2.37, 0.62, 72, 1, true), std(0xffffff, 0.4, 0.3, {map:t}), PX, 1.95, PZ); })();
  var AY = new T.Group(); AY.position.set(PX, HB, PZ); G.add(AY); var AX = new T.Group(); AY.add(AX);
  // 짐벌(회전축 고리)
  add(AY, cyl(0.75, 0.9, 1.4, 48), GOLD, 0, -1.7, 0);
  add(AY, new T.TorusGeometry(1.55, 0.2, 20, 72), GOLD, 0, 0, 0); add(AY, cyl(0.28, 0.28, 0.5, 24), ROSE, 0, 1.75, 0); add(AY, cyl(0.28, 0.4, 0.5, 24), ROSE, 0, -1.72, 0);
  [-1, 1].forEach(function(s){ add(AY, cyl(0.3, 0.3, 0.55, 24), STEEL, s * 1.72, 0, 0, 0, 0, PI / 2); add(AX, cyl(0.09, 0.09, 1.0, 12), STEEL, s * 1.0, 0, 0, 0, 0, PI / 2); });
  add(AX, new T.SphereGeometry(0.78, 40, 28), GOLD);
  // S자 관
  var OFF = -21 * PI / 180, hd = new T.Vector3(Math.sin(OFF), 0, Math.cos(OFF)), hs = new T.Vector3(0, 0, LEN).addScaledVector(hd, -4.6);
  var crv = new T.CatmullRomCurve3([new T.Vector3(0, 0, -0.5), new T.Vector3(0, 0, 4), new T.Vector3(0.1, 0, 7), new T.Vector3(0.85, 0, 10.5), new T.Vector3(1.75, 0, 13.6), new T.Vector3(2.15, 0, 16.2), hs.clone().addScaledVector(hd, -0.9), hs]);
  add(AX, new T.TubeGeometry(crv, 120, 0.36, 24), GOLD);
  add(AX, cyl(0.5, 0.5, 1.1, 40), GOLDS, 0, 0, 1.4, PI / 2); add(AX, cyl(0.46, 0.46, 0.35, 40), ROSE, 0, 0, 2.4, PI / 2);
  // 무게추 + 눈금
  add(AX, cyl(0.3, 0.3, 5.2, 24), STEEL, 0, 0, -3.0, PI / 2);
  add(AX, lathe([[0.3, -1.3], [1.45, -1.3], [1.6, -1.15], [1.6, 0.9], [1.45, 1.05], [1.1, 1.3], [0.3, 1.3]], 80), GOLD, 0, 0, -4.1, -PI / 2);
  (function(){ var n = 64, im = new T.InstancedMesh(new T.BoxGeometry(0.07, 1.6, 0.09), GOLDS, n), o = new T.Object3D(); for (var i = 0; i < n; i++) { var a = i * 2 * PI / n; o.position.set(Math.cos(a) * 1.61, -0.12, Math.sin(a) * 1.61); o.rotation.y = -a; o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.castShadow = true; im.rotation.x = -PI / 2; im.position.z = -4.1; AX.add(im);
    var c = canvas(1024, 64), x = c.getContext('2d'); x.fillStyle = '#120d0a'; x.fillRect(0, 0, 1024, 64); x.fillStyle = '#ffe2a0'; for (i = 0; i < 40; i++) x.fillRect(i * 25.6, 0, 3, i % 4 ? 18 : 30); x.font = 'bold 26px sans-serif'; for (i = 0; i < 8; i++) x.fillText(i % 4 ? (i % 4) + '' : '0', i * 128 + 8, 58);
    add(AX, new T.CylinderGeometry(1.12, 1.12, 0.5, 64, 1, true), std(0xffffff, 0.4, 0.2, {map:tex(c, 1)}), 0, 0, -2.62, PI / 2); add(AX, cyl(1.11, 1.11, 0.48, 64), GOLDD, 0, 0, -2.62, PI / 2); })();

  /* ---- 헤드셸·카트리지·바늘 (바늘 끝 = 판 표면) ---- */
  var H = new T.Group(); H.position.set(0, 0, LEN); H.rotation.y = OFF; AX.add(H); var DY = LPY - HB;   // 바늘 끝 y
  add(H, cyl(0.52, 0.52, 0.9, 40), GOLDS, 0, 0, -4.35, PI / 2); add(H, cyl(0.58, 0.58, 0.22, 40), ROSE, 0, 0, -3.9, PI / 2);
  (function(){ // 헤드셸 판 (구멍 3개)
    var s = new T.Shape(); s.moveTo(-0.5, -3.8); s.lineTo(0.5, -3.8); s.quadraticCurveTo(0.95, -3.3, 0.98, -2.6); s.lineTo(0.92, 0.35); s.quadraticCurveTo(0.85, 0.75, 0.45, 0.78); s.lineTo(-0.45, 0.78); s.quadraticCurveTo(-0.85, 0.75, -0.92, 0.35); s.lineTo(-0.98, -2.6); s.quadraticCurveTo(-0.95, -3.3, -0.5, -3.8);
    [-2.7, -1.95].forEach(function(z){ var h = new T.Path(); h.absellipse(0, z, 0.42, 0.22, 0, 2 * PI, true); s.holes.push(h); });
    var g = new T.ExtrudeGeometry(s, {depth:0.16, bevelEnabled:true, bevelThickness:0.05, bevelSize:0.05, bevelSegments:4, curveSegments:24}); var m = add(H, g, GOLD, 0, -0.1, 0, PI / 2);
    // 손가락 걸이
    add(H, new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0.85, -0.18, -0.2), new T.Vector3(1.4, -0.2, 0), new T.Vector3(1.95, -0.05, 0.25), new T.Vector3(2.25, 0.35, 0.4)]), 24, 0.09, 12), GOLD);
  })();
  [-0.55, 0.55].forEach(function(x){ add(H, cyl(0.17, 0.17, 0.16, 24), STEEL, x, 0.0, -0.75); add(H, new T.BoxGeometry(0.26, 0.04, 0.045), BLACK, x, 0.09, -0.75, 0, 0.6, 0); add(H, cyl(0.07, 0.07, 0.7, 12), STEEL, x, -0.5, -0.75); });
  // 카트리지 몸통 (자주색 유리 + 금테)
  var RUBY = new T.MeshPhysicalMaterial({color:lin(0xa00f2a), roughness:0.12, metalness:0.15, clearcoat:1, clearcoatRoughness:0.03, emissive:lin(0x3a040c)});
  function bx(w, h, d, b){ var g = new T.ExtrudeGeometry(rrect(w - 2 * b, d - 2 * b, 0.06), {depth:h - 2 * b, bevelEnabled:true, bevelThickness:b, bevelSize:b, bevelSegments:4, curveSegments:6}); g.rotateX(-PI / 2); g.translate(0, b, 0); return g; }
  add(H, bx(1.62, 0.22, 2.5, 0.05), GOLD, 0, -0.62, -0.85); add(H, bx(1.42, 0.95, 2.3, 0.07), RUBY, 0, -1.55, -0.85); add(H, bx(1.5, 0.12, 2.38, 0.04), GOLD, 0, -1.62, -0.85);
  add(H, bx(0.86, 0.62, 1.35, 0.06), BLACK, 0, -2.2, -0.95); add(H, bx(0.9, 0.08, 1.4, 0.03), GOLD, 0, -1.72, -0.95);
  // 앞면 금색 줄 3개
  [-0.3, 0, 0.3].forEach(function(x){ add(H, new T.BoxGeometry(0.05, 0.62, 0.04), GOLD, x, -1.08, 0.31); });
  // 뒤쪽 색깔 전선 4가닥
  [0xd02a2a, 0x2a56c8, 0xf2f2f2, 0x25964a].forEach(function(c, i){ var x = -0.42 + i * 0.28, y = i % 2 ? -1.0 : -1.28; add(H, cyl(0.07, 0.07, 0.3, 12), GOLD, x, y, -2.1, PI / 2);
    add(H, new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(x, y, -2.2), new T.Vector3(x * 1.1, y - 0.05, -2.75), new T.Vector3(x * 0.8, -0.6, -3.35), new T.Vector3(x * 0.4, -0.22, -3.85)]), 28, 0.055, 10), std(c, 0.45, 0)); });
  // 캔틸레버(바늘대) + 다이아몬드 바늘
  var ca = new T.Vector3(0, -2.02, -0.75), cb = new T.Vector3(0, DY + 0.34, 0.04), cd = cb.clone().sub(ca), cl = cd.length();
  var cant = add(H, cyl(0.055, 0.085, cl, 20), std(0xffe2a2, 0.1, 1)); cant.position.copy(ca).addScaledVector(cd, 0.5); cant.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), cd.clone().normalize());
  var bush = add(H, cyl(0.17, 0.2, 0.26, 24), std(0x1a1a1a, 0.8, 0)); bush.position.copy(ca).addScaledVector(cd, 0.12); bush.quaternion.copy(cant.quaternion);
  add(H, cyl(0.1, 0.1, 0.09, 20), GOLD, 0, DY + 0.34, 0);
  var DIA = new T.MeshPhysicalMaterial({color:0xdff2ff, roughness:0.02, metalness:0, clearcoat:1, clearcoatRoughness:0, emissive:0x9fd8ff, emissiveIntensity:0.35, flatShading:true});
  add(H, cyl(0.075, 0.075, 0.16, 8), DIA, 0, DY + 0.24, 0); add(H, new T.ConeGeometry(0.075, 0.165, 8), DIA, 0, DY + 0.082, 0, PI);
  var glint = new T.PointLight(0xfff0d0, 0.0, 7, 2); glint.position.set(1.4, DY + 1.5, 2.2); H.add(glint);

  /* ---- 암 받침·리프터·버튼 ---- */
  var rx = PX + 0.35, rz = PZ + 9.0;
  add(G, lathe([[0, 0], [0.8, 0], [0.85, 0.12], [0.45, 0.4], [0.32, 1], [0.32, 4.6], [0.5, 4.75], [0.5, 4.95], [0, 4.95]], 40), GOLD, rx, 0, rz);
  add(G, new T.TorusGeometry(0.5, 0.11, 14, 32, PI), GOLD, rx, 5.45, rz, 0, 0, PI);
  add(G, cyl(0.28, 0.34, 4.3, 32), GOLDS, PX - 1.7, 2.15, PZ + 4.6);
  var lift = add(G, new T.TubeGeometry(new T.CatmullRomCurve3([-0.72, -0.5, -0.25, 0, 0.2].map(function(a){ return new T.Vector3(PX + Math.sin(a) * 5.4, 4.7, PZ + Math.cos(a) * 5.4); })), 40, 0.16, 12), GOLD);
  var lev = new T.Group(); lev.position.set(PX + 4.9, 1.0, PZ + 3.4); G.add(lev); add(G, cyl(0.7, 0.8, 1.0, 40), GOLD, PX + 4.9, 0.5, PZ + 3.4); add(lev, cyl(0.12, 0.12, 3.0, 16), STEEL, 0, 0.55, 1.3, PI / 2 - 0.3); add(lev, new T.SphereGeometry(0.34, 24, 18), RUBY, 0, 1.0, 2.75);
  add(G, cyl(0.95, 1.05, 0.9, 48), GOLD, PX + 5.4, 0.45, PZ - 1.4); add(G, cyl(0.7, 0.7, 0.14, 48), RUBY, PX + 5.4, 0.94, PZ - 1.4);
  function btn(x, z, r, mat){ add(G, new T.TorusGeometry(r + 0.12, 0.13, 14, 56), GOLD, x, 0.06, z, PI / 2); return add(G, lathe([[0, 0], [r, 0], [r, 0.3], [r - 0.1, 0.42], [0, 0.36]], 56), mat, x, 0, z); }
  btn(-18.4, 12.6, 1.35, GOLDS); btn(15.0, 13.5, 0.72, GOLDS); btn(17.6, 13.5, 0.72, GOLDS);
  var LEDM = std(0x401008, 0.3, 0, {emissive:0xff5a1e, emissiveIntensity:0}); add(G, new T.SphereGeometry(0.2, 20, 14), LEDM, 15.0, 0.42, 13.5);
  add(G, bx(0.9, 0.1, 9.4, 0.03), BLACK, 19.0, 0.0, 5.6); add(G, bx(1.7, 0.75, 1.1, 0.12), GOLD, 19.0, 0.1, 5.6); add(G, new T.BoxGeometry(1.4, 0.05, 0.08), RUBY, 19.0, 0.86, 5.6);
  // 스트로보 등
  add(G, lathe([[0, 0], [1.0, 0], [1.05, 0.2], [0.8, 0.5], [0.75, 1.9], [0.9, 2.1], [0.6, 2.4], [0, 2.45]], 48), GOLD, -20.0, 0, 9.0 + 0.4); var SLM = std(0x601408, 0.3, 0, {emissive:0xff4a18, emissiveIntensity:0}); add(G, new T.SphereGeometry(0.42, 24, 16), SLM, -19.4, 1.4, 8.95);
  var strobe = new T.PointLight(0xff6a28, 0, 9, 2); strobe.position.set(-18.7, 1.7, 9.2); G.add(strobe);

  /* ---- 탁자 ---- */
  var FLOOR;
  (function(){
    var c = canvas(1024, 1024), x = c.getContext('2d'); x.fillStyle = '#2a130b'; x.fillRect(0, 0, 1024, 1024);
    for (var i = 0; i < 520; i++) { var y = Math.random() * 1024; x.strokeStyle = 'rgba(' + (Math.random() > 0.5 ? '96,48,24,' : '12,4,2,') + Math.random() * 0.3 + ')'; x.lineWidth = 0.6 + Math.random() * 2.4; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(340, y + Math.random() * 26 - 13, 680, y + Math.random() * 26 - 13, 1024, y); x.stroke(); }
    var a = canvas(256, 256), z = a.getContext('2d'), g = z.createRadialGradient(128, 128, 40, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#ddd'); g.addColorStop(1, '#000'); z.fillStyle = g; z.fillRect(0, 0, 256, 256);
    var f = new T.Mesh(new T.CircleGeometry(72, 64), new T.MeshPhysicalMaterial({map:tex(c, 1), alphaMap:tex(a), transparent:true, roughness:0.38, metalness:0, clearcoat:0.15, clearcoatRoughness:0.4, envMapIntensity:0.22})); f.rotation.x = -PI / 2; f.position.y = -7.4; f.receiveShadow = true; S.add(f); FLOOR = f;
  })();

  /* ---- 움직임 ---- */
  function ang(r){ return AL + Math.acos(Math.max(-1, Math.min(1, (DD * DD + LEN * LEN - r * r) / (2 * DD * LEN)))); }
  var REST = 0.02, st = {a:REST, up:1, sp:0, rot:0, key:'', on:false};
  function now(){   // 지금 나오는 노래: {on, has, p, k}
    if (window.__ttDemo) return window.__ttDemo;
    var L = window.LP, Q = window.K;
    if (L && L.on && L.el) { var d = L.el.duration; return {on:!L.el.paused && L.ok === L.seq, has:!L.done, p:d > 0 ? L.el.currentTime / d : 0, k:L.list[L.pos]}; }
    if (Q && Q.run && Q.mr) { var e = Q.mr.duration; return {on:!Q.mr.paused, has:true, p:e > 0 ? Q.mr.currentTime / e : 0, k:Q.k}; }
    return {on:false, has:false, p:0, k:null};
  }
  function step(dt){
    var n = now(), key = n.k ? n.k.title + '|' + n.k.artist : ''; if (key && key !== st.key) { st.key = key; label(n.k.title, n.k.artist); st.chg = true; }
    var tgt = n.has ? ang(14.45 - 8.2 * Math.min(1, n.p)) : REST, far = Math.abs(tgt - st.a) > 0.02, before = st.a + st.up * 9 + st.sp;
    var wantUp = far || !n.on ? 1 : 0;
    st.up += Math.max(-dt * 1.1, Math.min(dt * 2.2, wantUp - st.up));
    if (!far) st.a = tgt; else if (st.up > 0.75) st.a += Math.max(-dt * 0.42, Math.min(dt * 0.42, tgt - st.a));
    st.sp += ((n.on ? 1 : 0) - st.sp) * Math.min(1, dt * 1.6); if (st.sp < 0.002) st.sp = 0;
    st.rot -= st.sp * dt * 2 * PI * 33.333 / 60; PL.rotation.y = st.rot;
    var e = st.up * st.up * (3 - 2 * st.up); AY.rotation.y = st.a; if (Math.abs(st.a - (st.sa || 0)) > 0.002 || Math.abs(st.up - (st.su || 0)) > 0.02) { st.sa = st.a; st.su = st.up; R.shadowMap.needsUpdate = true; }
    AX.rotation.x = -e * 0.055 + (1 - e) * 0.0006 * Math.sin(st.rot * 2 + 1); lift.position.y = -0.36 + e * 0.3; lev.rotation.x = -e * 0.3;
    LEDM.emissiveIntensity = 2.4 * st.sp; SLM.emissiveIntensity = 2.6 * st.sp; strobe.intensity = 2.2 * st.sp;
    return Math.abs(st.a + st.up * 9 + st.sp - before) > 1e-5 || st.sp > 0;
  }

  /* ---- 카메라 ---- */
  var V = {full:{az:0.42, el:0.62, d:100, t:[0.2, -5, 0.6]}, top:{az:0.0001, el:1.45, d:104, t:[0, 0, 4.5]}, tip:{az:0.55, el:0.25, d:10.5, tip:1}, arm:{az:0.95, el:0.42, d:44, t:[8, 0.5, -1]}};
  var cam = {az:V.full.az, el:V.full.el, d:V.full.d, t:new T.Vector3(0.2, -5, 0.6), v:'full', g:null}, big = false, tipW = new T.Vector3(), tmp = new T.Vector3();
  function view(v, now_){ cam.v = v; var o = V[v]; cam.g = {az:o.az, el:o.el, d:o.d}; if (now_) { cam.az = o.az; cam.el = o.el; cam.d = o.d; } dirty = 3; bar(); }
  function camStep(dt){
    var o = V[cam.v], k = Math.min(1, dt * 3.2), mv = false;
    if (cam.g) { ['az', 'el', 'd'].forEach(function(q){ var e = cam.g[q] - cam[q]; cam[q] += e * k; if (Math.abs(e) > 0.004) mv = true; }); if (!mv) cam.g = null; }
    if (o.tip) { H.localToWorld(tipW.set(0, DY + (big ? 0.15 : 0.55), -0.35)); tmp.copy(tipW); } else tmp.set(o.t[0], big ? o.t[1] : -1, o.t[2]);
    if (cam.t.distanceTo(tmp) > 0.01) { cam.t.lerp(tmp, k); mv = true; }
    var asp = C.aspect, fit = o.tip ? Math.max(1, 0.72 / asp) : Math.max(1, (big ? 1.06 : 1.42) / asp), d = cam.d * fit * (big ? 1 : 0.86), ce = Math.cos(cam.el);
    C.position.set(cam.t.x + Math.sin(cam.az) * ce * d, cam.t.y + Math.sin(cam.el) * d, cam.t.z + Math.cos(cam.az) * ce * d); C.lookAt(cam.t);
    glint.intensity = o.tip ? 1.1 : 0; return mv;
  }

  /* ---- 크게 보기 화면 ---- */
  var css = document.createElement('style'); css.textContent =
    '#ttBig{position:fixed;inset:0;z-index:60;display:none;flex-direction:column;background:radial-gradient(90% 70% at 50% 30%,#5a2a20 0,#2a0f12 55%,#0d0507 100%);touch-action:none;overscroll-behavior:none}' +
    '#ttBig.on{display:flex}#ttBigC{flex:1;min-height:0;position:relative}#ttBigC canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block;cursor:grab;touch-action:none}' +
    '#ttBig .tb{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;padding:calc(12px + env(safe-area-inset-top)) 12px 0;align-items:flex-start;pointer-events:none;z-index:2}#ttBig .tb>*{pointer-events:auto}' +
    '#ttBig .vb{border:1px solid rgba(240,207,138,.45);border-radius:12px;min-height:46px;padding:8px 14px;font:800 16px/1.2 inherit;font-family:inherit;background:rgba(20,8,10,.6);color:var(--gold2);cursor:pointer;white-space:nowrap}#ttBig .vb.on{background:linear-gradient(135deg,#f0cf8a,#b98d3e);color:#2a1219}' +
    '#ttBig .vs{display:flex;flex-wrap:wrap;gap:8px;flex:1}#ttBig .bt{position:absolute;left:0;right:0;bottom:0;pointer-events:none;padding:34px 16px calc(14px + env(safe-area-inset-bottom)) 72px;text-align:center;background:linear-gradient(transparent,rgba(8,3,5,.75))}' +
    '#ttBig .bt{text-shadow:0 1px 3px #000,0 0 10px #000}#ttBig .nm{font-size:22px;font-weight:900;color:var(--gold2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ttBig .nm small{font-size:16px;color:var(--mut);font-weight:600;margin-left:8px}' +
    '#ttBig .ly{font-size:26px;font-weight:800;min-height:38px;line-height:1.4}#ttBig .ly2{font-size:18px;color:var(--mut);min-height:26px}#ttBig .ct{pointer-events:auto;display:flex;gap:12px;justify-content:center;margin-top:8px}#ttBig .ct .vb{min-width:58px;font-size:20px}' +
    'body.ttBigOn{overflow:hidden}body.ttBigOn #fsBtn{z-index:70}#ttSlot .ttName{margin-top:4px;min-height:42px}#ttSlot .tt3 canvas{border-radius:18px;box-shadow:0 0 0 1px rgba(217,181,109,.35)}.ttOpen{border:1px solid var(--gold);background:rgba(217,181,109,.14);color:var(--gold2);border-radius:12px;padding:10px 16px;min-height:44px;font-weight:800;font-size:16px;font-family:inherit;cursor:pointer;margin:2px 0 8px}' +
    '@media (max-width:700px){#ttBig .ly{font-size:21px}#ttBig .vb{padding:8px 9px;font-size:14px}#ttBig .vs{gap:5px}#ttBig .tb{padding-left:8px;padding-right:8px;gap:5px}#ttBig .tb [data-x]{min-width:44px;font-size:18px}#ttBig .tb [data-x] span{display:none}#ttBig .bt{padding-left:16px}#ttBig .ct{margin-left:56px}}@media (max-height:480px){#ttBig .nm{font-size:17px}#ttBig .ly{font-size:19px;min-height:28px}#ttBig .ly2{display:none}#ttBig .bt{padding-top:2px;padding-bottom:8px}#ttBig .ct{margin-top:2px}}';
  document.head.appendChild(css);
  var ov = document.createElement('div'); ov.id = 'ttBig';
  ov.innerHTML = '<div class="tb"><div class="vs"><button class="vb" data-v="full">전체 보기</button><button class="vb" data-v="tip">바늘 가까이</button><button class="vb" data-v="arm">톤암 보기</button><button class="vb" data-v="top">위에서</button></div><button class="vb" data-x="1" title="닫기">✕<span> 닫기</span></button></div><div id="ttBigC"></div>' +
    '<div class="bt"><div class="nm" id="ttBigN"></div><div class="ly" id="ttBigL"></div><div class="ly2" id="ttBigL2"></div><div class="ct" id="ttBigB"><button class="vb" data-c="-1" title="이전 곡">⏮</button><button class="vb on" data-c="0" title="재생/멈춤">▶</button><button class="vb" data-c="1" title="다음 곡">⏭</button></div></div>';
  document.body.appendChild(ov); var home3 = cv.parentNode, bigC = document.getElementById('ttBigC');
  function bar(){ Array.prototype.forEach.call(ov.querySelectorAll('[data-v]'), function(b){ b.classList.toggle('on', b.dataset.v === cam.v); }); }
  ov.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v) view(b.dataset.v); else if (b.dataset.x) history.back(); else if (b.dataset.c === '0') lpToggle(); else if (b.dataset.c) lpGo(+b.dataset.c);
  });
  window.ttOpen = function(v){
    if (big) return; big = true; bigC.appendChild(cv); ov.classList.add('on'); document.body.classList.add('ttBigOn'); view(v || 'full', true); size(); mirror(); history.pushState({tt:1}, '');
  };
  function close(){ if (!big) return; big = false; home3.appendChild(cv); ov.classList.remove('on'); document.body.classList.remove('ttBigOn'); cv.removeAttribute('style'); view('full', true); lastW = 0; size(); }
  window.addEventListener('popstate', close);
  document.addEventListener('keydown', function(e){ if (big && e.key === 'Escape') history.back(); });
  function set(id, h){ var e = document.getElementById(id); if (e && e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } }
  function mirror(){
    if (!big) return; var n = now(), lp = window.LP && LP.on, kr = window.K && document.getElementById('lyCur');
    var a = document.getElementById(lp ? 'lpCur' : 'lyCur'), b = document.getElementById(lp ? 'lpNext' : 'lyNext'), k = n.k || (kr && K.k);
    set('ttBigN', k ? esc(k.title) + '<small>' + esc(k.artist) + (window.eraS && eraS(k) ? ' · ' + eraS(k) : '') + '</small>' : '노래를 틀면 판이 돌아가요');
    var show = (lp && lpLyWant()) || (!lp && kr); set('ttBigL', show && a ? a.innerHTML : ''); set('ttBigL2', show && b ? b.innerHTML : '');
    if (a) { var L = document.getElementById('ttBigL'); L.style.cssText = show ? a.style.cssText : ''; }
    var c = document.getElementById('ttBigB'); c.style.display = lp ? '' : 'none'; c.children[1].textContent = lp && LP.el && !LP.el.paused ? '⏸' : '▶';
  }
  setInterval(mirror, 80);
  var ob = document.createElement('button'); ob.className = 'ttOpen'; ob.textContent = '💿 턴테이블 크게 보기'; ob.onclick = function(e){ e.stopPropagation(); ttOpen(); }; box.appendChild(ob);

  /* 손가락·마우스로 돌리기/확대 */
  var pt = {}, pd = 0;
  cv.addEventListener('pointerdown', function(e){ if (!big) return; pt[e.pointerId] = [e.clientX, e.clientY]; pd = 0; cam.g = null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', function(e){
    if (!big || !pt[e.pointerId]) return; var p = pt[e.pointerId], dx = e.clientX - p[0], dy = e.clientY - p[1]; pt[e.pointerId] = [e.clientX, e.clientY]; var id = Object.keys(pt);
    if (id.length > 1) { var a = pt[id[0]], b = pt[id[1]], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) zoom(pd / q); pd = q; }
    else { cam.az -= dx * 0.006; cam.el = Math.max(0.09, Math.min(1.5, cam.el + dy * 0.005)); } dirty = 3;
  });
  ['pointerup', 'pointercancel'].forEach(function(n){ cv.addEventListener(n, function(e){ delete pt[e.pointerId]; pd = 0; }); });
  function zoom(k){ var t = V[cam.v].tip; cam.g = null; cam.d = Math.max(t ? 5.5 : 26, Math.min(t ? 40 : 130, cam.d * k)); dirty = 3; }
  cv.addEventListener('wheel', function(e){ if (!big) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.08 : 0.926); }, {passive:false});

  /* ---- 가벼운 방식 (느린 기기에서 자동) ---- */
  var LITE = false;
  function lite(save){
    if (LITE) return; LITE = true; if (save) try { localStorage.setItem('ttlite', Date.now()); } catch (e) {}
    R.shadowMap.type = T.PCFShadowMap; R.shadowMap.needsUpdate = true;
    FLOOR.material = new T.MeshLambertMaterial({map:FLOOR.material.map, alphaMap:FLOOR.material.alphaMap, transparent:true, color:0xd8c0b0});
    S.traverse(function(m){ if (!m.isMesh) return; var q = m.material; if (q.clearcoat && q !== RUBY && q !== DIA) q.clearcoat = 0; q.needsUpdate = true; }); lastW = 0; dirty = 5;
  }
  /* ---- 그리기 ---- */
  var dirty = 5, lastW = 0, lastH = 0, q = 1, slow = 0, cnt = 0;
  function size(){
    var w = big ? bigC.clientWidth : home3.clientWidth, h = big ? bigC.clientHeight : Math.round(w / 1.2); if (!w || !h || (w === lastW && h === lastH)) return; lastW = w; lastH = h;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, MOB ? 1.75 : 1.5) * q); R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); dirty = 5;
  }
  window.addEventListener('resize', size);
  cv.addEventListener('webglcontextlost', function(e){ e.preventDefault(); }); cv.addEventListener('webglcontextrestored', function(){ dirty = 5; });
  var last = performance.now(), acc = 0;
  function loop(t){
    requestAnimationFrame(loop); if (document.hidden || (!big && box.offsetParent === null)) { last = t; return; }
    var dt = (t - last) / 1000; if (dt < (big ? (LITE ? 0.03 : 0.015) : (LITE ? 0.062 : 0.031))) return; last = t;   // 작은 화면은 초당 30장
    var raw = dt; dt = Math.min(dt, 0.1); size();
    var a = step(dt), b = camStep(dt); if (a || b) dirty = Math.max(dirty, 1);
    if (dirty > 0) { dirty--; R.render(S, C); if (big) { slow += raw; if (++cnt >= 10) { var ft = slow / cnt; if (ft > 0.045) { if (!LITE) lite(true); else if (q > 0.62) { q = Math.max(0.62, q * 0.85); lastW = 0; } } slow = cnt = 0; } } }   // 느린 기기는 화질을 조금 낮춤
  }
  document.body.classList.add('has3d');
  try { if (Date.now() - (+localStorage.getItem('ttlite') || 0) < 7 * 864e5) lite(); } catch (e) {}   // 느렸던 기기는 일주일 동안 처음부터 가볍게
  size(); requestAnimationFrame(loop);
  window.__tt = {R:R, lite:lite, q:function(){ return q; }, step:step, cam:camStep, view:view, st:st, draw:function(){ size(); R.render(S, C); }};
})();
