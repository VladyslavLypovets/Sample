export function callDuration(ms) {
    const seconds = ms / 1000
    if (seconds < 60) {
      return `${seconds}сек.`;
    } else if (seconds >= 60 && seconds < 3600) {
      const minutes = Math.floor(seconds / 60);
      return `~${minutes}хв.`;
    } else if (seconds >= 3600 && seconds < 86400) {
      const hours = Math.floor(seconds / 3600);
      return `~${hours}год.`;
    } else {
      const days = Math.floor(seconds / 86400);
      return `~${days}дн.`;
    }
  }