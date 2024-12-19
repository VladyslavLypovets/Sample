import {h} from 'vue';
const highlight = (text, highlightRules = []) => {

    const rules = highlightRules;
    let finalHTML = text || '';

    rules.forEach(rule => {
        finalHTML = finalHTML.replace(rule.regx, rule.replacement)
    })

    return  h(
        'div',
        {class: "colorize-title text-truncate"},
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