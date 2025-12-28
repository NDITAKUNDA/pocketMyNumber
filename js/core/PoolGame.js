import { GameConfig } from "./GameConfig.js";
import { BallManager } from "../physics/BallManager.js";
import { PhysicsEngine } from "../physics/PhysicsEngine.js";
import { TableRenderer } from "../rendering/TableRenderer.js";
import { BallRenderer } from "../rendering/BallRenderer.js";
import { MouseHandler } from "../input/MouseHandler.js";
import { PowerMeter } from "../input/PowerMeter.js";
import { DisplayManager } from "../ui/DisplayManager.js";
import { Controls } from "../ui/Controls.js";
import { CountrySelector } from "../ui/CountrySelector.js";
import { SoundManager } from "../utils/SoundManager.js";
import { SettingsManager } from "../utils/SettingsManager.js";

export class PoolGame {
  constructor() {
    this.canvas = document.getElementById("poolTable");
    this.ctx = this.canvas.getContext("2d");

    this.setCanvasSize();
    this.width = this.canvas.width;
    this.height = this.canvas.height;

    this.settingsManager = new SettingsManager();
    this.ballManager = new BallManager(this.width, this.height);
    this.physicsEngine = new PhysicsEngine(
      this.width,
      this.height,
      this.settingsManager
    );
    this.tableRenderer = new TableRenderer(
      this.ctx,
      this.width,
      this.height,
      this.physicsEngine.pockets
    );
    this.ballRenderer = new BallRenderer(this.ctx);
    this.mouseHandler = new MouseHandler(this.canvas, this.ballManager);
    this.powerMeter = new PowerMeter();
    this.displayManager = new DisplayManager();
    this.controls = new Controls(
      this.displayManager,
      this.powerMeter,
      this.settingsManager
    );
    this.countrySelector = new CountrySelector((country) =>
      this.handleCountryChange(country)
    );

    this.ballsMoving = false;
    this.cueStickVisible = true;

    this.init();
  }

  handleCountryChange(country) {
    this.displayManager.setCountry(country);
    this.controls.setCountry(country);

    this.controls.phoneNumber = [];
    this.displayManager.updatePhoneDisplay([]);
    this.displayManager.showMessage(
      `Country changed to ${country.flag} ${country.name}`,
      "info"
    );
    setTimeout(() => this.displayManager.hideMessage(), 2000);

    console.log("Country changed to:", country.name);
  }

  setCanvasSize() {
    const screenWidth = window.innerWidth;

    if (screenWidth >= 1280) {
      this.canvas.width = 900;
      this.canvas.height = 600;
    } else if (screenWidth >= 1024) {
      this.canvas.width = 750;
      this.canvas.height = 500;
    } else if (screenWidth >= 768) {
      this.canvas.width = 650;
      this.canvas.height = 433;
    } else if (screenWidth >= 640) {
      this.canvas.width = 550;
      this.canvas.height = 367;
    } else if (screenWidth >= 568) {
      this.canvas.width = 450;
      this.canvas.height = 300;
    } else if (screenWidth >= 480) {
      this.canvas.width = 380;
      this.canvas.height = 253;
    } else {
      this.canvas.width = 320;
      this.canvas.height = 213;
    }
  }

  init() {
    this.ballManager.createBalls();

    this.mouseHandler.setupListeners(() => this.handleShoot());
    this.controls.setOnReset(() => this.handleReset());

    const initialCountry = this.countrySelector.getSelectedCountry();
    this.handleCountryChange(initialCountry);

    this.gameLoop();

    console.log("Pool Game Loaded! Aim, set power, and shoot!");
  }

  handleShoot() {
    if (!this.ballsMoving && this.powerMeter.getValue() > 0) {
      this.shoot();
    }
  }

  handleReset() {
    this.ballManager.createBalls();
  }

  shoot() {
    const cueBall = this.ballManager.getCueBall();
    if (!cueBall) return;

    const power = this.powerMeter.getValue() * GameConfig.maxPower;
    const angle = this.mouseHandler.getAngle();

    cueBall.vx = Math.cos(angle) * power;
    cueBall.vy = Math.sin(angle) * power;

    this.ballsMoving = true;
    this.cueStickVisible = false;

    SoundManager.playShoot();
    this.settingsManager.triggerVibration("medium");
  }

  updatePhysics() {
    const anyMoving = this.physicsEngine.updatePhysics(this.ballManager.balls);

    const pocketedBalls = this.physicsEngine.checkPockets(
      this.ballManager.balls
    );

    for (let { ball, index, isCue } of pocketedBalls) {
      if (isCue) {
        this.displayManager.showMessage(
          "Scratch! Cue ball returns.",
          "warning"
        );
        this.ballManager.resetCueBall();
        SoundManager.playScratch();
        this.settingsManager.triggerVibration("heavy");
      } else {
        this.pocketBall(ball);
        this.ballManager.removeBall(ball);
      }
    }

    if (!anyMoving && this.ballsMoving) {
      this.ballsMoving = false;
      this.cueStickVisible = true;
    }
  }

  pocketBall(ball) {
    this.controls.addDigit(ball.number);
    SoundManager.playPocket();
    this.settingsManager.triggerVibration("pocket");

    setTimeout(() => {
      this.ballManager.respawnBall(ball.number, ball.color);
      SoundManager.playRespawn();
      this.settingsManager.triggerVibration("light");
    }, 2000);
  }

  render() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.tableRenderer.drawFelt();
    this.tableRenderer.drawPockets();

    if (!this.ballsMoving) {
      const cueBall = this.ballManager.getCueBall();
      const angle = this.mouseHandler.getAngle();
      this.ballRenderer.drawAimGuide(cueBall, angle, this.ballManager.balls);
    }

    if (this.cueStickVisible && !this.ballsMoving) {
      const cueBall = this.ballManager.getCueBall();
      const angle = this.mouseHandler.getAngle();
      const power = this.powerMeter.getValue();
      this.ballRenderer.drawCueStick(cueBall, angle, power);
    }

    this.ballRenderer.drawBalls(this.ballManager.balls);
  }

  gameLoop() {
    this.updatePhysics();
    this.render();
    requestAnimationFrame(() => this.gameLoop());
  }
}
