(() => {
  "use strict";
  const audio = document.getElementById("backgroundMusic");
  const button = document.getElementById("musicControl");
  const status = document.getElementById("musicStatus");
  const opener = document.getElementById("openInvite");
  const source = audio?.dataset.src?.trim();
  // No audio file is bundled. Keep every music control hidden until a source is configured.
  if (!source || !button || !status || !opener) return;
  const volume = .35;
  const track = "Quiero vivir en los valles, de Leo Dan";
  let desired = false;
  let unavailable = false;
  let attempt = 0;
  let fade = 0;

  function stopFade() {
    cancelAnimationFrame(fade);
    fade = 0;
  }
  function render() {
    const playing = !audio.paused && !audio.ended;
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    const label = playing ? "Pausar música" : (desired ? "Cargando música…" : "Activar música");
    status.textContent = label;
    button.setAttribute("aria-label", (desired ? "Pausar" : "Reproducir") + " música de fondo: " + track);
  }
  function fadeIn() {
    stopFade();
    // iOS may leave volume under the device's exclusive control.
    try {
      audio.volume = 0;
      if (audio.volume !== 0) return;
    } catch (_) { return; }
    const start = performance.now();
    function frame(now) {
      if (!desired || audio.paused) return;
      const f = Math.min(1, (now - start) / 1200);
      audio.volume = volume * f;
      if (f < 1) fade = requestAnimationFrame(frame);
    }
    fade = requestAnimationFrame(frame);
  }
  function play() {
    if (unavailable) return;
    desired = true;
    const id = ++attempt;
    stopFade();
    if (!audio.getAttribute("src")) audio.src = source;
    try { audio.volume = volume; } catch (_) {}
    // The call itself is synchronous with the guest's tap (mobile autoplay policies).
    let pending;
    try { pending = audio.play(); } catch (_) { desired = false; render(); return; }
    render();
    Promise.resolve(pending).then(() => {
      if (id !== attempt || !desired) return;
      fadeIn();
      render();
    }).catch(() => {
      if (id !== attempt) return;
      desired = false;
      render();
    });
  }
  function pause() {
    desired = false;
    ++attempt;
    stopFade();
    audio.pause();
    render();
  }
  function show() {
    if (!unavailable) { button.hidden = false; render(); }
  }
  button.addEventListener("click", () => desired || !audio.paused ? pause() : play());
  opener.addEventListener("click", () => { show(); play(); }, {once:true});
  // Hash links may skip the cover without a user gesture; require a deliberate tap.
  if (!document.body.classList.contains("entry-active")) show();
  audio.addEventListener("playing", render);
  audio.addEventListener("pause", () => { desired = false; stopFade(); render(); });
  audio.addEventListener("error", () => {
    unavailable = true; desired = false; ++attempt; stopFade();
    button.hidden = true;
  });
})();
