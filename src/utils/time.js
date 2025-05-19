import { isToday, isYesterday } from 'date-fns';

export function timeAgo(timestamp) {
  const currentDate = new Date();
  const diffInMs = currentDate - new Date(timestamp);
  const diffInMinutes = diffInMs / (1000 * 60);
  const diffInHours = diffInMinutes / 60;
  const diffInDays = diffInHours / 24;
  const diffInMonths = diffInDays / 30;
  const diffInYears = diffInDays / 365;

  if (isToday(new Date(timestamp))) { // Це ще поточний день
    if (diffInMinutes < 10) {
      return "щойно";
    } else if (diffInMinutes < 60) {
      const roundedMinutes = Math.floor(diffInMinutes / 10) * 10;
      return `~${roundedMinutes}хв.тому`;
    } else if (diffInMinutes < 1440) {
      const roundedHours = Math.round(diffInHours);
      return `~${roundedHours}год.тому`;
    }
  } else if (isYesterday(new Date(timestamp))) { // Вчора
    return "вчора";
  } else if (diffInDays < 30) { // Кілька днів тому
    const roundedDays = Math.round(diffInDays) != 1 ? Math.round(diffInDays) : 2;
    return `${roundedDays}дн.тому`;
  } else if (diffInDays >= 30 && diffInDays < 365) { // Кілька місяців тому
    const roundedMonths = Math.floor(diffInMonths);
    return `~${roundedMonths}міс.тому`;
  } else { // Більше року тому
    const roundedYears = Math.floor(diffInYears);
    return `~${roundedYears}р.тому`;
  }
}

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