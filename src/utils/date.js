import moment from 'moment';

const dayText = [
  'неділя',
  'понеділок',
  'вівторок',
  'середа',
  'четвер',
  'п\'ятниця',
  'субота',
];

export const weekDays = [
  'ВС',
  'ПН',
  'ВТ',
  'СР',
  'ЧТ',
  'ПТ',
  'СБ',
];

function checkDateIsValid(dateTime) {
  if (!dateTime.isValid()) {
    throw new Error('Date is not valid');
  }
  return true;
}

export function getFormattedDate(date, format = null, isUtcTime = false, locale) {
  const dateTime = isUtcTime ? moment.utc(date) : moment(date);
  checkDateIsValid(dateTime);

  if (locale) {
    dateTime.locale(locale);
  }

  return format ? dateTime.format(format) : dateTime.toString();
}

export function dateFromDateAndTimeStrings(dateValue, timeValue = '00:00:00') {
  const [day, month, year] = dateValue.split('.');
  const dateTime = moment(`${month}.${day}.${year} ${timeValue}`, 'MM.DD.YYYY HH:mm:ss');
  checkDateIsValid(dateTime);
  return dateTime.toDate();
}

export function isDateInRange(date, rangeStart, rangeEnd) {
  const timestamp = date.getTime();
  return timestamp >= rangeStart.getTime() && timestamp <= rangeEnd.getTime();
}

export function getDayTextByNumber(dayNumber) {
  return dayText[dayNumber];
}

export function isToday(date) {
  return moment(date).startOf('day').isSame(moment().startOf('day'), 'day');
}

export function isYesterday(date) {
  return moment(date).startOf('day').isSame(moment().subtract(1, 'day').startOf('day'), 'day');
}

export function isTomorrow(date) {
  return moment(date).startOf('day').isSame(moment().add(1, 'day').startOf('day'), 'day');
}

export function getHumanizedDate(date) {
  const formattedDate = getFormattedDate(date, 'DD.MM.yyyy hh:mm');
  return formattedDate.split(' ').join(` ${weekDays[date.getDay()]} `);
}
