export class SettingsManager {
  constructor() {
    this.modal = document.getElementById("settingsModal");
    this.settingsBtn = document.getElementById("settingsBtn");
    this.closeBtn = document.getElementById("closeSettingsBtn");
    this.soundToggle = document.getElementById("soundToggle");
    this.vibrationToggle = document.getElementById("vibrationToggle");

    this.infoModal = document.getElementById("infoModal");
    this.infoBtn = document.getElementById("infoBtn");
    this.closeInfoBtn = document.getElementById("closeInfoBtn");

    this.mobileBanner = document.getElementById("mobileBanner");
    this.closeMobileBannerBtn = document.getElementById("closeMobileBanner");

    this.settings = {
      soundEnabled:
        localStorage.getItem("pocketMyNumberSoundEnabled") !== "false",
      vibrationEnabled:
        localStorage.getItem("pocketMyNumberVibrationEnabled") !== "false",
      mobileBannerDismissed:
        localStorage.getItem("pocketMyNumberMobileBannerDismissed") === "true",
    };

    this.init();
  }

  init() {
    this.soundToggle.checked = this.settings.soundEnabled;
    this.vibrationToggle.checked = this.settings.vibrationEnabled;

    this.settingsBtn.addEventListener("click", () => this.openModal());
    this.closeBtn.addEventListener("click", () => this.closeModal());

    this.infoBtn.addEventListener("click", () => this.openInfoModal());
    this.closeInfoBtn.addEventListener("click", () => this.closeInfoModal());

    if (this.closeMobileBannerBtn) {
      this.closeMobileBannerBtn.addEventListener("click", () =>
        this.dismissMobileBanner()
      );
    }

    if (this.settings.mobileBannerDismissed && this.mobileBanner) {
      this.mobileBanner.style.display = "none";
    }

    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });

    this.infoModal.addEventListener("click", (e) => {
      if (e.target === this.infoModal) {
        this.closeInfoModal();
      }
    });

    this.soundToggle.addEventListener("change", () => {
      this.settings.soundEnabled = this.soundToggle.checked;
      localStorage.setItem(
        "pocketMyNumberSoundEnabled",
        this.settings.soundEnabled
      );
      this.triggerVibration("light");
    });

    this.vibrationToggle.addEventListener("change", () => {
      this.settings.vibrationEnabled = this.vibrationToggle.checked;
      localStorage.setItem(
        "pocketMyNumberVibrationEnabled",
        this.settings.vibrationEnabled
      );
      if (this.settings.vibrationEnabled) {
        this.triggerVibration("medium");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!this.modal.classList.contains("hidden")) {
          this.closeModal();
        }
        if (!this.infoModal.classList.contains("hidden")) {
          this.closeInfoModal();
        }
      }
    });
  }

  openModal() {
    this.modal.classList.remove("hidden");
    this.triggerVibration("light");
  }

  closeModal() {
    this.modal.classList.add("hidden");
    this.triggerVibration("light");
  }

  openInfoModal() {
    this.infoModal.classList.remove("hidden");
    this.triggerVibration("light");
  }

  closeInfoModal() {
    this.infoModal.classList.add("hidden");
    this.triggerVibration("light");
  }

  isSoundEnabled() {
    return this.settings.soundEnabled;
  }

  isVibrationEnabled() {
    return this.settings.vibrationEnabled;
  }

  triggerVibration(intensity = "light") {
    if (!this.settings.vibrationEnabled) return;

    if (!navigator.vibrate) return;

    const patterns = {
      light: 10,
      medium: 20,
      heavy: 50,
      collision: 15,
      pocket: [20, 10, 20],
      success: [30, 10, 30, 10, 30],
    };

    const pattern = patterns[intensity] || patterns.light;
    navigator.vibrate(pattern);
  }

  dismissMobileBanner() {
    if (this.mobileBanner) {
      this.mobileBanner.style.display = "none";
      this.settings.mobileBannerDismissed = true;
      localStorage.setItem("pocketMyNumberMobileBannerDismissed", "true");
      this.triggerVibration("light");
    }
  }

  getSettings() {
    return { ...this.settings };
  }
}
