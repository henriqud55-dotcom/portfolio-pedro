/* recomendacoes.js — carrossel de recomendações
   Loop infinito + arrastar com inércia (mouse e toque) + deriva lenta que pausa no hover.
   Cartões laranja: a linha desenhada acompanha a posição do cartão na tela. */
(() => {
    const root = document.querySelector("[data-reco]");
    if (!root) return;

    const track = root.querySelector(".reco__track");
    if (!track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.classList.add("is-static"); // sem animação: vira uma faixa rolável
        return;
    }

    const originals = Array.from(track.children);
    const AUTO_SPEED = -32;      // px/s (negativo = anda para a esquerda)
    const MAX_FLING = 2600;      // limite da inércia após soltar
    let setWidth = 0;
    let x = 0;
    let velocity = AUTO_SPEED;
    let dragging = false;
    let hovering = false;
    let visible = true;
    let running = false;
    let lastTime = 0;
    let startPointer = 0;
    let startX = 0;
    let samples = [];
    let drawCards = [];

    const build = () => {
        track.querySelectorAll("[data-clone]").forEach((node) => node.remove());
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        setWidth = originals.reduce((sum, card) => sum + card.offsetWidth + gap, 0);
        if (!setWidth) return;

        const extraSets = Math.ceil(root.clientWidth / setWidth);
        for (let i = 0; i < extraSets; i += 1) {
            originals.forEach((card) => {
                const copy = card.cloneNode(true);
                copy.setAttribute("data-clone", "");
                copy.setAttribute("aria-hidden", "true");
                track.appendChild(copy);
            });
        }
        drawCards = Array.from(track.querySelectorAll(".reco-card--laranja"));
    };

    const wrap = () => {
        x %= setWidth;
        if (x > 0) x -= setWidth;
    };

    const updateLines = () => {
        const area = root.getBoundingClientRect();
        drawCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const p = (rect.left + rect.width / 2 - area.left) / area.width;
            const nearCenter = 1 - Math.min(1, Math.abs(p - 0.5) * 2);
            card.style.setProperty("--draw", (0.78 - nearCenter * 0.62).toFixed(3));
        });
    };

    const frame = (now) => {
        if (!running) return;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (!dragging) {
            const target = hovering ? 0 : AUTO_SPEED;
            velocity += (target - velocity) * Math.min(1, dt * 2.2);
            x += velocity * dt;
        }
        wrap();
        track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        updateLines();
        requestAnimationFrame(frame);
    };

    const start = () => {
        if (running || !visible || document.hidden) return;
        running = true;
        lastTime = performance.now();
        requestAnimationFrame(frame);
    };
    const stop = () => { running = false; };

    root.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        dragging = true;
        startPointer = event.clientX;
        startX = x;
        samples = [{ t: performance.now(), p: event.clientX }];
        root.classList.add("is-dragging");
        root.setPointerCapture(event.pointerId);
    });

    root.addEventListener("pointermove", (event) => {
        if (!dragging) return;
        x = startX + (event.clientX - startPointer);
        const now = performance.now();
        samples.push({ t: now, p: event.clientX });
        samples = samples.filter((sample) => now - sample.t < 110);
    });

    const release = () => {
        if (!dragging) return;
        dragging = false;
        root.classList.remove("is-dragging");
        if (samples.length > 1) {
            const first = samples[0];
            const last = samples[samples.length - 1];
            const dt = (last.t - first.t) / 1000;
            if (dt > 0) velocity = Math.max(-MAX_FLING, Math.min(MAX_FLING, (last.p - first.p) / dt));
        }
    };
    root.addEventListener("pointerup", release);
    root.addEventListener("pointercancel", release);

    root.addEventListener("pointerenter", (event) => { hovering = event.pointerType === "mouse"; });
    root.addEventListener("pointerleave", () => { hovering = false; });
    root.addEventListener("dragstart", (event) => event.preventDefault());

    root.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") velocity = -900;
        if (event.key === "ArrowLeft") velocity = 900;
    });

    if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            if (visible) start(); else stop();
        }).observe(root);
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    let resizeTimer;
    window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 200);
    });

    build();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    start();
})();
