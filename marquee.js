/* marquee.js — carrossel infinito (marcas e ferramentas)
   Uso no HTML:
   <div class="marquee" data-marquee data-speed="60">      (data-speed = pixels por segundo)
     <div class="marquee__track"><ul class="marquee__group"> ...<li>... </ul></div>
   </div>
   O script repete os itens até cobrir a largura, duplica o grupo para o loop ficar sem emenda
   e calcula a duração para a velocidade ser a mesma em qualquer tela. */
(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll("[data-marquee]").forEach((root) => {
        const track = root.querySelector(".marquee__track");
        const base = track && track.querySelector(".marquee__group");
        if (!base) return;

        const speed = Number(root.dataset.speed) || 60;
        const originals = Array.from(base.children).map((item) => item.cloneNode(true));

        const build = () => {
            // Recomeça do zero para poder reconstruir ao redimensionar a janela.
            track.querySelectorAll(".marquee__group:not(:first-child)").forEach((group) => group.remove());
            base.replaceChildren(...originals.map((item) => item.cloneNode(true)));
            root.classList.remove("is-ready", "is-static");

            if (reduceMotion) {
                root.classList.add("is-static");
                return;
            }

            // Garante que um grupo seja mais largo que a área visível (sem buracos no loop).
            let guard = 0;
            while (base.scrollWidth < root.clientWidth * 1.2 && guard < 8) {
                originals.forEach((item) => {
                    const copy = item.cloneNode(true);
                    copy.setAttribute("aria-hidden", "true");
                    base.appendChild(copy);
                });
                guard += 1;
            }

            const copy = base.cloneNode(true);
            copy.setAttribute("aria-hidden", "true");
            track.appendChild(copy);

            root.style.setProperty("--marquee-duration", `${(base.scrollWidth / speed).toFixed(2)}s`);
            root.classList.add("is-ready");
        };

        let resizeTimer;
        window.addEventListener("resize", () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(build, 200);
        });

        build();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    });
})();
