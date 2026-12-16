import Phaser from 'phaser';

export class MarketScene extends Phaser.Scene {
  private art?: Phaser.GameObjects.Graphics;
  private width = 0;
  private height = 0;

  constructor() {
    super('MarketScene');
  }

  create(): void {
    this.art = this.add.graphics();
    this.scale.on(Phaser.Scale.Events.RESIZE, this.paint, this);
    this.paint();
  }

  private paint(): void {
    if (!this.art) return;
    this.width = this.scale.width;
    this.height = this.scale.height;
    const g = this.art;
    const w = this.width;
    const h = this.height;
    g.clear();

    g.fillGradientStyle(0xcceeff, 0xcceeff, 0xf3fbff, 0xf3fbff, 1);
    g.fillRect(0, 0, w, h);

    g.fillStyle(0xffe57c, 1);
    g.fillCircle(w * 0.88, h * 0.12, Math.min(w, h) * 0.08);
    g.fillStyle(0xfff1a6, 0.64);
    g.fillCircle(w * 0.88, h * 0.12, Math.min(w, h) * 0.105);

    this.cloud(w * 0.17, h * 0.16, Math.min(w, h) * 0.06);
    this.cloud(w * 0.65, h * 0.22, Math.min(w, h) * 0.045);

    g.fillStyle(0xa9dc9b, 1);
    g.fillEllipse(w * 0.18, h * 0.68, w * 0.62, h * 0.42);
    g.fillStyle(0x8fd18e, 1);
    g.fillEllipse(w * 0.83, h * 0.72, w * 0.62, h * 0.44);
    g.fillStyle(0x79c784, 1);
    g.fillEllipse(w * 0.5, h * 1.02, w * 1.3, h * 0.68);

    const mobile = w < 700;
    const standWidth = mobile ? w * 0.74 : Math.min(530, w * 0.43);
    const standHeight = mobile ? h * 0.34 : Math.min(300, h * 0.48);
    const sx = w / 2 - standWidth / 2;
    const sy = h * (mobile ? 0.52 : 0.47);
    this.drawStand(sx, sy, standWidth, standHeight);

    if (!mobile) {
      this.drawFox(w * 0.13, h * 0.72, Math.min(w, h) * 0.12);
      this.drawBasket(w * 0.86, h * 0.81, Math.min(w, h) * 0.15);
    } else {
      this.drawBasket(w * 0.85, h * 0.82, Math.min(w, h) * 0.12);
    }
  }

  private cloud(x: number, y: number, radius: number): void {
    const g = this.art!;
    g.fillStyle(0xffffff, 0.82);
    g.fillCircle(x - radius * 0.5, y, radius * 0.68);
    g.fillCircle(x + radius * 0.2, y - radius * 0.22, radius * 0.9);
    g.fillCircle(x + radius * 0.95, y + radius * 0.04, radius * 0.62);
    g.fillRoundedRect(x - radius * 0.8, y, radius * 2.1, radius * 0.56, radius * 0.25);
  }

  private drawStand(x: number, y: number, w: number, h: number): void {
    const g = this.art!;
    const roofY = y;
    g.fillStyle(0x9a563b, 1);
    g.fillRoundedRect(x - w * 0.06, roofY + h * 0.18, w * 1.12, h * 0.12, 10);
    g.fillStyle(0xfffaf0, 1);
    g.fillRoundedRect(x, roofY, w, h * 0.2, 14);
    const stripeWidth = w / 8;
    for (let index = 0; index < 8; index += 1) {
      if (index % 2 === 0) {
        g.fillStyle(0xf47769, 1);
        g.fillTriangle(x + index * stripeWidth, roofY + h * 0.015, x + (index + 1) * stripeWidth, roofY + h * 0.015, x + (index + 1) * stripeWidth - 5, roofY + h * 0.2);
        g.fillTriangle(x + index * stripeWidth, roofY + h * 0.015, x + index * stripeWidth + 5, roofY + h * 0.2, x + index * stripeWidth, roofY + h * 0.2);
      }
    }
    g.fillStyle(0xc77a50, 1);
    g.fillRect(x + w * 0.06, roofY + h * 0.21, w * 0.045, h * 0.63);
    g.fillRect(x + w * 0.895, roofY + h * 0.21, w * 0.045, h * 0.63);
    g.fillStyle(0xb66d46, 1);
    g.fillRoundedRect(x - w * 0.045, roofY + h * 0.58, w * 1.09, h * 0.13, 8);
    g.fillStyle(0xd58c56, 1);
    g.fillRoundedRect(x - w * 0.065, roofY + h * 0.72, w * 1.13, h * 0.2, 10);
    g.fillStyle(0xf4c77b, 1);
    g.fillRoundedRect(x - w * 0.035, roofY + h * 0.75, w * 1.07, h * 0.035, 5);
    this.drawProduce(x + w * 0.22, roofY + h * 0.58, h * 0.12, 0xf16268);
    this.drawProduce(x + w * 0.42, roofY + h * 0.56, h * 0.13, 0xffbd49);
    this.drawProduce(x + w * 0.62, roofY + h * 0.57, h * 0.12, 0x9b80ce);
    this.drawProduce(x + w * 0.79, roofY + h * 0.56, h * 0.13, 0x63bd77);
  }

