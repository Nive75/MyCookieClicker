export class SoundManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    getContext() {
        if (!this.enabled) return null;
        if (this.ctx) return this.ctx;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            return this.ctx;
        } catch (e) {
            return null;
        }
    }

    beep({ freq, duration = 0.1, type = "sine", volume = 0.25, when = 0 }) {
        const ctx = this.getContext();
        if (!ctx) return;

        if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
        }

        const t0 = ctx.currentTime + when;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(volume, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + duration);
    }

    playCookieClickSound() {
        const ctx = this.getContext();
        if (!ctx) return;
        this.beep({ freq: 420, duration: 0.06, type: "sine", volume: 0.18, when: 0 });
        this.beep({ freq: 620, duration: 0.06, type: "sine", volume: 0.12, when: 0.03 });
    }

    playGoldenCookieSound() {
        const ctx = this.getContext();
        if (!ctx) return;
        this.beep({ freq: 523.25, duration: 0.18, type: "sine", volume: 0.22, when: 0 });
        this.beep({ freq: 659.25, duration: 0.18, type: "triangle", volume: 0.16, when: 0 });
        this.beep({ freq: 1046.5, duration: 0.22, type: "sine", volume: 0.14, when: 0.12 });
    }

    playPurchaseSound() {
        const ctx = this.getContext();
        if (!ctx) return;
        this.beep({ freq: 1320, duration: 0.06, type: "triangle", volume: 0.18, when: 0 });
        this.beep({ freq: 1560, duration: 0.06, type: "triangle", volume: 0.16, when: 0.07 });
        this.beep({ freq: 1760, duration: 0.07, type: "triangle", volume: 0.14, when: 0.14 });
    }

    toggleSounds() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

