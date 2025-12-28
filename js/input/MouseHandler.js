export class MouseHandler {
  constructor(canvas, ballManager) {
    this.canvas = canvas;
    this.ballManager = ballManager;
    this.mouse = { x: 0, y: 0, down: false };
    this.cueStickAngle = 0;
    this.onShoot = null;
  }

  setupListeners(onShoot) {
    this.onShoot = onShoot;

    this.canvas.addEventListener("mousemove", (e) => this.handleMove(e));
    this.canvas.addEventListener("mousedown", (e) => this.handleDown(e));
    this.canvas.addEventListener("mouseup", (e) => this.handleUp(e));

    this.canvas.addEventListener("touchmove", (e) => this.handleMove(e), {
      passive: false,
    });
    this.canvas.addEventListener("touchstart", (e) => this.handleDown(e), {
      passive: false,
    });
    this.canvas.addEventListener("touchend", (e) => this.handleUp(e), {
      passive: false,
    });
  }

  handleMove(e) {
    e.preventDefault();

    const rect = this.canvas.getBoundingClientRect();

    let clientX, clientY;
    if (e.type.startsWith("touch")) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    this.mouse.x = clientX - rect.left;
    this.mouse.y = clientY - rect.top;

    const cueBall = this.ballManager.getCueBall();
    if (cueBall) {
      const dx = this.mouse.x - cueBall.x;
      const dy = this.mouse.y - cueBall.y;
      this.cueStickAngle = Math.atan2(dy, dx);
    }
  }

  handleDown(e) {
    e.preventDefault();
    this.mouse.down = true;
  }

  handleUp(e) {
    e.preventDefault();
    this.mouse.down = false;
    if (this.onShoot) {
      this.onShoot();
    }
  }

  getAngle() {
    return this.cueStickAngle;
  }
}