  private drawProduce(x: number, y: number, r: number, color: number): void {
    const g = this.art!;
    g.fillStyle(color, 1);
    g.fillCircle(x - r * 0.22, y, r * 0.58);
    g.fillCircle(x + r * 0.22, y, r * 0.58);
    g.fillTriangle(x - r * 0.75, y + r * 0.12, x + r * 0.75, y + r * 0.12, x, y + r * 1.12);
    g.fillStyle(0x438c58, 1);
    g.fillEllipse(x, y - r * 0.55, r * 0.9, r * 0.28);
    g.fillStyle(0x78c986, 1);
    g.fillEllipse(x + r * 0.27, y - r * 0.67, r * 0.55, r * 0.22);
  }

  private drawFox(x: number, y: number, r: number): void {
    const g = this.art!;
    g.fillStyle(0xb75d3a, 1);
    g.fillTriangle(x - r * 0.84, y - r * 0.58, x - r * 0.45, y - r * 1.42, x - r * 0.05, y - r * 0.48);
    g.fillTriangle(x + r * 0.05, y - r * 0.48, x + r * 0.47, y - r * 1.42, x + r * 0.84, y - r * 0.58);
    g.fillStyle(0xf1935d, 1);
    g.fillTriangle(x - r * 0.59, y - r * 0.65, x - r * 0.45, y - r * 1.16, x - r * 0.25, y - r * 0.57);
    g.fillTriangle(x + r * 0.25, y - r * 0.57, x + r * 0.45, y - r * 1.16, x + r * 0.59, y - r * 0.65);
    g.fillStyle(0xd87949, 1);
    g.fillCircle(x, y, r * 0.92);
    g.fillStyle(0xffe6c9, 1);
    g.fillEllipse(x, y + r * 0.34, r * 1.24, r * 0.78);
    g.fillStyle(0x352b32, 1);
    g.fillCircle(x - r * 0.3, y - r * 0.04, r * 0.11);
    g.fillCircle(x + r * 0.3, y - r * 0.04, r * 0.11);
    g.fillStyle(0x4d3030, 1);
    g.fillTriangle(x - r * 0.11, y + r * 0.2, x + r * 0.11, y + r * 0.2, x, y + r * 0.32);
  }

  private drawBasket(x: number, y: number, r: number): void {
    const g = this.art!;
    g.lineStyle(Math.max(5, r * 0.12), 0xad7148, 1);
    g.strokeCircle(x, y - r * 0.12, r * 0.56);
    g.fillStyle(0xd39155, 1);
    g.fillRoundedRect(x - r * 0.72, y, r * 1.44, r * 0.76, 10);
    g.fillStyle(0xf1c17a, 1);
    g.fillRect(x - r * 0.58, y + r * 0.18, r * 1.16, r * 0.06);
    g.fillRect(x - r * 0.58, y + r * 0.45, r * 1.16, r * 0.06);
    this.drawProduce(x - r * 0.28, y - r * 0.05, r * 0.28, 0xf16268);
    this.drawProduce(x + r * 0.16, y - r * 0.12, r * 0.28, 0xffbd49);
  }
}

export function createMarketGame(parent: HTMLElement): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.CANVAS,
    parent,
    backgroundColor: '#cceeff',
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
