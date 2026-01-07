	
import CookieIMG from "../assets/cookie.png";
 
export class ClickableArea {
  gameElement = null;
  onClick = null;
  soundManager = null;
 
  constructor(gameElement, onClick, soundManager = null) {
    this.gameElement = gameElement;
    this.onClick = onClick;
    this.soundManager = soundManager;
  }

  createParticle(event) {
    const particle = document.createElement("div");
    particle.className = "cookie-particle";
    const rect = this.clickableAreaElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    const angle = Math.random() * 360 * (Math.PI / 180);
    const distance = 80 + Math.random() * 40;
    const translateX = Math.cos(angle) * distance;
    const translateY = Math.sin(angle) * distance;
    
    particle.style.setProperty("--translate-x", `${translateX}px`);
    particle.style.setProperty("--translate-y", `${translateY}px`);
    
    this.clickableAreaElement.appendChild(particle);
    
    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, 1000);
  }
 
render() {
    this.clickableAreaElement = document.createElement("section");
    this.clickableAreaElement.id = "game-clickable-area";
    this.clickableAreaElement.innerHTML = `
        <img id="cookie" src=${CookieIMG} width="256px" height="256px" alt="An awesome cookie." />
        <div id="total-earned" class="total-earned">Total gagné : 0.0 cookies</div>
    `;
    this.clickableAreaElement.addEventListener("click", (event) => {
      window.requestAnimationFrame(() => {
        this.clickableAreaElement.classList.add("active");
        setTimeout(() => {
          window.requestAnimationFrame(() => {
            this.clickableAreaElement.classList.remove("active");
          });
        }, 100);
      });
      
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          this.createParticle(event);
        }, i * 20);
      }
      
      if (this.soundManager) {
        this.soundManager.playCookieClickSound();
      }
      
      this.onClick();
    });
    this.gameElement.append(this.clickableAreaElement);
}
} 