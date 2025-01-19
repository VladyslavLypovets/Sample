export const weekDays = {
    Mon: {
      short: 'пн',
      long: 'понеділок'
    },
    Tue: {
      short: 'вт',
      long: 'вівторок'
    },
    Wed: {
      short: 'ср',
      long: 'середа'
    },
    Thu: {
      short: 'чт',
      long: 'четвер'
    },
    Fri: {
      short: 'пт',
      long: 'пʼятниця'
    },
    Sat: {
      short: 'сб',
      long: 'субота'
    },
    Sun: {
      short: 'нд',
      long: 'неділя'
    }
}

export function getWeekdayName(date, type) {
    const enShortName = date.toLocaleDateString('en', { weekday: 'short' });

    return weekDays?.[enShortName]?.[type];
}