/* 음악다방·엄마 노래방 인트로 — 앱을 열 때마다 나옴, 화면을 누르면 바로 넘어감.
   설정은 이 파일을 부르기 전에 window.INTRO 로 준다: {name:'main'|'mom', tapStart:true(소리가 막히면 소리 없이 틀지 않고 '눌러서 시작'을 보여 줌), idle:function(){ 첫 화면이고 노래가 멈춰 있으면 true }}
   영상은 깃허브 올리기 한도 때문에 조각으로 나눠 두고 여기서 이어 붙인다. 가로 L, 세워서 볼 때 P. 한 번 받으면 기기에 보관(kara-intro). */
(function(){
  var O = window.INTRO || {}, NAME = O.name || 'main', VER = '3', PARTS = 2, STORE = 'kara-intro';
  var box = null, vid = null, timer = 0, guard = 0, resume = null, URLS = {};
  function shape(){ return innerHeight > innerWidth ? 'P' : 'L'; }
  function base(sh){ return 'intro/' + NAME + '_' + sh; }
  var css = document.createElement('style'), BIG = O.big ? 1.35 : 1;
  css.textContent =
    '#intro{position:fixed;inset:0;z-index:99999;background:#1a0d12;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .8s;touch-action:manipulation;user-select:none;-webkit-user-select:none;font-family:-apple-system,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .4s}#intro.on video{opacity:1}' +
    '#intro button{border:0;font-weight:900;font-family:inherit;line-height:1;cursor:pointer;white-space:nowrap;margin:0}' +
    '#intro .inSkip{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));border:1px solid rgba(255,214,205,.55);border-radius:16px;background:rgba(26,13,18,.55);color:#ffe3da;font-size:' + Math.round(18 * BIG) + 'px;padding:14px 18px}' +
    '#intro .inGo,#intro .inSnd{display:none;position:absolute;left:50%;bottom:calc(5vh + env(safe-area-inset-bottom));transform:translateX(-50%);border-radius:99px;background:linear-gradient(180deg,#fff,#ffdcd2 60%,#f3b3ad);color:#6b1f35;box-shadow:0 8px 30px rgba(0,0,0,.55),0 0 30px rgba(255,170,165,.45);font-size:' + Math.round(23 * BIG) + 'px;padding:20px 34px}#intro.wait .inGo,#intro.mute .inSnd{display:block}' +
    '#intro .inPic{position:absolute;inset:0;background-position:center;background-size:contain;background-repeat:no-repeat;opacity:0;transition:opacity .5s}#intro.pic .inPic{opacity:1}#intro.on .inPic{opacity:0}' +
    '#intro.p{background:#0e060a}#intro.p video,#intro.p .inPic{height:auto;width:min(100%,calc(100vh * .5625));aspect-ratio:9/16;top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);-webkit-mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent)}' +
    'body.introOn{overflow:hidden}' +
    '#inBtn{white-space:nowrap;padding:12px 16px;font-size:17px}body:not(.home) #inBtn{display:none}@media (max-width:700px){#inBtn span{display:none}#inBtn{padding:10px 12px;font-size:22px}}';
  document.head.appendChild(css);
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
  try { if (window.caches) caches.open(STORE).then(function(c){ return c.keys().then(function(k){ k.forEach(function(r){ if (r.url.indexOf('v=' + VER) < 0) c.delete(r); }); }); }).catch(function(){}); } catch (e) {}
  function close(){
    if (!box) return; var b = box, v = vid; box = vid = null; clearTimeout(timer);
    document.removeEventListener('keydown', key, true); document.body.classList.remove('introOn'); b.classList.add('out');
    var n = 0, f = setInterval(function(){ n++; try { v.volume = Math.max(0, 1 - n / 13); } catch (e) {} if (n >= 13) { clearInterval(f); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} b.remove(); if (resume) { var r = resume; resume = null; try { r.play().catch(function(){}); } catch (e) {} } } }, 60);
  }
  function key(e){ if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } }
  function open(){
    if (box) return;
    var sh = shape(), me = box = document.createElement('div'); box.id = 'intro'; if (sh === 'P') box.className = 'p';
    box.innerHTML = '<div class="inPic" style="background-image:url(' + base(sh) + '.jpg?v=' + VER + ')"></div><video playsinline webkit-playsinline preload="auto" disablepictureinpicture></video><button class="inGo">▶ 눌러서 시작</button><button class="inSkip">건너뛰기 ▶</button><button class="inSnd">🔊 소리 켜고 보기</button>';
    document.body.appendChild(box); document.body.classList.add('introOn');
    var v = vid = box.querySelector('video');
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
