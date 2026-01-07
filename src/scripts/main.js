import '../style/style.css'
import { Game } from './game.js';


document.querySelector('#app').innerHTML = `
<h1>Welcome to my Cookie Clicker</h1>
<main id="game">
</main>
`;

const savedConfig = Game.load();
const game = new Game(savedConfig || {
  cookies: 0,
  passiveGain: 0,
  cursorCount: 0,
  totalEarned: 0,
});
 
game.start();
