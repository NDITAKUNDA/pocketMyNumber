export class DisplayManager {
  constructor() {
    this.phoneDisplay = document.getElementById("phoneDisplay");
    this.messageArea = document.getElementById("messageArea");
    this.digitCount = document.getElementById("digitCount");
    this.progressBar = document.getElementById("progressBar");
    this.currentCountry = null;
  }

  setCountry(country) {
    this.currentCountry = country;
  }

  updatePhoneDisplay(phoneNumber) {
    if (!this.currentCountry) return;

    if (phoneNumber.length === 0) {
      this.phoneDisplay.textContent = this.currentCountry.placeholder;
    } else {
      this.phoneDisplay.textContent = this.currentCountry.format(phoneNumber);
    }

    if (this.digitCount) {
      this.digitCount.textContent = `${phoneNumber.length}/${this.currentCountry.digitCount}`;
    }

    if (this.progressBar) {
      const percentage =
        (phoneNumber.length / this.currentCountry.digitCount) * 100;
      this.progressBar.style.width = `${percentage}%`;
    }
  }

  showMessage(text, type = "info") {
    this.messageArea.textContent = text;
    this.messageArea.classList.remove("hidden", "bg-gray-800", "bg-gray-900");
    this.messageArea.classList.remove("border-gray-600", "border-gray-700");
    this.messageArea.classList.remove("text-white", "text-gray-300");

    const styles = {
      success: ["bg-gray-800", "border-gray-600", "text-white"],
      error: ["bg-gray-900", "border-gray-700", "text-white"],
      warning: ["bg-gray-800", "border-gray-600", "text-gray-300"],
      info: ["bg-gray-800", "border-gray-600", "text-white"],
    };

    this.messageArea.classList.add(...styles[type]);
    this.messageArea.classList.add("message-animate");
  }

  hideMessage() {
    this.messageArea.classList.add("hidden");
  }
}
