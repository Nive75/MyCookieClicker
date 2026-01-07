import { ClickableArea } from "./clickable-area";
import { Shop } from "./shop";
import { RandomSpawn } from "./random-spawn";
import { SoundManager } from "./sound-manager";
import "../style/game.css";

export class Game {
  cookies = 0;
  passiveGain = 0;
  totalEarned = 0;

  gameElement = null;
  scoreElement = null;
  clickableArea = null;
  shop = null;
  passiveIntervalId = null;
  randomSpawn = null;
  goldenSpawnIntervalId = null;
  saveIntervalId = null;
  soundManager = null;

  constructor(config = {}) {
    this.cookies = config.cookies || 0;
    this.passiveGain = config.passiveGain || 0;
    this.totalEarned = typeof config.totalEarned === "number" ? config.totalEarned : this.cookies;
    this.gameElement = document.querySelector("#game");
    
    this.soundManager = new SoundManager();
    
    this.clickableArea = new ClickableArea(
      this.gameElement,
      this.onClickableAreaClick,
      this.soundManager
    );

    this.shop = new Shop(this.gameElement, this.onBuyCursor, config.cursorCount || 0);
    this.randomSpawn = new RandomSpawn(this.gameElement, this.onGoldenCookieClick, this.soundManager);
  }

  start() {
    this.render();

    this.passiveIntervalId = setInterval(() => {
      if (this.passiveGain > 0) {
        this.cookies += this.passiveGain;
        this.totalEarned += this.passiveGain;
        window.requestAnimationFrame(() => {
          this.updateScore();
          this.shop.updateButtonState(this.cookies);
        });
      }
    }, 1000);

    this.goldenSpawnIntervalId = setInterval(() => {
      this.randomSpawn.spawnGoldenCookie(this.passiveGain);
    }, 15000);

    this.saveIntervalId = setInterval(() => {
      this.save();
    }, 5000);
  }

  render() {
    this.renderScore();
    this.clickableArea.render();
    this.updateScore();
    this.shop.render();
    this.shop.updateButtonState(this.cookies);
  }

  onBuyCursor = (price, currentCount) => {
    if (this.cookies < price) {
      return false;
    }

    this.cookies -= price;
    this.passiveGain += 0.1;

    if (this.soundManager) {
      this.soundManager.playPurchaseSound();
    }

    window.requestAnimationFrame(() => {
      this.updateScore();
      this.shop.updateButtonState(this.cookies);
    });

    this.save();

    return true;
  };

  onGoldenCookieClick = (amount) => {
    this.cookies += amount;
    this.totalEarned += amount;
    window.requestAnimationFrame(() => {
      this.updateScore();
    });
    this.save();
  };

  renderScore() {
    this.scoreElement = document.createElement("section");
    this.scoreElement.id = "game-score";
    this.gameElement.append(this.scoreElement);
    this.updateScore();
  }

  updateScore() {
    this.scoreElement.classList.add("score-update");
    setTimeout(() => {
      this.scoreElement.classList.remove("score-update");
    }, 300);
    
    this.scoreElement.innerHTML = `
        <span class="score-cookies">${this.cookies.toFixed(1)} cookies</span>
        <span class="score-passive">${this.passiveGain.toFixed(1)} cookies / sec</span>
    `;

    const totalEl = document.getElementById("total-earned");
    if (totalEl) {
      totalEl.textContent = `Total gagné : ${this.totalEarned.toFixed(1)} cookies`;
    }
  }

  onClickableAreaClick = () => {
    this.cookies += 1;
    this.totalEarned += 1;
    window.requestAnimationFrame(() => {
      this.updateScore();
      this.shop.updateButtonState(this.cookies);
    });
    this.save();
  };

  save() {
    const config = {
      cookies: this.cookies,
      passiveGain: this.passiveGain,
      cursorCount: this.shop.cursorCount,
      totalEarned: this.totalEarned,
    };
    localStorage.setItem("cookieClickerSave", JSON.stringify(config));
  }

  static load() {
    const savedData = localStorage.getItem("cookieClickerSave");
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        console.error("Erreur lors du chargement de la sauvegarde:", e);
        return null;
      }
    }
    return null;
  }
}