import {h} from 'vue';
const highlight = (text, highlightRules = [], additionalClasses = 'text-truncate') => {

    const rules = highlightRules;
    let finalHTML = text || '';

    rules.forEach(rule => {
        finalHTML = finalHTML.replace(rule.regx, rule.replacement)
    })

    return  h(
        'div',
        {class: `colorize-title ${additionalClasses}`},
        [
            h(
                'span',
                {
                    innerHTML: finalHTML
                },
            )
        ]
    )
}

export default highlight;