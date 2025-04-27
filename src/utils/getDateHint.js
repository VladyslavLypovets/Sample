import { 
    dateFromDateAndTimeStrings, 
    isToday, 
    isYesterday, 
    isTomorrow, 
    getDayTextByNumber 
  } from '@/utils/date';
  
  function getDayHintHelper(val) {
    const pickedDate = dateFromDateAndTimeStrings(val);
  
    if (isToday(pickedDate)) {
      return { text: '', color: '' };
    }
  
    if (isYesterday(pickedDate)) {
      return { text: 'вчора', color: 'primary' };
    }
  
    if (isTomorrow(pickedDate)) {
      return { text: 'завтра', color: 'grey-darken-1' };
    }
  
    return {
      text: getDayTextByNumber(pickedDate.getDay()) ?? '',
      color: 'warning'
    };
  }
  
  export { getDayHintHelper };
  