import { GameConfig } from "../core/GameConfig.js";
import { SoundManager } from "../utils/SoundManager.js";

export class PhysicsEngine {
  constructor(width, height, settingsManager = null) {
    this.width = width;
    this.height = height;
    this.settingsManager = settingsManager;
    this.pockets = this.createPockets();
  }

  createPockets() {
    return [
      { x: 25, y: 25 },
      { x: this.width / 2, y: 25 },
      { x: this.width - 25, y: 25 },
      { x: 25, y: this.height - 25 },
      { x: this.width / 2, y: this.height - 25 },
      { x: this.width - 25, y: this.height - 25 },
    ];
  }

  updatePhysics(balls) {
    let anyMoving = false;

    for (let ball of balls) {
      ball.vx *= GameConfig.friction;
      ball.vy *= GameConfig.friction;

      if (Math.abs(ball.vx) < GameConfig.minVelocity) ball.vx = 0;
      if (Math.abs(ball.vy) < GameConfig.minVelocity) ball.vy = 0;

      ball.x += ball.vx;
      ball.y += ball.vy;

      this.handleWallCollisions(ball);

      if (ball.vx !== 0 || ball.vy !== 0) {
        anyMoving = true;
      }
    }

    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        this.checkBallCollision(balls[i], balls[j]);
      }
    }

    return anyMoving;
  }

  handleWallCollisions(ball) {
    const railWidth = GameConfig.railWidth;

    if (ball.x - GameConfig.ballRadius < railWidth) {
      ball.x = railWidth + GameConfig.ballRadius;
      ball.vx *= -GameConfig.cushionBounce;
      SoundManager.playCollision();
      if (this.settingsManager)
        this.settingsManager.triggerVibration("collision");
    }
    if (ball.x + GameConfig.ballRadius > this.width - railWidth) {
      ball.x = this.width - railWidth - GameConfig.ballRadius;
      ball.vx *= -GameConfig.cushionBounce;
      SoundManager.playCollision();
      if (this.settingsManager)
        this.settingsManager.triggerVibration("collision");
    }
    if (ball.y - GameConfig.ballRadius < railWidth) {
      ball.y = railWidth + GameConfig.ballRadius;
      ball.vy *= -GameConfig.cushionBounce;
      SoundManager.playCollision();
      if (this.settingsManager)
        this.settingsManager.triggerVibration("collision");
    }
    if (ball.y + GameConfig.ballRadius > this.height - railWidth) {
      ball.y = this.height - railWidth - GameConfig.ballRadius;
      ball.vy *= -GameConfig.cushionBounce;
      SoundManager.playCollision();
      if (this.settingsManager)
        this.settingsManager.triggerVibration("collision");
    }
  }

  checkBallCollision(ball1, ball2) {
    const dx = ball2.x - ball1.x;
    const dy = ball2.y - ball1.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < GameConfig.ballRadius * 2) {
      SoundManager.playCollision();
      if (this.settingsManager)
        this.settingsManager.triggerVibration("collision");

      const angle = Math.atan2(dy, dx);
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);

      const pos1 = { x: 0, y: 0 };
      const pos2 = this.rotate(dx, dy, sin, cos, true);

      const vel1 = this.rotate(ball1.vx, ball1.vy, sin, cos, true);
      const vel2 = this.rotate(ball2.vx, ball2.vy, sin, cos, true);

      const vxTotal = vel1.x - vel2.x;
      vel1.x = vel2.x;
      vel2.x = vxTotal + vel1.x;

      const absV = Math.abs(vel1.x) + Math.abs(vel2.x);
      const overlap = GameConfig.ballRadius * 2 - Math.abs(pos2.x);

      if (absV > 0) {
        pos1.x += (vel1.x / absV) * overlap;
        pos2.x += (vel2.x / absV) * overlap;
      } else {
        pos1.x -= overlap / 2;
        pos2.x += overlap / 2;
      }

      const pos1F = this.rotate(pos1.x, pos1.y, sin, cos, false);
      const pos2F = this.rotate(pos2.x, pos2.y, sin, cos, false);

      ball2.x = ball1.x + pos2F.x;
      ball2.y = ball1.y + pos2F.y;
      ball1.x += pos1F.x;
      ball1.y += pos1F.y;

      const vel1F = this.rotate(vel1.x, vel1.y, sin, cos, false);
      const vel2F = this.rotate(vel2.x, vel2.y, sin, cos, false);

      ball1.vx = vel1F.x;
      ball1.vy = vel1F.y;
      ball2.vx = vel2F.x;
      ball2.vy = vel2F.y;
    }
  }

  rotate(x, y, sin, cos, reverse) {
    return {
      x: reverse ? x * cos + y * sin : x * cos - y * sin,
      y: reverse ? y * cos - x * sin : y * cos + x * sin,
    };
  }

  checkPockets(balls) {
    const pocketedBalls = [];

    for (let i = balls.length - 1; i >= 0; i--) {
      const ball = balls[i];

      for (let pocket of this.pockets) {
        const dx = ball.x - pocket.x;
        const dy = ball.y - pocket.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < GameConfig.pocketRadius) {
          pocketedBalls.push({ ball, index: i, isCue: ball.isCue });
          break;
        }
      }
    }

    return pocketedBalls;
  }
}
