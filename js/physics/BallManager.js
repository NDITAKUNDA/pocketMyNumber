import { GameConfig } from "../core/GameConfig.js";

export class BallManager {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.balls = [];
  }

  createBalls() {
    this.balls = [];

    this.balls.push({
      number: "CUE",
      x: this.width * 0.25,
      y: this.height / 2,
      vx: 0,
      vy: 0,
      color: "#ffffff",
      isCue: true,
    });

    const startX = this.width * 0.65;
    const startY = this.height / 2;
    const spacing = GameConfig.ballRadius * 2.2;

    let ballIndex = 0;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col <= row; col++) {
        if (ballIndex >= 10) break;

        const x = startX + row * spacing * 0.866;
        const y = startY + (col - row / 2) * spacing;

        this.balls.push({
          number: ballIndex,
          x: x,
          y: y,
          vx: 0,
          vy: 0,
          color: GameConfig.ballColors[ballIndex],
          isCue: false,
        });

        ballIndex++;
      }
    }

    return this.balls;
  }

  respawnBall(number, color) {
    let x, y, validPosition;
    let attempts = 0;

    do {
      x =
        GameConfig.ballRadius +
        Math.random() * (this.width - GameConfig.ballRadius * 2);
      y =
        GameConfig.ballRadius +
        Math.random() * (this.height - GameConfig.ballRadius * 2);
      validPosition = true;

      for (let ball of this.balls) {
        const dx = x - ball.x;
        const dy = y - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < GameConfig.ballRadius * 3) {
          validPosition = false;
          break;
        }
      }

      attempts++;
    } while (!validPosition && attempts < 100);

    this.balls.push({
      number: number,
      x: x,
      y: y,
      vx: 0,
      vy: 0,
      color: color,
      isCue: false,
    });
  }

  getCueBall() {
    return this.balls.find((b) => b.isCue);
  }

  removeBall(ball) {
    const index = this.balls.indexOf(ball);
    if (index > -1) {
      this.balls.splice(index, 1);
    }
  }

  resetCueBall() {
    const cueBall = this.getCueBall();
    if (cueBall) {
      cueBall.x = this.width * 0.25;
      cueBall.y = this.height / 2;
      cueBall.vx = 0;
      cueBall.vy = 0;
    }
  }
}
