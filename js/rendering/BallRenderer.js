import { GameConfig } from "../core/GameConfig.js";
import { ColorUtils } from "../utils/ColorUtils.js";

export class BallRenderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  drawBalls(balls) {
    for (let ball of balls) {
      this.drawBall(ball);
    }
  }

  drawBall(ball) {
    this.drawBallShadow(ball);

    this.drawBallBody(ball);

    this.drawAmbientOcclusion(ball);

    if (!ball.isCue) {
      this.drawBallNumber(ball);
    }

    this.drawBallHighlights(ball);
  }

  drawBallShadow(ball) {
    const shadowOffsetX = 2;
    const shadowOffsetY = 4;
    const shadowScaleX = 0.9;
    const shadowScaleY = 0.5;

    this.ctx.save();
    this.ctx.translate(ball.x + shadowOffsetX, ball.y + shadowOffsetY);
    this.ctx.scale(shadowScaleX, shadowScaleY);

    const shadowGradient = this.ctx.createRadialGradient(
      0,
      0,
      0,
      0,
      0,
      GameConfig.ballRadius
    );
    shadowGradient.addColorStop(0, "rgba(0, 0, 0, 0.5)");
    shadowGradient.addColorStop(0.5, "rgba(0, 0, 0, 0.3)");
    shadowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    this.ctx.fillStyle = shadowGradient;
    this.ctx.beginPath();
    this.ctx.arc(0, 0, GameConfig.ballRadius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawBallBody(ball) {
    const gradient = this.ctx.createRadialGradient(
      ball.x - GameConfig.ballRadius * 0.4,
      ball.y - GameConfig.ballRadius * 0.5,
      GameConfig.ballRadius * 0.1,
      ball.x,
      ball.y,
      GameConfig.ballRadius * 1.2
    );
    gradient.addColorStop(0, ColorUtils.lightenColor(ball.color, 60));
    gradient.addColorStop(0.3, ColorUtils.lightenColor(ball.color, 30));
    gradient.addColorStop(0.7, ball.color);
    gradient.addColorStop(1, ColorUtils.darkenColor(ball.color, 20));

    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(ball.x, ball.y, GameConfig.ballRadius, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
  }

  drawAmbientOcclusion(ball) {
    const aoGradient = this.ctx.createRadialGradient(
      ball.x,
      ball.y + GameConfig.ballRadius * 0.6,
      GameConfig.ballRadius * 0.3,
      ball.x,
      ball.y + GameConfig.ballRadius * 0.6,
      GameConfig.ballRadius * 0.8
    );
    aoGradient.addColorStop(0, "rgba(0, 0, 0, 0.3)");
    aoGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    this.ctx.fillStyle = aoGradient;
    this.ctx.beginPath();
    this.ctx.arc(ball.x, ball.y, GameConfig.ballRadius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawBallNumber(ball) {
    this.ctx.fillStyle = "#fff";
    this.ctx.beginPath();
    this.ctx.arc(ball.x, ball.y, GameConfig.ballRadius * 0.6, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = "#000";
    this.ctx.font = "bold 16px Arial";
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    this.ctx.fillText(ball.number, ball.x, ball.y);
  }

  drawBallHighlights(ball) {
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    this.ctx.beginPath();
    this.ctx.arc(
      ball.x - GameConfig.ballRadius * 0.4,
      ball.y - GameConfig.ballRadius * 0.5,
      GameConfig.ballRadius * 0.25,
      0,
      Math.PI * 2
    );
    this.ctx.fill();

    this.ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    this.ctx.beginPath();
    this.ctx.arc(
      ball.x - GameConfig.ballRadius * 0.5,
      ball.y - GameConfig.ballRadius * 0.4,
      GameConfig.ballRadius * 0.15,
      0,
      Math.PI * 2
    );
    this.ctx.fill();
  }

  drawCueStick(cueBall, angle, powerValue) {
    if (!cueBall) return;

    const pullBack = (1 - powerValue) * 80;
    const tipDistance = 20 + pullBack;
    const stickLength = 280;

    const tipX = cueBall.x - Math.cos(angle) * tipDistance;
    const tipY = cueBall.y - Math.sin(angle) * tipDistance;
    const handleX = cueBall.x - Math.cos(angle) * (tipDistance + stickLength);
    const handleY = cueBall.y - Math.sin(angle) * (tipDistance + stickLength);

    this.ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
    this.ctx.lineWidth = 10;
    this.ctx.lineCap = "round";
    this.ctx.beginPath();
    this.ctx.moveTo(tipX + 2, tipY + 2);
    this.ctx.lineTo(handleX + 2, handleY + 2);
    this.ctx.stroke();

    const gradient = this.ctx.createLinearGradient(
      tipX,
      tipY,
      handleX,
      handleY
    );
    gradient.addColorStop(0, "#6B4423");
    gradient.addColorStop(0.15, "#8B5A3C");
    gradient.addColorStop(0.3, "#A0522D");
    gradient.addColorStop(0.7, "#D2691E");
    gradient.addColorStop(0.85, "#CD853F");
    gradient.addColorStop(1, "#DEB887");

    this.ctx.strokeStyle = gradient;
    this.ctx.lineWidth = 9;
    this.ctx.lineCap = "round";
    this.ctx.beginPath();
    this.ctx.moveTo(tipX, tipY);
    this.ctx.lineTo(handleX, handleY);
    this.ctx.stroke();

    this.ctx.fillStyle = "#4A90E2";
    this.ctx.beginPath();
    this.ctx.arc(tipX, tipY, 6, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    this.ctx.beginPath();
    this.ctx.arc(tipX - 2, tipY - 2, 3, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawAimGuide(cueBall, angle, balls) {
    if (!cueBall) return;

    const maxTraceDistance = 400;
    const dirX = Math.cos(angle);
    const dirY = Math.sin(angle);

    let hitBall = this.findTargetBall(cueBall, dirX, dirY, balls);

    if (hitBall) {
      this.drawTargetTrajectory(cueBall, hitBall, dirX, dirY);
    } else {
      this.drawMissTrajectory(cueBall, dirX, dirY, maxTraceDistance);
    }

    this.ctx.setLineDash([]);

    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(
      cueBall.x,
      cueBall.y,
      GameConfig.ballRadius + 3,
      0,
      Math.PI * 2
    );
    this.ctx.stroke();
  }

  findTargetBall(cueBall, dirX, dirY, balls) {
    let hitBall = null;
    let minDistance = Infinity;

    for (let ball of balls) {
      if (ball.isCue) continue;

      const toBallX = ball.x - cueBall.x;
      const toBallY = ball.y - cueBall.y;
      const projection = toBallX * dirX + toBallY * dirY;

      if (projection > 0) {
        const closestX = cueBall.x + dirX * projection;
        const closestY = cueBall.y + dirY * projection;
        const dx = ball.x - closestX;
        const dy = ball.y - closestY;
        const distanceToLine = Math.sqrt(dx * dx + dy * dy);

        if (distanceToLine < GameConfig.ballRadius * 2) {
          const distanceToBall = Math.sqrt(
            toBallX * toBallX + toBallY * toBallY
          );
          if (distanceToBall < minDistance) {
            minDistance = distanceToBall;
            hitBall = ball;
          }
        }
      }
    }

    return hitBall;
  }

  drawTargetTrajectory(cueBall, hitBall, dirX, dirY) {
    const toBallX = hitBall.x - cueBall.x;
    const toBallY = hitBall.y - cueBall.y;
    const distanceToBall = Math.sqrt(toBallX * toBallX + toBallY * toBallY);
    const collisionDistance = distanceToBall - GameConfig.ballRadius * 2;

    const collisionX = cueBall.x + dirX * collisionDistance;
    const collisionY = cueBall.y + dirY * collisionDistance;

    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
    this.ctx.lineWidth = 3;
    this.ctx.setLineDash([]);
    this.ctx.beginPath();
    this.ctx.moveTo(cueBall.x, cueBall.y);
    this.ctx.lineTo(collisionX, collisionY);
    this.ctx.stroke();

    this.ctx.strokeStyle = "rgba(255, 255, 100, 0.8)";
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    this.ctx.arc(
      hitBall.x,
      hitBall.y,
      GameConfig.ballRadius + 5,
      0,
      Math.PI * 2
    );
    this.ctx.stroke();

    const hitDirX = hitBall.x - collisionX;
    const hitDirY = hitBall.y - collisionY;
    const hitDirLength = Math.sqrt(hitDirX * hitDirX + hitDirY * hitDirY);

    if (hitDirLength > 0) {
      const normalizedHitDirX = hitDirX / hitDirLength;
      const normalizedHitDirY = hitDirY / hitDirLength;
      const hitBallEndX = hitBall.x + normalizedHitDirX * 200;
      const hitBallEndY = hitBall.y + normalizedHitDirY * 200;

      this.ctx.strokeStyle = "rgba(255, 200, 100, 0.6)";
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([8, 8]);
      this.ctx.beginPath();
      this.ctx.moveTo(hitBall.x, hitBall.y);
      this.ctx.lineTo(hitBallEndX, hitBallEndY);
      this.ctx.stroke();
    }

    this.ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    this.ctx.font = "bold 12px Arial";
    this.ctx.textAlign = "center";
    this.ctx.fillText(
      `Target: ${hitBall.number}`,
      hitBall.x,
      hitBall.y - GameConfig.ballRadius - 15
    );
  }

  drawMissTrajectory(cueBall, dirX, dirY, maxTraceDistance) {
    const endX = cueBall.x + dirX * maxTraceDistance;
    const endY = cueBall.y + dirY * maxTraceDistance;

    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([10, 10]);
    this.ctx.beginPath();
    this.ctx.moveTo(cueBall.x, cueBall.y);
    this.ctx.lineTo(endX, endY);
    this.ctx.stroke();
  }
}
