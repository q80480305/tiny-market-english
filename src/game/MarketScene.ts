import Phaser from 'phaser';

const sceneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#cceeff"/><stop offset="1" stop-color="#f3fbff"/></linearGradient><linearGradient id="hill" x2="0" y2="1"><stop stop-color="#a9dc9b"/><stop offset="1" stop-color="#73c47e"/></linearGradient></defs><rect width="1280" height="800" fill="url(#sky)"/><circle cx="1115" cy="108" r="74" fill="#ffe57c"/><circle cx="1115" cy="108" r="92" fill="#fff1a6" opacity=".4"/><g fill="#fff" opacity=".84"><path d="M120 183c0-27 39-37 55-12 10-39 72-33 75 10 35-3 42 42 7 45H129c-36-2-38-39-9-43ZM795 206c0-25 34-33 48-12 9-34 62-30 65 9 30-3 37 36 6 39H803c-31-2-33-33-8-36Z"/></g><path d="M0 545c180-112 340-99 504-4 183-154 383-111 514-5 92-50 171-47 262-10v274H0Z" fill="url(#hill)"/><path d="M0 665c197-100 339-83 513-10 216-123 425-83 767 11v134H0Z" fill="#79c784"/><g transform="translate(376 313)"><rect x="-24" y="65" width="576" height="265" rx="23" fill="#c77a50"/><rect x="0" y="93" width="528" height="234" rx="15" fill="#fff6df"/><path d="M-32 64h592l-26-58H-6Z" fill="#fffaf0"/><path d="M-6 9h66l-18 55H-30ZM126 9h66l-14 55H110ZM258 9h66l-9 55h-66ZM390 9h66l-2 55h-66ZM522 9h34l26 55h-72Z" fill="#f47769"/><rect x="-45" y="220" width="620" height="38" rx="13" fill="#b66d46"/><rect x="-56" y="269" width="642" height="65" rx="18" fill="#d58c56"/><path d="M-38 281h606" stroke="#f4c77b" stroke-width="9" stroke-linecap="round"/><g transform="translate(86 193)"><circle cx="0" cy="0" r="31" fill="#ef6468"/><path d="M0-28c-4-13 7-19 19-18M0-28c14-9 27-5 31 5" fill="none" stroke="#478b58" stroke-width="9" stroke-linecap="round"/></g><g transform="translate(220 193)"><path d="M-22-29c28-12 49 11 39 38-6 16-20 31-29 40-13-11-31-32-29-53 1-14 8-22 19-25Z" fill="#f3c64d" stroke="#d69b37" stroke-width="4"/></g><g transform="translate(354 193)" fill="#9476c7"><circle cx="-18" cy="-9" r="16"/><circle cx="8" cy="-9" r="16"/><circle cx="-31" cy="18" r="16"/><circle cx="-5" cy="18" r="16"/><circle cx="21" cy="18" r="16"/><circle cx="-18" cy="44" r="16"/><circle cx="8" cy="44" r="16"/></g><g transform="translate(468 193)"><circle r="31" fill="#f18b43"/><path d="M0-31c3-12 13-16 24-12" fill="none" stroke="#4a925d" stroke-width="8" stroke-linecap="round"/></g></g><g transform="translate(173 566)"><path d="M-72-42-61-148-10-96M15-96 65-148 74-40" fill="#b75d3a" stroke="#8e482f" stroke-width="12" stroke-linejoin="round"/><path d="m-49-66-4-54 28 38M28-82l25-39-3 58" fill="#f1935d"/><circle cy="0" r="82" fill="#d87949"/><ellipse cy="37" rx="57" ry="39" fill="#ffe6c9"/><circle cx="-27" cy="-6" r="8" fill="#352b32"/><circle cx="27" cy="-6" r="8" fill="#352b32"/><path d="m-9 20 9 9 9-9Z" fill="#4d3030"/></g><g transform="translate(1091 629)"><path d="M-75-30a75 75 0 0 1 150 0" fill="none" stroke="#ad7148" stroke-width="12"/><path d="M-86-23h172l-14 112h-144Z" fill="#d39155" stroke="#ad7148" stroke-width="7"/><path d="M-70 17h140M-66 53h132" stroke="#f1c17a" stroke-width="10" stroke-linecap="round"/><circle cx="-34" cy="-22" r="28" fill="#ef6468"/><path d="M-35-47c2-10 12-14 21-11" stroke="#478b58" stroke-width="6" fill="none"/><path d="M16-20c22-10 39 9 31 29-4 12-15 22-23 29-10-9-25-26-24-41 1-9 6-15 16-17Z" fill="#f3c64d"/></g><g fill="#fffdf0" opacity=".8"><path d="m308 394 4 11 11 4-11 4-4 11-4-11-11-4 11-4ZM964 396l3 9 9 3-9 4-3 9-4-9-9-4 9-3Z"/></g></svg>`;

export class MarketScene extends Phaser.Scene {
  private graphics?: Phaser.GameObjects.Graphics;

  constructor() { super('MarketScene'); }

  create(): void {
    this.graphics = this.add.graphics();
    this.graphics.setAlpha(0);
    const parent = this.game.canvas.parentElement;
    if (parent) {
      parent.style.backgroundColor = '#d8f2ff';
      parent.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(sceneSvg)}")`;
      parent.style.backgroundSize = 'cover';
      parent.style.backgroundPosition = 'center';
    }
    this.scale.on(Phaser.Scale.Events.RESIZE, () => this.graphics?.clear());
  }
}

export function createMarketGame(parent: HTMLElement): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.CANVAS,
    parent,
    transparent: true,
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: 1280,
      height: 800,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    render: { antialias: true, roundPixels: true },
    scene: [MarketScene],
    audio: { noAudio: true },
  });
}
