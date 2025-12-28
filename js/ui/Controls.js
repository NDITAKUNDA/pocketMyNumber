import { SoundManager } from "../utils/SoundManager.js";

export class Controls {
  constructor(displayManager, powerMeter, settingsManager = null) {
    this.displayManager = displayManager;
    this.powerMeter = powerMeter;
    this.settingsManager = settingsManager;
    this.phoneNumber = [];
    this.currentCountry = null;

    this.onUndo = null;
    this.onReset = null;
    this.onSubmit = null;

    this.setupListeners();
  }

  setCountry(country) {
    this.currentCountry = country;
  }

  setupListeners() {
    document
      .getElementById("undoBtn")
      .addEventListener("click", () => this.undoLastDigit());
    document
      .getElementById("resetBtn")
      .addEventListener("click", () => this.resetTable());
    document
      .getElementById("submitBtn")
      .addEventListener("click", () => this.submitNumber());

    document.getElementById("startGameBtn").addEventListener("click", () => {
      document.getElementById("instructionsOverlay").classList.add("hidden");
    });

    document.getElementById("helpBtn").addEventListener("click", () => {
      document.getElementById("instructionsOverlay").classList.remove("hidden");
    });
  }

  undoLastDigit() {
    if (this.phoneNumber.length === 0) {
      this.displayManager.showMessage("No digits to undo!", "warning");
      return;
    }

    this.phoneNumber.pop();
    this.displayManager.updatePhoneDisplay(this.phoneNumber);
    this.displayManager.hideMessage();
  }

  resetTable() {
    this.phoneNumber = [];
    this.displayManager.updatePhoneDisplay(this.phoneNumber);
    this.powerMeter.reset();
    this.displayManager.showMessage("Table reset!", "info");
    setTimeout(() => this.displayManager.hideMessage(), 2000);

    if (this.onReset) {
      this.onReset();
    }
  }

  submitNumber() {
    if (!this.currentCountry) return;

    if (this.phoneNumber.length < this.currentCountry.digitCount) {
      this.displayManager.showMessage(
        `Need ${
          this.currentCountry.digitCount - this.phoneNumber.length
        } more digits!`,
        "error"
      );
      return;
    }

    const completeNumber =
      this.currentCountry.code.replace(/\s/g, "") + this.phoneNumber.join("");

    localStorage.setItem("pocketMyNumberNumber", completeNumber);
    localStorage.setItem("pocketMyNumberCountry", this.currentCountry.name);
    localStorage.setItem("pocketMyNumberTimestamp", new Date().toISOString());

    SoundManager.playSuccessSound();
    if (this.settingsManager) this.settingsManager.triggerVibration("success");

    setTimeout(() => {
      alert(
        `Your mobile number has been saved!\n\nNumber: ${completeNumber}\nCountry: ${this.currentCountry.flag} ${this.currentCountry.name}\n\nThank you!`
      );
    }, 300);

    console.log("Submitted:", completeNumber);
  }

  addDigit(digit) {
    if (!this.currentCountry) return;

    if (this.phoneNumber.length < this.currentCountry.digitCount) {
      this.phoneNumber.push(digit);
      this.displayManager.updatePhoneDisplay(this.phoneNumber);
      this.displayManager.showMessage(
        `Pocketed ${digit}! Added to your number.`,
        "success"
      );

      if (this.phoneNumber.length === this.currentCountry.digitCount) {
        setTimeout(() => {
          this.displayManager.showMessage(
            `All ${this.currentCountry.digitCount} digits entered! Click Submit!`,
            "success"
          );
        }, 2500);
      }
    }
  }

  getPhoneNumber() {
    return this.phoneNumber;
  }

  setOnReset(callback) {
    this.onReset = callback;
  }
}
