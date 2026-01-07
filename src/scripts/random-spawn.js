export class RandomSpawn {
    constructor(container, onGoldenCookieClick, soundManager = null) {
        this.container = container;
        this.onGoldenCookieClick = onGoldenCookieClick;
        this.soundManager = soundManager;

        this.currentGoldenElement = null;
        this.currentTimeoutId = null;
    }

    getExcludedRects() {
        const excluded = [];
        const containerRect = this.container.getBoundingClientRect();
        const elements = [
            document.getElementById("shop-boutique"),
            document.getElementById("game-score"),
        ];

        for (const el of elements) {
            if (!el) continue;
            const r = el.getBoundingClientRect();
            excluded.push({
                left: r.left - containerRect.left,
                top: r.top - containerRect.top,
                right: r.right - containerRect.left,
                bottom: r.bottom - containerRect.top,
            });
        }

        return excluded;
    }

    rectsIntersect(a, b) {
        return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
    }

    getRandomPosition(size) {
        const rect = this.container.getBoundingClientRect();
        const maxLeft = Math.max(rect.width - size, 0);
        const maxTop = Math.max(rect.height - size, 0);
        const excluded = this.getExcludedRects();

        for (let i = 0; i < 40; i++) {
            const left = Math.random() * maxLeft;
            const top = Math.random() * maxTop;
            const candidate = { left, top, right: left + size, bottom: top + size };
            const blocked = excluded.some((ex) => this.rectsIntersect(candidate, ex));
            if (!blocked) return { left, top };
        }

        return { left: Math.random() * maxLeft, top: Math.random() * maxTop };
    }

    clearCurrentGoldenCookie() {
        if (this.currentTimeoutId !== null) {
            clearTimeout(this.currentTimeoutId);
            this.currentTimeoutId = null;
        }
        if (this.currentGoldenElement && this.currentGoldenElement.parentNode) {
            this.currentGoldenElement.parentNode.removeChild(this.currentGoldenElement);
        }
        this.currentGoldenElement = null;
    }

    spawnGoldenCookie(passiveGain) {
        if (!this.container || !(this.container instanceof HTMLElement)) {
            return;
        }

        this.clearCurrentGoldenCookie();

        const golden = document.createElement("img");
        golden.src = "https://media.slid.es/uploads/2691937/images/12073208/golden-cookie.png";
        golden.alt = "Golden cookie";
        golden.className = "golden-cookie";

        const size = 80;
        const { left, top } = this.getRandomPosition(size);
        golden.style.position = "absolute";
        golden.style.left = `${left}px`;
        golden.style.top = `${top}px`;

        golden.addEventListener("click", () => {
            if (this.soundManager) {
                this.soundManager.playGoldenCookieSound();
            }
            
            if (typeof this.onGoldenCookieClick === "function") {
                const maxBonus = Math.max(passiveGain * 1000, 1);
                const amount = Math.floor(Math.random() * maxBonus) + 1;
                this.onGoldenCookieClick(amount);
            }
            this.clearCurrentGoldenCookie();
        });

        this.container.append(golden);
        this.currentGoldenElement = golden;

        this.currentTimeoutId = setTimeout(() => {
            this.clearCurrentGoldenCookie();
        }, 5000);
    }
}