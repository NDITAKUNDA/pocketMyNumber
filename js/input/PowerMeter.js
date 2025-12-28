export class PowerMeter {
  constructor() {
    this.dragging = false;
    this.value = 0;

    this.handle = document.getElementById("powerMeterHandle");
    this.fill = document.getElementById("powerMeterFill");
    this.percent = document.getElementById("powerPercent");
    this.track = document.querySelector(".power-meter-track");

    this.setupListeners();
  }

  setupListeners() {
    this.handle.addEventListener("mousedown", (e) => this.startDrag(e));
    document.addEventListener("mousemove", (e) => this.updateDrag(e));
    document.addEventListener("mouseup", () => this.endDrag());

    this.handle.addEventListener("touchstart", (e) => this.startDrag(e), {
      passive: false,
    });
    document.addEventListener("touchmove", (e) => this.updateDrag(e), {
      passive: false,
    });
    document.addEventListener("touchend", () => this.endDrag());
    document.addEventListener("touchcancel", () => this.endDrag());

    this.track.addEventListener("click", (e) => this.handleDirectClick(e));
    this.track.addEventListener(
      "touchstart",
      (e) => this.handleDirectTouch(e),
      { passive: false }
    );
  }

  startDrag(e) {
    e.preventDefault();
    this.dragging = true;
  }

  updateDrag(e) {
    if (!this.dragging) return;

    const rect = this.track.getBoundingClientRect();

    let clientY;
    if (e.type.startsWith("touch")) {
      if (e.touches.length === 0) return;
      clientY = e.touches[0].clientY;
    } else {
      clientY = e.clientY;
    }

    const trackBottom = rect.bottom;
    const trackTop = rect.top;
    const trackHeight = trackBottom - trackTop;

    let power = (trackBottom - clientY) / trackHeight;
    power = Math.max(0, Math.min(1, power));

    this.value = power;
    this.updateUI();
  }

  handleDirectClick(e) {
    const rect = this.track.getBoundingClientRect();
    const mouseY = e.clientY;
    const trackBottom = rect.bottom;
    const trackTop = rect.top;
    const trackHeight = trackBottom - trackTop;

    let power = (trackBottom - mouseY) / trackHeight;
    power = Math.max(0, Math.min(1, power));

    this.value = power;
    this.updateUI();
  }

  handleDirectTouch(e) {
    if (e.target === this.handle) return;

    e.preventDefault();
    const rect = this.track.getBoundingClientRect();
    const touchY = e.touches[0].clientY;
    const trackBottom = rect.bottom;
    const trackTop = rect.top;
    const trackHeight = trackBottom - trackTop;

    let power = (trackBottom - touchY) / trackHeight;
    power = Math.max(0, Math.min(1, power));

    this.value = power;
    this.updateUI();
  }

  endDrag() {
    this.dragging = false;
  }

  updateUI() {
    const percentage = Math.round(this.value * 100);
    this.fill.style.height = percentage + "%";
    this.handle.style.bottom = percentage + "%";
    this.percent.textContent = percentage + "%";
  }

  getValue() {
    return this.value;
  }

  reset() {
    this.value = 0;
    this.updateUI();
  }
}
