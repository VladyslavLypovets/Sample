import {removeEmojis, replaceEmojis} from '@/utils/emojis'
import EmojisRemove from './examples/EmojisRemove.vue?raw'
import EmojisReplace from './examples/EmojisReplace.vue?raw'

export default {
    title: 'SLON/FUNCTIONS/emojis',
}

export const RemoveEmojis = {
    render: (args) => ({
      setup() {
        const result = removeEmojis(args.text) // Викликаємо всередині setup()
        return { args, result }
      },
      template: `
            <div>
                <p>Текст:</p>
                <p>{{args.text}}</p>
                <br />
                <p>Результат:</p>
                <p>{{result}}</p> <!-- Використовуємо реактивну змінну -->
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

export const ReplaceEmojis = {
    render: (args) => ({
      setup() {
        const result = replaceEmojis(args.text, args.replacement)
        return { args, result }
      },
      template: `
            <div>
                <p>Текст:</p>
                <p style="white-space: pre-line;">{{args.text}}</p>
                <br />
                <p>Результат:</p>
                <p style="white-space: pre-line;">{{result}}</p>
            <div>
        `
    }),
    name: 'ReplaceEmojis',
    args: {
        replacement: {
            "🚀": "ракета",
            "🔥": "ВОГОНЬ",
            "☀": "Сонце️",
            "⚽": "Футбольний Мяч"
        },
        text: `Привіт! 😊😊😊 \n Це 🚀, а це 🔥, а це ☀️, а це ⚽!`,
    },
    parameters: {
      docs: { source: { code: EmojisReplace, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}