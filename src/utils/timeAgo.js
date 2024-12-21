export function timeAgo(eventDate) {
    const currentDate = new Date();
    const diffInMs = currentDate - new Date(eventDate);
    const diffInMinutes = diffInMs / (1000 * 60);
    const diffInHours = diffInMinutes / 60;
    const diffInDays = diffInHours / 24;
    const diffInMonths = diffInDays / 30;
    const diffInYears = diffInDays / 365;
  
    if (diffInDays < 1) { // Це ще поточний день
      if (diffInMinutes < 10) {
        return "щойно";
      } else if (diffInMinutes < 60) {
        const roundedMinutes = Math.floor(diffInMinutes / 10) * 10;
        return `~${roundedMinutes}хв.тому`;
      } else if (diffInMinutes < 1440) {
        const roundedHours = Math.round(diffInHours);
        return `~${roundedHours}год.тому`;
      }
    } else if (diffInDays >= 1 && diffInDays < 2) { // Вчора
      return "вчора";
    } else if (diffInDays >= 2 && diffInDays < 30) { // Кілька днів тому
      const roundedDays = Math.round(diffInDays);
      return `${roundedDays}дн.тому`;
    } else if (diffInDays >= 30 && diffInDays < 365) { // Кілька місяців тому
      const roundedMonths = Math.floor(diffInMonths);
      return `~${roundedMonths}міс.тому`;
    } else { // Більше року тому
      const roundedYears = Math.floor(diffInYears);
      return `~${roundedYears}р.тому`;
    }
  }