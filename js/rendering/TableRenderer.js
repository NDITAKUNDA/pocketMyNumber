import { GameConfig } from "../core/GameConfig.js";

export class TableRenderer {
  constructor(ctx, width, height, pockets) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.pockets = pockets;
  }

  drawFelt() {
    const railWidth = GameConfig.railWidth;
    const cushionColor = GameConfig.cushionColor;

    const playAreaGradient = this.ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      0,
      this.width / 2,
      this.height / 2,
      this.width * 0.7
    );
    playAreaGradient.addColorStop(0, "#1a7a4a");
    playAreaGradient.addColorStop(0.5, "#166534");
    playAreaGradient.addColorStop(1, "#14532d");

    this.ctx.fillStyle = playAreaGradient;
    this.ctx.fillRect(
      railWidth,
      railWidth,
      this.width - railWidth * 2,
      this.height - railWidth * 2
    );

    this.draw3DCushions(railWidth, cushionColor);

    this.drawCushionShadows(railWidth);

    this.drawFeltTexture();

    this.drawTableMarkings(railWidth);

    this.drawRivets(railWidth);
  }

  draw3DCushions(railWidth, cushionColor) {
    const bevelSize = GameConfig.bevelSize;

    this.drawBeveledCushion(
      0,
      0,
      this.width,
      railWidth,
      "top",
      cushionColor,
      bevelSize
    );

    this.drawBeveledCushion(
      0,
      this.height - railWidth,
      this.width,
      railWidth,
      "bottom",
      cushionColor,
      bevelSize
    );

    this.drawBeveledCushion(
      0,
      railWidth,
      railWidth,
      this.height - railWidth * 2,
      "left",
      cushionColor,
      bevelSize
    );

    this.drawBeveledCushion(
      this.width - railWidth,
      railWidth,
      railWidth,
      this.height - railWidth * 2,
      "right",
      cushionColor,
      bevelSize
    );

    this.drawInnerLip(railWidth);
  }

  drawBeveledCushion(x, y, width, height, side, cushionColor, bevelSize) {
    this.ctx.fillStyle = cushionColor;
    this.ctx.fillRect(x, y, width, height);

    const topGradient = this.ctx.createLinearGradient(x, y, x, y + bevelSize);
    topGradient.addColorStop(0, "rgba(255, 255, 255, 0.2)");
    topGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    this.ctx.fillStyle = topGradient;
    this.ctx.fillRect(x, y, width, Math.min(bevelSize, height));

    const bottomGradient = this.ctx.createLinearGradient(
      x,
      y + height - bevelSize,
      x,
      y + height
    );
    bottomGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    bottomGradient.addColorStop(1, "rgba(0, 0, 0, 0.3)");
    this.ctx.fillStyle = bottomGradient;
    this.ctx.fillRect(x, y + height - bevelSize, width, bevelSize);

    if (side === "top" || side === "bottom") {
      const leftGradient = this.ctx.createLinearGradient(
        x,
        y,
        x + bevelSize,
        y
      );
      leftGradient.addColorStop(0, "rgba(0, 0, 0, 0.3)");
      leftGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      this.ctx.fillStyle = leftGradient;
      this.ctx.fillRect(x, y, bevelSize, height);

      const rightGradient = this.ctx.createLinearGradient(
        x + width - bevelSize,
        y,
        x + width,
        y
      );
      rightGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      rightGradient.addColorStop(1, "rgba(0, 0, 0, 0.3)");
      this.ctx.fillStyle = rightGradient;
      this.ctx.fillRect(x + width - bevelSize, y, bevelSize, height);
    } else {
      const topEdgeGradient = this.ctx.createLinearGradient(
        x,
        y,
        x,
        y + bevelSize
      );
      topEdgeGradient.addColorStop(0, "rgba(255, 255, 255, 0.15)");
      topEdgeGradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      this.ctx.fillStyle = topEdgeGradient;
      this.ctx.fillRect(x, y, width, bevelSize);

      const bottomEdgeGradient = this.ctx.createLinearGradient(
        x,
        y + height - bevelSize,
        x,
        y + height
      );
      bottomEdgeGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      bottomEdgeGradient.addColorStop(1, "rgba(0, 0, 0, 0.2)");
      this.ctx.fillStyle = bottomEdgeGradient;
      this.ctx.fillRect(x, y + height - bevelSize, width, bevelSize);
    }
  }

  drawInnerLip(railWidth) {
    const lipWidth = GameConfig.lipWidth;

    const topLipGradient = this.ctx.createLinearGradient(
      0,
      railWidth,
      0,
      railWidth + lipWidth
    );
    topLipGradient.addColorStop(0, "rgba(0, 0, 0, 0.5)");
    topLipGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    this.ctx.fillStyle = topLipGradient;
    this.ctx.fillRect(
      railWidth,
      railWidth,
      this.width - railWidth * 2,
      lipWidth
    );

    const bottomLipGradient = this.ctx.createLinearGradient(
      0,
      this.height - railWidth - lipWidth,
      0,
      this.height - railWidth
    );
    bottomLipGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    bottomLipGradient.addColorStop(1, "rgba(0, 0, 0, 0.5)");
    this.ctx.fillStyle = bottomLipGradient;
    this.ctx.fillRect(
      railWidth,
      this.height - railWidth - lipWidth,
      this.width - railWidth * 2,
      lipWidth
    );

    const leftLipGradient = this.ctx.createLinearGradient(
      railWidth,
      0,
      railWidth + lipWidth,
      0
    );
    leftLipGradient.addColorStop(0, "rgba(0, 0, 0, 0.5)");
    leftLipGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    this.ctx.fillStyle = leftLipGradient;
    this.ctx.fillRect(
      railWidth,
      railWidth,
      lipWidth,
      this.height - railWidth * 2
    );

    const rightLipGradient = this.ctx.createLinearGradient(
      this.width - railWidth - lipWidth,
      0,
      this.width - railWidth,
      0
    );
    rightLipGradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    rightLipGradient.addColorStop(1, "rgba(0, 0, 0, 0.5)");
    this.ctx.fillStyle = rightLipGradient;
    this.ctx.fillRect(
      this.width - railWidth - lipWidth,
      railWidth,
      lipWidth,
      this.height - railWidth * 2
    );
  }

  drawCushionShadows(railWidth) {
    const gradientLeft = this.ctx.createLinearGradient(
      railWidth,
      0,
      railWidth + 10,
      0
    );
    gradientLeft.addColorStop(0, "rgba(0, 0, 0, 0.3)");
    gradientLeft.addColorStop(1, "rgba(0, 0, 0, 0)");
    this.ctx.fillStyle = gradientLeft;
    this.ctx.fillRect(railWidth, railWidth, 10, this.height - railWidth * 2);

    const gradientRight = this.ctx.createLinearGradient(
      this.width - railWidth - 10,
      0,
      this.width - railWidth,
      0
    );
    gradientRight.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradientRight.addColorStop(1, "rgba(0, 0, 0, 0.3)");
    this.ctx.fillStyle = gradientRight;
    this.ctx.fillRect(
      this.width - railWidth - 10,
      railWidth,
      10,
      this.height - railWidth * 2
    );

    const gradientTop = this.ctx.createLinearGradient(
      0,
      railWidth,
      0,
      railWidth + 10
    );
    gradientTop.addColorStop(0, "rgba(0, 0, 0, 0.3)");
    gradientTop.addColorStop(1, "rgba(0, 0, 0, 0)");
    this.ctx.fillStyle = gradientTop;
    this.ctx.fillRect(railWidth, railWidth, this.width - railWidth * 2, 10);

    const gradientBottom = this.ctx.createLinearGradient(
      0,
      this.height - railWidth - 10,
      0,
      this.height - railWidth
    );
    gradientBottom.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradientBottom.addColorStop(1, "rgba(0, 0, 0, 0.3)");
    this.ctx.fillStyle = gradientBottom;
    this.ctx.fillRect(
      railWidth,
      this.height - railWidth - 10,
      this.width - railWidth * 2,
      10
    );
  }

  drawFeltTexture() {
    this.ctx.strokeStyle = "rgba(0, 0, 0, 0.02)";
    this.ctx.lineWidth = 1;

    for (let i = 0; i < this.width; i += 3) {
      this.ctx.beginPath();
      this.ctx.moveTo(i, 0);
      this.ctx.lineTo(i, this.height);
      this.ctx.stroke();
    }
  }

  drawTableMarkings(railWidth) {
    // Head string (white line where cue ball starts - 1/4 from left)
    const headStringX = this.width * 0.25;
    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([5, 5]);
    this.ctx.beginPath();
    this.ctx.moveTo(headStringX, railWidth + 10);
    this.ctx.lineTo(headStringX, this.height - railWidth - 10);
    this.ctx.stroke();
    this.ctx.setLineDash([]);

    // Table markings (spots)
    this.ctx.fillStyle = "rgba(255, 255, 255, 0.15)";

    // Head spot (where cue ball starts)
    const headSpotX = this.width * 0.25;
    const headSpotY = this.height / 2;
    this.ctx.beginPath();
    this.ctx.arc(headSpotX, headSpotY, 3, 0, Math.PI * 2);
    this.ctx.fill();

    // Foot spot (where rack starts)
    const footSpotX = this.width * 0.75;
    const footSpotY = this.height / 2;
    this.ctx.beginPath();
    this.ctx.arc(footSpotX, footSpotY, 3, 0, Math.PI * 2);
    this.ctx.fill();

    // Center spot
    this.ctx.beginPath();
    this.ctx.arc(this.width / 2, this.height / 2, 3, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawRivets(railWidth) {
    const rivetRadius = GameConfig.rivetRadius;
    const rivetSpacing = GameConfig.rivetSpacing;

    const drawRivet = (x, y) => {
      const gradient = this.ctx.createRadialGradient(
        x - 1,
        y - 1,
        0,
        x,
        y,
        rivetRadius
      );
      gradient.addColorStop(0, "#e8e8e8");
      gradient.addColorStop(0.5, "#b8b8b8");
      gradient.addColorStop(1, "#6b6b6b");

      this.ctx.fillStyle = gradient;
      this.ctx.beginPath();
      this.ctx.arc(x, y, rivetRadius, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      this.ctx.beginPath();
      this.ctx.arc(x - 1, y - 1, rivetRadius * 0.4, 0, Math.PI * 2);
      this.ctx.fill();
    };

    for (
      let x = rivetSpacing;
      x < this.width - rivetSpacing;
      x += rivetSpacing
    ) {
      drawRivet(x, railWidth / 2);
    }

    for (
      let x = rivetSpacing;
      x < this.width - rivetSpacing;
      x += rivetSpacing
    ) {
      drawRivet(x, this.height - railWidth / 2);
    }

    for (
      let y = rivetSpacing;
      y < this.height - rivetSpacing;
      y += rivetSpacing
    ) {
      drawRivet(railWidth / 2, y);
    }

    for (
      let y = rivetSpacing;
      y < this.height - rivetSpacing;
      y += rivetSpacing
    ) {
      drawRivet(this.width - railWidth / 2, y);
    }
  }

  drawPockets() {
    for (let pocket of this.pockets) {
      const rimGradient = this.ctx.createRadialGradient(
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius * 0.6,
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius
      );
      rimGradient.addColorStop(0, "#4a2511");
      rimGradient.addColorStop(0.5, "#3a1d0a");
      rimGradient.addColorStop(1, "#2a1505");

      this.ctx.fillStyle = rimGradient;
      this.ctx.beginPath();
      this.ctx.arc(pocket.x, pocket.y, GameConfig.pocketRadius, 0, Math.PI * 2);
      this.ctx.fill();

      const shadowGradient = this.ctx.createRadialGradient(
        pocket.x,
        pocket.y,
        0,
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius * 0.75
      );
      shadowGradient.addColorStop(0, "rgba(0, 0, 0, 1)");
      shadowGradient.addColorStop(0.6, "rgba(0, 0, 0, 0.9)");
      shadowGradient.addColorStop(1, "rgba(0, 0, 0, 0.5)");

      this.ctx.fillStyle = shadowGradient;
      this.ctx.beginPath();
      this.ctx.arc(
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius * 0.75,
        0,
        Math.PI * 2
      );
      this.ctx.fill();

      this.ctx.fillStyle = "#000000";
      this.ctx.beginPath();
      this.ctx.arc(
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius * 0.5,
        0,
        Math.PI * 2
      );
      this.ctx.fill();

      this.ctx.strokeStyle = "rgba(139, 69, 19, 0.4)";
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(
        pocket.x,
        pocket.y,
        GameConfig.pocketRadius * 0.95,
        0,
        Math.PI * 2
      );
      this.ctx.stroke();
    }
  }
}
