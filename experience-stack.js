(() => {
    const stack = document.querySelector("[data-stack]");
    const cards = stack ? Array.from(stack.querySelectorAll(".experience-card")) : [];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || cards.length < 2) return;

    const scalePerCard = .045;
    const maxDim = .35;
    const liftPerCard = 10;
    let frameRequested = false;

    const updateStack = () => {
        cards.forEach((card, index) => {
            let covered = 0;

            for (let nextIndex = index + 1; nextIndex < cards.length; nextIndex += 1) {
                const nextCard = cards[nextIndex];
                const nextStickyTop = parseFloat(window.getComputedStyle(nextCard).top);
                const distance = nextCard.getBoundingClientRect().top - nextStickyTop;
                const progress = Math.max(0, Math.min(1, 1 - distance / card.offsetHeight));
                covered += progress;
            }

            card.style.transform = `translateY(${-covered * liftPerCard}px) scale(${1 - covered * scalePerCard})`;
            card.querySelector(".experience-card__dim").style.opacity = String(Math.min(covered * .18, maxDim));
        });

        frameRequested = false;
    };

    const requestStackUpdate = () => {
        if (frameRequested) return;
        frameRequested = true;
        window.requestAnimationFrame(updateStack);
    };

    window.addEventListener("scroll", requestStackUpdate, { passive: true });
    window.addEventListener("resize", requestStackUpdate);
    requestStackUpdate();
})();
