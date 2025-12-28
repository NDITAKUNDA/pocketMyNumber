export class SoundManager {
  static isSoundEnabled() {
    return localStorage.getItem("pocketMyNumberSoundEnabled") !== "false";
  }

  static playSound(frequency, duration, type = "sine") {
    if (!this.isSoundEnabled()) return;

    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
      console.log("Audio not supported");
    }
  }

  static playSuccessSound() {
    setTimeout(() => this.playSound(523, 0.1), 0);
    setTimeout(() => this.playSound(659, 0.1), 100);
    setTimeout(() => this.playSound(784, 0.15), 200);
  }

  static playCollision() {
    this.playSound(400, 0.05);
  }

  static playPocket() {
    this.playSound(600, 0.15);
  }

  static playShoot() {
    this.playSound(200, 0.1);
  }

  static playScratch() {
    this.playSound(300, 0.2);
  }

  static playRespawn() {
    this.playSound(400, 0.1);
  }
}
