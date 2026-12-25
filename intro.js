/* 음악다방 노래방 인트로 — 앱을 열 때마다 나옴, 화면을 누르면 바로 넘어감. 영상: intro.mp4, 그림: intro.jpg */
(function(){
  var SRC = 'intro.mp4?v=1', box = null, vid = null, timer = 0, picT = 0, guard = 0, resume = null;
  var css = document.createElement('style');
  css.textContent =
    '#intro{position:fixed;inset:0;z-index:99999;background:#1a0d12;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .6s;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video{width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .4s}#intro.on video{opacity:1}' +
    '#intro .inSkip{position:absolute;right:calc(16px + env(safe-area-inset-right));top:calc(16px + env(safe-area-inset-top));border:1px solid rgba(240,207,138,.6);border-radius:14px;background:rgba(26,13,18,.6);color:#f0cf8a;font-size:18px;font-weight:800;line-height:1;font-family:inherit;padding:14px 18px;cursor:pointer}' +
    '#intro .inSnd{display:none;position:absolute;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);border:0;border-radius:99px;background:linear-gradient(135deg,#f0cf8a,#b98d3e);color:#2a1219;font-size:21px;font-weight:900;font-family:inherit;padding:17px 28px;cursor:pointer;white-space:nowrap;box-shadow:0 6px 24px rgba(0,0,0,.5)}' +
    '#intro.mute .inSnd{display:block}' +
    '#intro .inGo{display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:0;border-radius:99px;background:linear-gradient(135deg,#f0cf8a,#b98d3e);color:#2a1219;font-size:25px;font-weight:900;font-family:inherit;padding:21px 34px;cursor:pointer;white-space:nowrap;box-shadow:0 8px 30px rgba(0,0,0,.6)}#intro.wait .inGo{display:block}' +
    '#intro .inPic{position:absolute;inset:0;background:url(intro.jpg?v=1) center/contain no-repeat;opacity:0;transition:opacity .5s}#intro.pic .inPic{opacity:1}#intro.on .inPic{opacity:0}' +
    'body.introOn{overflow:hidden}' +
    '#inBtn{white-space:nowrap;padding:12px 16px;font-size:17px}body:not(.home) #inBtn{display:none}@media (max-width:700px){#inBtn span{display:none}#inBtn{padding:10px 12px;font-size:22px}}';
  document.head.appendChild(css);
  function close(){
    if (!box) return; var b = box, v = vid; box = vid = null; clearTimeout(timer); clearTimeout(picT);
    document.removeEventListener('keydown', key, true); document.body.classList.remove('introOn'); b.classList.add('out');
    var n = 0, f = setInterval(function(){ n++; try { v.volume = Math.max(0, 1 - n / 10); } catch (e) {} if (n >= 10) { clearInterval(f); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} b.remove(); if (resume) { var r = resume; resume = null; try { r.play().catch(function(){}); } catch (e) {} } } }, 60);
  }
  function key(e){ if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } }
  function open(){
    if (box) return;
    box = document.createElement('div'); box.id = 'intro';
    box.innerHTML = '<video playsinline webkit-playsinline preload="auto" disablepictureinpicture></video><div class="inPic"></div><button class="inGo">▶ 눌러서 시작</button><button class="inSkip">건너뛰기 ▶</button><button class="inSnd">🔊 소리 켜고 보기</button>';
    document.body.appendChild(box); document.body.classList.add('introOn');
    var me = box, v = vid = box.querySelector('video');
    function loud(e){ if (e) e.stopPropagation(); guard = Date.now() + 700; me.classList.remove('mute', 'wait'); v.muted = false; try { v.currentTime = 0; } catch (x) {} var p = v.play(); if (p) p.catch(function(){ if (vid === v && v.paused) blocked(); }); }
    function blocked(){ clearTimeout(timer); me.classList.remove('mute', 'on'); me.classList.add('pic', 'wait'); }   /* 자동 재생이 아예 막힌 기기: 그림 + 눌러서 시작 */
    box.onclick = function(){ if (Date.now() <= guard) return; if (me.classList.contains('wait')) loud(); else close(); };
    box.querySelector('.inGo').onclick = loud;
    box.querySelector('.inSkip').onclick = function(e){ e.stopPropagation(); close(); };
    box.querySelector('.inSnd').onclick = loud;
    document.addEventListener('keydown', key, true);
    v.onplaying = function(){ clearTimeout(timer); clearTimeout(picT); me.classList.remove('wait'); me.classList.add('on'); };
    v.onpause = function(){ setTimeout(function(){ if (vid === v && v.paused && !v.ended && me.classList.contains('on')) blocked(); }, 600); };   /* 보는 중 기기가 멈춘 경우 */
    v.onended = close; v.onerror = function(){ if (vid === v) close(); };
    picT = setTimeout(function(){ me.classList.add('pic'); }, 900);      /* 받는 동안에는 가게 그림을 보여 줌 */
    timer = setTimeout(function(){ if (vid === v) close(); }, 20000);     /* 인터넷이 아주 느리면 그냥 앱을 연다 */
    v.src = SRC;
    var p = v.play();
    if (p) p.catch(function(){               /* 소리 있는 자동 재생이 막힌 기기: 소리 없이 틀고 버튼을 보여 줌 */
      if (vid !== v || !v.paused || v.error) return;
      v.muted = true; me.classList.add('mute'); var q = v.play(); if (q) q.catch(function(){ if (vid === v && v.paused && !v.error) blocked(); });
    });
  }
  window.introPlay = function(){ try { if (window.LP && LP.el && !LP.el.paused) { resume = LP.el; LP.el.pause(); } } catch (e) {} open(); };
  /* 열 때마다. 다른 화면 뒤에서 미리 열린 경우에는 화면에 보이는 순간 시작 */
  function start(){ if (document.hidden) document.addEventListener('visibilitychange', function f(){ if (!document.hidden) { document.removeEventListener('visibilitychange', f); open(); } }); else open(); }
  start();
  /* 앱을 끄지 않고 뒤로 보내 뒀다가 10분 넘어 다시 연 경우에도 나옴 (첫 화면이고 음악이 멈춰 있을 때만) */
  var away = 0;
  document.addEventListener('visibilitychange', function(){
    if (document.hidden) { away = Date.now(); return; }
    var long = away && Date.now() - away > 600000, busy = false; away = 0;
    try { busy = !!(window.LP && LP.el && !LP.el.paused); } catch (e) {}
    if (long && !busy && document.body.classList.contains('home')) open();
  });
})();
