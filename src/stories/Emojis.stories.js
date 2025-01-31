import {removeEmojis, replaceEmojis} from '@/utils/emojis'
import EmojisRemove from './examples/EmojisRemove.vue?raw'
import EmojisReplace from './examples/EmojisReplace.vue?raw'

export default {
    title: 'SLON/FUNCTIONS/emojis',
}

export const EmojisRemoveExample = {
    render: (args) => ({
      setup() {
        return { args, removeEmojis }
      },
      template: `
            <div>
                <p>Текст:</p>
                <p>{{args.text}}</p>
                <br />
                <p>Результат:</p>
                <p>{{removeEmojis(args.text)}}</p>
            <div>
        `
    }),
    name: 'RemoveEmojis',
    args: {
        text: `Привіт! 😊😊😊 Це тестовий текст з використанням emoji 🚀.
 Ми перевіряємо, як працює функція по видаленню emoji з текста 🔥🚀☀️🍕🎉😍💡📅✈️⚽🐱❤️😂🔥`
    },
    parameters: {
      docs: { source: { code: EmojisRemove, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

// export const EmojisReplaceExample = {
//     render: (args) => ({
//       setup() {
//         return { args, replaceEmojis }
//       },
//       template: `
//             <div>
//                 <p>Текст:</p>
//                 <p style="white-space: pre-line;">{{args.text}}</p>
//                 <br />
//                 <p>Результат:</p>
//                 <p style="white-space: pre-line;">{{replaceEmojis(args.text, args.replacement)}}</p>
//             <div>
//         `
//     }),
//     name: 'ReplaceEmojis',
//     args: {
//         replacement: {
//             "🚀": "ракета",
//             "🔥": "ВОГОНЬ",
//             "☀": "Сонце️",
//             "⚽": "Футбольний Мяч"
//         },
//         text: `Привіт! 😊😊😊 \n Це 🚀, а це 🔥, а це ☀️, а це ⚽!`,
//     },
//     parameters: {
//       docs: { source: { code: EmojisReplace, format: true, language: 'html' } },
//       viewport: { defaultViewport: 'responsive' }
//     }
// }