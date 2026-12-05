(() => {
    const titles = Array.from(document.querySelectorAll(".blur-title"));
    const reveals = Array.from(document.querySelectorAll(".blur-in"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        titles.concat(reveals).forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const siblingIndexes = new Map();
    reveals.forEach((element) => {
        const parent = element.parentElement;
        const index = siblingIndexes.get(parent) || 0;
        element.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
        siblingIndexes.set(parent, index + 1);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .15 });

    reveals.forEach((element) => revealObserver.observe(element));

    const titleObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .3 });

    titles.forEach((element) => titleObserver.observe(element));

    const counters = document.querySelectorAll("[data-count]");
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = Number(counter.dataset.count);
            const suffix = counter.textContent.trim().slice(String(target).length);
            const startedAt = performance.now();
            const duration = 1200;

            const updateCounter = (now) => {
                const progress = Math.min((now - startedAt) / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                counter.textContent = `${Math.round(target * easedProgress)}${suffix}`;

                if (progress < 1) requestAnimationFrame(updateCounter);
            };

            requestAnimationFrame(updateCounter);
            observer.unobserve(counter);
        });
    }, { threshold: .5 });

    counters.forEach((counter) => counterObserver.observe(counter));
    document.documentElement.classList.add("motion-ready");
})();

/* Divide o rótulo em caracteres mantendo um nome único para leitores de tela. */
document.querySelectorAll("[data-roll]").forEach((label) => {
    const text = label.textContent.trim();

    const buildRow = (extraClass) => {
        const row = document.createElement("span");
        row.className = `roll__row ${extraClass}`.trim();
        row.setAttribute("aria-hidden", "true");
        [...text].forEach((character, index) => {
            const span = document.createElement("span");
            span.className = "char";
            span.style.setProperty("--i", index);
            span.textContent = character;
            row.appendChild(span);
        });
        return row;
    };

    const accessibleLabel = document.createElement("span");
    accessibleLabel.className = "sr-only";
    accessibleLabel.textContent = text;

    const roll = document.createElement("span");
    roll.className = "roll";
    roll.append(buildRow(""), buildRow("roll__row--clone"));

    label.textContent = "";
    label.append(accessibleLabel, roll);
});
