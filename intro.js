/* 음악다방·엄마 노래방 인트로 — 앱을 열 때마다 나옴, 화면을 누르면 바로 넘어감.
   설정은 이 파일을 부르기 전에 window.INTRO 로 준다: {name:'main'|'mom', tapStart:true(소리가 막히면 소리 없이 틀지 않고 '눌러서 시작'을 보여 줌), idle:function(){ 첫 화면이고 노래가 멈춰 있으면 true }}
   영상은 깃허브 올리기 한도 때문에 조각으로 나눠 두고 여기서 이어 붙인다. 가로 L, 세워서 볼 때 P. 한 번 받으면 기기에 보관(kara-intro). */
(function(){
  var O = window.INTRO || {}, NAME = O.name || 'main', MAIN = NAME === 'main', VER = MAIN ? '4' : '3', PARTS = 2, STORE = 'kara-intro';
  var box = null, vid = null, timer = 0, guard = 0, resume = null, URLS = {};
  function shape(){ return innerHeight > innerWidth ? 'P' : 'L'; }
  function base(sh){ return 'intro/' + (MAIN ? 'bg' : NAME) + '_' + sh; }   /* 음악다방은 글자 없는 배경(bg) 위에 글씨를 앱이 직접 그린다 */
  var css = document.createElement('style'), BIG = O.big ? 1.35 : 1;
  css.textContent =
    '#intro{position:fixed;inset:0;z-index:99999;background:#1a0d12;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s;touch-action:manipulation;user-select:none;-webkit-user-select:none;font-family:-apple-system,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video,#intro canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .4s}#intro.on video,#intro.on canvas,#intro.pic canvas{opacity:1}' +
    '#intro .inFont{position:absolute;left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));border:1px solid rgba(255,214,140,.7);border-radius:16px;background:rgba(26,13,18,.72);color:#ffe3b0;font-size:18px;padding:12px 18px;line-height:1.45;text-align:left}#intro .inFont b{display:block;color:#fff;font-size:19px}@media (max-height:520px){#intro .inFont{left:auto;right:calc(14px + env(safe-area-inset-right));top:calc(76px + env(safe-area-inset-top))}}' +
    '#intro button{border:0;font-weight:900;font-family:inherit;line-height:1;cursor:pointer;white-space:nowrap;margin:0}' +
    '#intro .inSkip{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border:1px solid rgba(255,214,205,.55);border-radius:16px;background:rgba(26,13,18,.55);color:#ffe3da;font-size:' + Math.round(18 * BIG) + 'px;padding:14px 18px}' +
    '#intro .inGo,#intro .inSnd{display:none;position:absolute;left:50%;bottom:calc(5vh + env(safe-area-inset-bottom));transform:translateX(-50%);border-radius:99px;background:linear-gradient(180deg,#fff,#ffdcd2 60%,#f3b3ad);color:#6b1f35;box-shadow:0 8px 30px rgba(0,0,0,.55),0 0 30px rgba(255,170,165,.45);font-size:' + Math.round(23 * BIG) + 'px;padding:20px 34px}#intro.wait .inGo,#intro.mute .inSnd{display:block}' +
    '#intro .inPic{position:absolute;inset:0;background-position:center;background-size:contain;background-repeat:no-repeat;opacity:0;transition:opacity .5s}#intro.pic .inPic{opacity:1}#intro.on .inPic{opacity:0}' +
    '#intro.p{background:#0e060a}#intro.p video,#intro.p canvas,#intro.p .inPic{height:auto;width:min(100%,calc(100vh * .5625));aspect-ratio:9/16;top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);-webkit-mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent)}' +
    'body.introOn{overflow:hidden}' +
    '#inBtn{white-space:nowrap;padding:12px 16px;font-size:17px}body:not(.home) #inBtn{display:none}@media (max-width:700px){#inBtn span{display:none}#inBtn{padding:10px 12px;font-size:22px}}';
  document.head.appendChild(css);
  /* ── 음악다방 글씨: 배경 영상 위에 글자 그림(intro/t_*.webp)을 한 자씩 피어오르게 그린다 ──
     FONTS 에 하나만 남기면 그 글씨로 정해지고 '다음 글씨' 단추는 저절로 없어진다. */
  var FONTS = [['garosu', '가로수체'], ['sunbi', '꽃선비체'], ['silla', '신라의달밤체'], ['rose', '장미다방체']];
  var SPR = {"small":{"px":92,"G":{"비":[0,0,126,171,-25,-118,80],"오":[126,0,141,171,-29,-118,83.7],"는":[267,0,144,171,-28,-118,88.3],"밤":[411,0,139,171,-25,-118,84.6],",":[550,0,76,171,-25,-118,27.6],"음":[626,0,144,171,-28,-118,88.3],"악":[770,0,139,171,-25,-118,84.6],"다":[909,0,140,171,-25,-118,85.6],"방":[1049,0,139,171,-25,-118,84.6],"에":[1188,0,131,171,-26,-118,83.7],"불":[1319,0,144,171,-28,-118,88.3],"이":[1463,0,126,171,-25,-118,80],"켜":[1589,0,128,171,-26,-118,81],"지":[1717,0,129,171,-28,-118,80],"면":[0,171,134,171,-27,-118,81],"그":[134,171,141,171,-29,-118,83.7],"시":[275,171,131,171,-30,-118,80],"절":[406,171,133,171,-27,-118,81],"노":[539,171,141,171,-29,-118,83.7],"래":[680,171,130,171,-26,-118,81.9],"가":[810,171,141,171,-27,-118,84.6],"흐":[951,171,141,171,-29,-118,83.7],"르":[1092,171,141,171,-29,-118,83.7],"고":[1233,171,141,171,-29,-118,83.7],"늘":[1374,171,144,171,-28,-118,88.3],"은":[1518,171,144,171,-28,-118,88.3],"당":[1662,171,140,171,-26,-118,84.6],"신":[0,342,135,171,-29,-118,80],"부":[135,342,143,171,-28,-118,87.4],"를":[278,342,144,171,-28,-118,88.3],"차":[422,342,143,171,-28,-118,85.6],"례":[565,342,128,171,-25,-118,81.9],"엄":[693,342,128,171,-25,-118,81],"마":[821,342,142,171,-27,-118,85.6]}},"garosu":{"px":222,"G":{"음":[0,0,342,395,-60,-275,222.1],"악":[342,0,352,395,-57,-275,228.7],"다":[694,0,343,395,-53,-275,224.3],"방":[1037,0,348,395,-55,-275,227.6],"노":[1385,0,342,395,-60,-275,222.1],"래":[0,395,331,395,-56,-275,219.9],"엄":[331,395,332,395,-57,-275,224.3],"마":[663,395,345,395,-53,-275,226.5]}},"sunbi":{"px":245,"G":{"음":[0,0,346,423,-62,-298,223.3],"악":[346,0,341,423,-52,-298,224.5],"다":[687,0,335,423,-49,-298,222.1],"방":[1022,0,350,423,-54,-298,231.9],"노":[1372,0,343,423,-60,-298,223.3],"래":[0,423,333,423,-57,-298,225.7],"엄":[333,423,314,423,-52,-298,211],"마":[647,423,350,423,-52,-298,234.3]}},"silla":{"px":283,"G":{"음":[0,0,293,468,-60,-334,174.8],"악":[293,0,346,468,-56,-334,221.5],"다":[639,0,372,468,-64,-334,237.4],"방":[1011,0,368,468,-60,-334,237.4],"노":[1379,0,284,468,-56,-334,166.8],"래":[0,468,350,468,-60,-334,235.1],"엄":[350,468,329,468,-56,-334,216.1],"마":[679,468,372,468,-60,-334,241.9]}},"rose":{"px":228,"G":{"음":[0,0,343,402,-62,-281,220.8],"악":[343,0,348,402,-55,-281,225.3],"다":[691,0,344,402,-54,-281,225.3],"방":[1035,0,352,402,-57,-281,227.6],"노":[1387,0,341,402,-67,-281,218.5],"래":[0,402,351,402,-64,-281,229.9],"엄":[351,402,325,402,-55,-281,216.2],"마":[676,402,349,402,-56,-281,227.6]}}};
  var TX = ['비 오는 밤,', '음악다방에 불이 켜지면', '그 시절 그 노래가', '다시 흐르고', '오늘은 당신이 부를 차례', '음악다방', '노래방'], IMG = {}, fi = 0;
  function sm(v){ v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); }
  function sprite(n){ var m = IMG[n]; if (m) return m; m = IMG[n] = {ok:false}; var i = new Image(); i.onload = function(){
      var c = document.createElement('canvas'), q = c.getContext('2d'), k = n === 'small' ? 5 : 11; c.width = Math.ceil(i.width / k); c.height = Math.ceil(i.height / k); q.imageSmoothingQuality = 'high'; q.drawImage(i, 0, 0, c.width, c.height);
      m.im = i; m.lo = c; m.k = k; m.ok = true; }; i.src = 'intro/t_' + n + '.webp?v=4'; return m; }
  function wide(n, s, z, sp){ var S = SPR[n], k = z / S.px, w = 0; for (var i = 0; i < s.length; i++) w += s[i] === ' ' ? z * .3 : S.G[s[i]][6] * k + sp; return w - sp; }
  /* a: 나타나는 때, b: 사라지기 시작하는 때, al: 화면 전환에 맞춘 진하기 */
  function text(g, n, s, X, Y, z, t, a, b, al, o){
    var M = sprite(n), S = SPR[n], k = z / S.px, sp = o.sp, out = (1 - sm((t - b) / 1.1)) * al; if (!M.ok || t < a || out <= 0) return;
    var x = o.c ? X - wide(n, s, z, sp) / 2 : X;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === ' ') { x += z * .3; continue; }
      var q = S.G[s[i]], p = sm((t - a - i * o.step) / o.dur), w = q[6] * k;
      if (p > 0) {
        var e = k * (.74 + .26 * p), cx = x + w / 2, cy = Y - z * .38 + Math.sin(t * 1.15 + i * .75) * z * .014 + (1 - p) * z * .2 - (1 - out / al) * z * .15;
        g.setTransform(e, 0, 0, e, cx, cy); var dx = q[4] - q[6] / 2, dy = q[5] + S.px * .38;
        if (p < 1) { g.globalAlpha = out * p * (1 - p * p); g.drawImage(M.lo, q[0] / M.k, q[1] / M.k, q[2] / M.k, q[3] / M.k, dx, dy, q[2], q[3]); }
        g.globalAlpha = out * p * p; g.drawImage(M.im, q[0], q[1], q[2], q[3], dx, dy, q[2], q[3]);
      }
      x += w + sp;
    }
  }
  function draw(g, sh, t){
    var W = g.canvas.width, P = sh === 'P', f = 1 - Math.max(1 - sm(t / 1.2), sm((t - 29.2) / 1.1)), a1 = (1 - sm((t - 8.3) / .85)) * f, a2 = (1 - sm((t - 14.5) / .85)) * f, F = FONTS[fi][0], T = SPR[F].px;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, g.canvas.height);
    var L = {sp:3, step:.085, dur:1.1, c:P}, C = {sp:3, step:.085, dur:1.1, c:true}, H = {sp:P ? 6 : 8, step:.17, dur:1.5, c:P};
    if (P) {
      text(g, 'small', TX[0], 540, 1520, 100, t, 3.2, 7.6, a1, C); text(g, 'small', TX[1], 540, 1672, 88, t, 3.7, 7.6, a1, C);
      text(g, 'small', TX[2], 540, 250, 104, t, 10.5, 14.05, a2, C); text(g, 'small', TX[3], 540, 400, 104, t, 11.3, 14.05, a2, C);
      text(g, 'small', TX[4], 540, 212, 82, t, 16, 99, f, C); text(g, F, TX[5], 540, 480, T, t, 20.3, 99, f, H); text(g, F, TX[6], 540, 755, T, t, 21.08, 99, f, H);
    } else {
      text(g, 'small', TX[0] + ' ' + TX[1], 960, 1000, 74, t, 3.2, 7.6, a1, C); text(g, 'small', TX[2] + ' ' + TX[3], 340, 160, 78, t, 10.65, 14.05, a2, L);
      text(g, 'small', TX[4], 112, 262, 78, t, 16, 99, f, L); text(g, F, TX[5], 104, 575, T, t, 20.3, 99, f, H); text(g, F, TX[6], 104, 860, T, t, 21.08, 99, f, H);
    }
  }
  function keepFont(){ try { localStorage.setItem('introFont', fi); } catch (e) {} }
  if (MAIN) { try { var sv = localStorage.getItem('introFont'); fi = sv === null ? -1 : (+sv || 0); } catch (e) { fi = -1; } sprite('small'); }
  /* 조각 받아 이어 붙이기 */
  function load(sh){
    if (URLS[sh]) return Promise.resolve(URLS[sh]);
    var u = [], i; for (i = 1; i <= PARTS; i++) u.push(base(sh) + '_' + i + '.bin?v=' + VER);
    function net(x){ return fetch(x).then(function(r){ if (!r.ok) throw new Error(r.status); return r; }); }
    function one(x){
      if (!window.caches) return net(x).then(function(r){ return r.arrayBuffer(); });
      return caches.open(STORE).then(function(c){ return c.match(x).then(function(h){ return h || net(x).then(function(r){ return c.put(x, r.clone()).catch(function(){}).then(function(){ return r; }); }); }); })
        .catch(function(){ return net(x); }).then(function(r){ return r.arrayBuffer(); });
    }
    return Promise.all(u.map(one)).then(function(a){ URLS[sh] = URL.createObjectURL(new Blob(a, {type:'video/mp4'})); return URLS[sh]; });
  }
  /* 예전 판 보관본 지우기 */
  try { if (window.caches) caches.open(STORE).then(function(c){ return c.keys().then(function(k){ k.forEach(function(r){ if (!/\/bg_[^?]*\?v=4|\/mom_[^?]*\?v=3/.test(r.url)) c.delete(r); }); }); }).catch(function(){}); } catch (e) {}
  function close(){
    if (!box) return; var b = box, v = vid; box = vid = null; clearTimeout(timer);
    document.removeEventListener('keydown', key, true); document.body.classList.remove('introOn'); b.classList.add('out');
    var n = 0, f = setInterval(function(){ n++; try { v.volume = Math.max(0, 1 - n / 13); } catch (e) {} if (n >= 13) { clearInterval(f); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} b.remove(); if (resume) { var r = resume; resume = null; try { r.play().catch(function(){}); } catch (e) {} } } }, 60);
  }
  function key(e){ if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } }
  function open(){
    if (box) return;
    var sh = shape(), me = box = document.createElement('div'); box.id = 'intro'; if (sh === 'P') box.className = 'p';
    box.innerHTML = '<div class="inPic" style="background-image:url(' + base(sh) + '.jpg?v=' + VER + ')"></div><video playsinline webkit-playsinline preload="auto" disablepictureinpicture></video>' + (MAIN ? '<canvas></canvas>' + (FONTS.length > 1 ? '<button class="inFont"></button>' : '') : '') + '<button class="inGo">▶ 눌러서 시작</button><button class="inSkip">건너뛰기 ▶</button><button class="inSnd">🔊 소리 켜고 보기</button>';
    document.body.appendChild(box); document.body.classList.add('introOn');
    var v = vid = box.querySelector('video');
    if (MAIN) {
      var cv = box.querySelector('canvas'), g = cv.getContext('2d'), fb = box.querySelector('.inFont'); cv.width = sh === 'P' ? 1080 : 1920; cv.height = sh === 'P' ? 1920 : 1080;
      fi = (fi + 1) % FONTS.length; keepFont(); FONTS.forEach(function(x){ sprite(x[0]); });     /* 열 때마다 다음 글씨 */
      var name = function(){ if (fb) fb.innerHTML = '<b>' + (fi + 1) + '/' + FONTS.length + ' ' + FONTS[fi][1] + '</b>다음 글씨 ▶'; }; name();
      if (fb) fb.onclick = function(e){ e.stopPropagation(); fi = (fi + 1) % FONTS.length; keepFont(); name(); if (!me.classList.contains('wait')) { try { v.currentTime = 19.9; } catch (x) {} } };
      (function tick(){ if (vid !== v && !me.isConnected) return; if (vid === v) draw(g, sh, me.classList.contains('wait') || !me.classList.contains('on') ? 27 : v.currentTime); requestAnimationFrame(tick); })();
    }
    function loud(e){ if (e) e.stopPropagation(); guard = Date.now() + 700; me.classList.remove('mute', 'wait'); v.muted = false; try { v.currentTime = 0; } catch (x) {} var p = v.play(); if (p) p.catch(function(){ if (vid === v && v.paused) blocked(); }); }
    function blocked(){ clearTimeout(timer); me.classList.remove('mute', 'on'); me.classList.add('pic', 'wait'); }   /* 자동 재생이 막힌 기기: 그림 + 눌러서 시작 */
    box.onclick = function(){ if (Date.now() <= guard) return; if (me.classList.contains('wait')) loud(); else close(); };
    box.querySelector('.inGo').onclick = loud; box.querySelector('.inSnd').onclick = loud;
    box.querySelector('.inSkip').onclick = function(e){ e.stopPropagation(); close(); };
    document.addEventListener('keydown', key, true);
    v.onplaying = function(){ clearTimeout(timer); me.classList.remove('wait'); me.classList.add('on'); };
    v.onpause = function(){ setTimeout(function(){ if (vid === v && v.paused && !v.ended && me.classList.contains('on')) blocked(); }, 600); };   /* 보는 중 기기가 멈춘 경우 */
    v.onended = close; v.onerror = function(){ if (vid === v) close(); };
    timer = setTimeout(function(){ if (vid === v) close(); }, 25000);     /* 인터넷이 아주 느리면 그냥 앱을 연다 */
    function run(src){
      if (vid !== v) return; v.src = src; var p = v.play();
      if (p) p.catch(function(){               /* 소리 있는 자동 재생이 막힌 기기 */
        if (vid !== v || !v.paused || v.error) return;
        if (O.tapStart) { blocked(); return; }
        v.muted = true; me.classList.add('mute'); var q = v.play(); if (q) q.catch(function(){ if (vid === v && v.paused && !v.error) blocked(); });
      });
    }
    if (URLS[sh]) run(URLS[sh]); else { var pt = setTimeout(function(){ if (!v.src) me.classList.add('pic'); }, 700); load(sh).then(function(s){ clearTimeout(pt); run(s); }).catch(function(){ if (vid === v) close(); }); }
  }
  window.introPlay = function(){ try { if (window.LP && LP.el && !LP.el.paused) { resume = LP.el; LP.el.pause(); } } catch (e) {} open(); };
  /* 열 때마다. 다른 화면 뒤에서 미리 열린 경우에는 화면에 보이는 순간 시작 */
  function start(){ if (document.hidden) document.addEventListener('visibilitychange', function f(){ if (!document.hidden) { document.removeEventListener('visibilitychange', f); open(); } }); else open(); }
  start();
  /* 앱을 끄지 않고 뒤로 보내 뒀다가 10분 넘어 다시 연 경우에도 나옴 (첫 화면이고 노래가 멈춰 있을 때만) */
  function idle(){ try { if (O.idle) return !!O.idle(); return document.body.classList.contains('home') && !(window.LP && LP.el && !LP.el.paused); } catch (e) { return false; } }
  var away = 0;
  document.addEventListener('visibilitychange', function(){
    if (document.hidden) { away = Date.now(); return; }
    var long = away && Date.now() - away > 600000; away = 0; if (long && idle()) open();
  });
})();
