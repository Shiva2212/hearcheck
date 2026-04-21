export const playTone = (frequency) => {
  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  const audioContext = new AudioContext();

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);

  oscillator.start();

  oscillator.stop(audioContext.currentTime + 1);

  oscillator.onended = () => {
    audioContext.close();
  };
};