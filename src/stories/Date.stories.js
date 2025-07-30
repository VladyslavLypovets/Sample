import { format, isEqual, isBefore, isAfter, parse } from 'date-fns'
import { uk } from 'date-fns/locale'

export default {
  title: 'SLON/FUNCTIONS/date',
}

export const GetCurrentDate = {
  render: (args) => ({
    setup() {
      return { args }
    },
    template: `
        <div>{{new Date()}}</div>
        <div>{{+new Date()}}  -  зараз в мілісекундах</div>
    `
  }),
  name: 'getCurrentDate',
  args: {
  },
  parameters: {
    docs: { source: { code: 'new Date()\n+new Date()', format: true, language: 'js' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DateFormat = {
  render: (args) => ({
    setup() {
        const {formats} = args
        function getDateInFormat(dateFormat) {
            return format(new Date(), dateFormat, {locale: uk})
        }
        return { formats, getDateInFormat }
    },
    template: `
        <div v-for="(format, index) in formats" :key="index">{{getDateInFormat(format)}}</div>
    `
  }),
  name: 'dateFormat',
  args: {
    formats: [
        'dd.MM.yyyy EEEEEE HH:mm',
        'd MMMM yyyy, EEEEEE'
    ]
  },
  parameters: {
    docs: { source: {
        code: `
import { format } from 'date-fns'
import { uk } from 'date-fns/locale'

format(new Date(), 'dd.mm.yyyy EEEEEE HH:mm', {locale: uk})
            `,
        format: true, language: 'js' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const OperationWithDate = {
    render: (args) => ({
      setup() {
        return { args }
      },
      template: `
<div>const second = 1000</div>
<div>const minute = second * 60</div>
<div>const hour = minute * 60</div>
<div>const day = hour * 24</div>
<br/>
<div>const now = +new Date()</div>
<br/>
<h4>Додавання/віднімання часу</h4>
<div>const twoDaysAfterNow = new Date(now + 2 * day)</div>
<div>const twoDaysBeforeNow = new Date(now - 2 * day)</div>
<br/>
<div>const oneHourBeforeNow = new Date(now - hour)</div>
<div>const treeHourAfterNow = new Date(now + 3 * hour)</div>
<br/>
<h4>Різниця між датами в мілісекундах</h4>
<h6>після віднімання можна розділити на hour або day щоб отримати результат в інших одиницях вимірювання</h6>
<div>+twoDaysBeforeNow - now</div>
      `
    }),
    name: 'operationWithDate',
    args: {
    },
    parameters: {
      docs: { source: { code: `
const second = 1000
const minute = second * 60
const hour = minute * 60
const day = hour * 24

const now = +new Date()

const twoDaysAfterNow = new Date(now + 2 * day)
const twoDaysBeforeNow = new Date(now - 2 * day)

const oneHourBeforeNow = new Date(now - hour)
const treeHourAfterNow = new Date(now + 3 * hour)

`, format: true, language: 'js' } },
      viewport: { defaultViewport: 'responsive' }
    }
  }

  export const TodayTomorrowYesterday = {
    render: (args) => ({
      setup() {
        return { args }
      },
      template: `
        <div>import { isToday, isYesterday, isTomorrow } from 'date-fns'</div>
        <br/>
        <div>const now = new Date()</div>
        <div>isToday(now)</div>
        <div>isYesterday(now)</div>
        <div>isTomorrow(now)</div>
      `
    }),
    name: 'todayTomorrowYesterday',
    args: {
    },
    parameters: {
      docs: { source: { code: `
import { isToday, isYesterday, isTomorrow } from 'date-fns'

const now = new Date()
isToday(now)
isYesterday(now)
isTomorrow(now)
        `, format: true, language: 'js' } },
      viewport: { defaultViewport: 'responsive' }
    }
  }

  export const StartEndOfDateRanges = {
    render: (args) => ({
      setup() {
        return { args }
      },
      template: `
        <div>import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns'</div>
        <br/>
        <div>const now = new Date()</div>
        <div>startOfDay(now)</div>
        <div>endOfDay(now)</div>
        <div>startOfWeek(now, { weekStartsOn: 1 })</div>
        <div>endOfWeek(now, { weekStartsOn: 1 })</div>
        <div>startOfMonth(now)</div>
        <div>endOfMonth(now)</div>
      `
    }),
    name: 'startEndOfDateRanges',
    args: {},
    parameters: {
      docs: {
        source: {
          code: `
import {
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth
} from 'date-fns'

const now = new Date()

startOfDay(now)
endOfDay(now)

startOfWeek(now, { weekStartsOn: 1 }) // понеділок
endOfWeek(now, { weekStartsOn: 1 })   // неділя

startOfMonth(now)
endOfMonth(now)
          `,
          format: true,
          language: 'js'
        }
      },
      viewport: { defaultViewport: 'responsive' }
    }
  }

  export const CompareDate = {
    render: () => ({
      setup() {
        const date1 = new Date('2025-07-30T10:00:00');
        const date2 = new Date('2025-07-30T15:00:00');
  
        const ts1 = date1.getTime();
        const ts2 = date2.getTime();
  
        const areEqual = ts1 === ts2;
        const isBefore = ts1 < ts2;
        const isAfter = ts1 > ts2;
  
        return {
          date1,
          date2,
          ts1,
          ts2,
          areEqual,
          isBefore,
          isAfter,
        };
      },
      template: `
        <div><strong>Дата 1:</strong> {{ date1.toISOString() }}</div>
        <div><strong>Дата 2:</strong> {{ date2.toISOString() }}</div>
        <div><strong>timestamp 1:</strong> {{ ts1 }}</div>
        <div><strong>timestamp 2:</strong> {{ ts2 }}</div>
        <div><strong>Чи однакові:</strong> {{ areEqual }}</div>
        <div><strong>Чи перша раніше:</strong> {{ isBefore }}</div>
        <div><strong>Чи перша пізніше:</strong> {{ isAfter }}</div>
      `
    }),
    name: 'compareDate',
    parameters: {
      docs: {
        source: {
          code: `
  const ts1 = +new Date('2025-07-30T10:00:00')
  const ts2 = +new Date('2025-07-30T15:00:00')
  
  const areEqual = ts1 === ts2
  const isBefore = ts1 < ts2
  const isAfter = ts1 > ts2
          `,
          format: true,
          language: 'js'
        }
      },
      viewport: { defaultViewport: 'responsive' }
    }
  }

  export const CompareWithDateFns = {
    render: () => ({
      setup() {
        const date1 = new Date('2025-07-30T10:00:00');
        const date2 = new Date('2025-07-30T15:00:00');
  
        const areEqual = isEqual(date1, date2);
        const isBeforeResult = isBefore(date1, date2);
        const isAfterResult = isAfter(date1, date2);
  
        return {
          date1,
          date2,
          areEqual,
          isBeforeResult,
          isAfterResult,
        };
      },
      template: `
        <div><strong>Дата 1:</strong> {{ date1.toISOString() }}</div>
        <div><strong>Дата 2:</strong> {{ date2.toISOString() }}</div>
        <div><strong>Чи однакові (isEqual):</strong> {{ areEqual }}</div>
        <div><strong>Чи перша раніше (isBefore):</strong> {{ isBeforeResult }}</div>
        <div><strong>Чи перша пізніше (isAfter):</strong> {{ isAfterResult }}</div>
      `
    }),
    name: 'compareWithDateFns',
    parameters: {
      docs: {
        source: {
          code: `
  import { isEqual, isBefore, isAfter } from 'date-fns'
  
  const date1 = new Date('2025-07-30T10:00:00')
  const date2 = new Date('2025-07-30T15:00:00')
  
  const areEqual = isEqual(date1, date2)
  const isBeforeResult = isBefore(date1, date2)
  const isAfterResult = isAfter(date1, date2)
          `,
          format: true,
          language: 'js'
        }
      },
      viewport: { defaultViewport: 'responsive' }
    }
  }

export const ParseDateFromString = {
  render: (args) => ({
    setup() {
      const { dateStrings, formats } = args

      function parseWithFormat(dateString, format) {
        const parsed = parse(dateString, format, new Date(), { locale: uk })
        console.log(dateString, format)
        return parsed
      }

      return { dateStrings, formats, parseWithFormat }
    },
    template: `
      <div v-for="(dateStr, idx) in dateStrings" :key="idx">
        <strong>Вхід:</strong> {{ dateStr }}<br/>
        <div>
          <strong>Формат:</strong> {{ formats[idx] }}<br/>
          <strong>Парс результат:</strong> {{ parseWithFormat(dateStr, formats[idx]) }}<br/><br/>
        </div>
        <hr/>
      </div>
    `
  }),
  name: 'parseDateFromString',
  args: {
    dateStrings: [
      '30.07.2025 ср 13:45',
      '5 серпня 2025',
      '30/07/2025'
    ],
    formats: [
      'dd.MM.yyyy EEEEEE HH:mm',
      'd MMMM yyyy',
      'dd/MM/yyyy'
    ]
  },
  parameters: {
    docs: {
      source: {
        code: `
import { parse } from 'date-fns'
import { uk } from 'date-fns/locale'

const date1 = parse('30.07.2025 середа 14:30', 'dd.MM.yyyy EEEEEE HH:mm', new Date(), { locale: uk })
const date2 = parse('5 серпня 2025, понеділок', 'd MMMM yyyy, EEEEEE', new Date(), { locale: uk })
const date2 = parse('30/07/2025', 'dd/MM/yyyy', new Date(), { locale: uk })

console.log(date1)
console.log(date2)
        `,
        format: true,
        language: 'js'
      }
    },
    viewport: { defaultViewport: 'responsive' }
  }
}

  
