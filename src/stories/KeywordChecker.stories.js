import KeywordChecker from './examples/KeywordChecker.vue?raw'
import { keywordChecker } from '@/utils/keywordChecker'

export default {
    title: 'SLON/FUNCTIONS/keywordChecker'
}

export const Example = {
    render: (args) => ({
      setup() {
        return { args, keywordChecker }
      },
      template: `
        <p>{{ args.text }}</p>
        <p>
            Has Ipsum: 
            <span :class="keywordChecker(args.text, args.ipsumKeywords) ? 'text-green' : 'text-red'">
                {{ keywordChecker(args.text, args.ipsumKeywords) }}
            </span>
        </p>
        <p>
            Has Consectetur: 
            <span :class="keywordChecker(args.text, args.consecteturKeywords) ? 'text-green' : 'text-red'">
                {{ keywordChecker(args.text, args.consecteturKeywords) }}
            </span>
        </p>
        <p>
            Has Blabla: 
            <span :class="keywordChecker(args.text, args.blablaKeywords) ? 'text-green' : 'text-red'">
                {{ keywordChecker(args.text, args.blablaKeywords) }}
            </span>
        </p>
        <p>
            Has multi words(lorem ipsum doLor sit amet): 
            <span :class="keywordChecker(args.text, args.multiWords) ? 'text-green' : 'text-red'">
                {{ keywordChecker(args.text, args.multiWords) }}
            </span>
        </p>
        `
    }),
    name: 'Example',
    args: {
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ut scelerisque elit. Nulla nec gravida leo. Quisque eget auctor ex, ac blandit augue. Donec vulputate tortor id ligula luctus, at laoreet lorem lacinia. Ut ullamcorper scelerisque sapien, vel convallis erat. blabla test muLty words',
        ipsumKeywords: ["lorem", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"],
        consecteturKeywords: ["check33", "search", "keyword", "text", "array", "function", "global", "input", "consectetur", "check"],
        blablaKeywords: ["blabla", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"],
        multiWords: ["lorem ipsum doLor sit amet"]
    },
    parameters: {
      docs: { source: { code: KeywordChecker, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}