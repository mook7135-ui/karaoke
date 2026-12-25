/* 음악다방 노래방 인트로 — 하루에 한 번, 화면을 누르면 바로 넘어감. 영상: intro.mp4 */
(function(){
  var SRC = 'intro.mp4?v=1', box = null, vid = null, timer = 0, guard = 0, resume = null;
  function today(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function seen(){ try { return localStorage.getItem('introDay') === today(); } catch (e) { return false; } }
  function mark(){ try { localStorage.setItem('introDay', today()); } catch (e) {} }
  var css = document.createElement('style');
  css.textContent =
    '#intro{position:fixed;inset:0;z-index:99999;background:#1a0d12;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:opacity .6s;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '#intro.out{opacity:0;pointer-events:none}' +
    '#intro video{width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .4s}#intro.on video{opacity:1}' +
    '#intro .inSkip{position:absolute;right:calc(16px + env(safe-area-inset-right));top:calc(16px + env(safe-area-inset-top));border:1px solid rgba(240,207,138,.6);border-radius:14px;background:rgba(26,13,18,.6);color:#f0cf8a;font-size:18px;font-weight:800;line-height:1;font-family:inherit;padding:14px 18px;cursor:pointer}' +
    '#intro .inSnd{display:none;position:absolute;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);border:0;border-radius:99px;background:linear-gradient(135deg,#f0cf8a,#b98d3e);color:#2a1219;font-size:21px;font-weight:900;font-family:inherit;padding:17px 28px;cursor:pointer;white-space:nowrap;box-shadow:0 6px 24px rgba(0,0,0,.5)}' +
    '#intro.mute .inSnd{display:block}' +
    'body.introOn{overflow:hidden}' +
    '#inBtn{white-space:nowrap;padding:12px 16px;font-size:17px}body:not(.home) #inBtn{display:none}@media (max-width:700px){#inBtn span{display:none}#inBtn{padding:10px 12px;font-size:22px}}';
  document.head.appendChild(css);
  function close(){
    if (!box) return; var b = box, v = vid; box = vid = null; clearTimeout(timer);
    document.removeEventListener('keydown', key, true); document.body.classList.remove('introOn'); b.classList.add('out');
    var n = 0, f = setInterval(function(){ n++; try { v.volume = Math.max(0, 1 - n / 10); } catch (e) {} if (n >= 10) { clearInterval(f); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} b.remove(); if (resume) { var r = resume; resume = null; try { r.play().catch(function(){}); } catch (e) {} } } }, 60);
  }
  function key(e){ if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close(); } }
  function open(){
    if (box) return;
    box = document.createElement('div'); box.id = 'intro';
    box.innerHTML = '<video playsinline webkit-playsinline preload="auto" disablepictureinpicture></video><button class="inSkip">건너뛰기 ▶</button><button class="inSnd">🔊 소리 켜고 보기</button>';
    document.body.appendChild(box); document.body.classList.add('introOn');
    var me = box, v = vid = box.querySelector('video');
    box.onclick = function(){ if (Date.now() > guard) close(); };
    box.querySelector('.inSkip').onclick = function(e){ e.stopPropagation(); close(); };
    box.querySelector('.inSnd').onclick = function(e){ e.stopPropagation(); guard = Date.now() + 700; me.classList.remove('mute'); v.muted = false; try { v.currentTime = 0; } catch (x) {} var p = v.play(); if (p) p.catch(function(){}); };
    document.addEventListener('keydown', key, true);
    v.onplaying = function(){ clearTimeout(timer); me.classList.add('on'); mark(); };
    v.onended = close; v.onerror = function(){ if (vid === v) close(); };
    timer = setTimeout(close, 6000);          /* 인터넷이 느려 6초 안에 안 나오면 그냥 앱을 연다 */
    v.src = SRC;
    var p = v.play();
    if (p) p.catch(function(e){               /* 소리 있는 자동 재생이 막힌 기기: 소리 없이 틀고 버튼을 보여 줌 */
      if (vid !== v || e.name !== 'NotAllowedError') return;
      v.muted = true; me.classList.add('mute'); var q = v.play(); if (q) q.catch(function(){ if (vid === v) close(); });
    });
  }
  window.introPlay = function(){ try { if (window.LP && LP.el && !LP.el.paused) { resume = LP.el; LP.el.pause(); } } catch (e) {} open(); };
  if (!seen()) open();
})();
