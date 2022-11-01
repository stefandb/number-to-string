// 👇️ named export
export const singleNumbers = {
    0: 'nul',
    1: 'een',
    2: 'twee',
    3: 'drie',
    4: 'vier',
    5: 'vijf',
    6: 'zes',
    7: 'zeven',
    8: 'acht',
    9: 'negen',
};

// 👇️ named export
export const tens = {
    10: 'nul',
    20: 'een',
    30: 'drie',
    40: 'vier',
    50: 'vijf',
    60: 'zes',
    70: 'zeven',
    80: 'acht',
    90: 'negen',
};

export const exceptions = {
    11: 'elf',
    12: 'twaalf',
    13: 'dertien',
    14: 'viertien',
    15: 'vijftien',
    16: 'zestien',
    17: 'zeventien',
    18: 'achttien',
    19: 'negentien',

    10: 'tien',
    20: 'twintig',
    30: 'dertig',
    40: 'veertig',
}

export const postFix = {
    0: '',
    1: 'duizend',
    2: 'miljoen'
}

export function translateNumber(number) {
    const formatted = number.toLocaleString('nl-NL', {}).split(".")
    let translatedString = ''
    let combinedGroup = false
    formatted.forEach(function (item, index) {
        if (index !== '0' && item === '000') {
            return
        }
        if (item.length === 3 && parseInt(item[0]) > 0) {
            if (item[0] !== '1' && !combinedGroup) {
                translatedString += singleNumbers[item[0]]
            }
            translatedString += 'honderd'
        }
        combinedGroup = false

        if (exceptions.hasOwnProperty(item.slice(-2))) {
            translatedString += exceptions[item.slice(-2)]
            return
        }

        let showLastNumber = true
        if (index !== formatted.length - 1) {
            if (item.slice(-1) === '1') {
                showLastNumber = false
            }

        }




        let postFixIndex = (formatted.length - 1) - index
        if (index === 0 && formatted.length > 1) {
            postFixIndex = formatted.length - 1
        }

        if ((item.length === 1 || item.slice(-2, -1) === '0') && formatted[index + 1] && formatted[index + 1][0] !== '0') {
            combinedGroup = true
            let combined = item.slice(-1) + formatted[index + 1][0]
            translatedString += getString(combined, true)
        } else {
            translatedString += getString(item, showLastNumber)

            translatedString += postFix[postFixIndex]
        }
    });

    return translatedString
}

export function getString(item, showLastNumber) {
    let translatedString = ''

    if (exceptions.hasOwnProperty(item)) {
        return exceptions[item]
    }

    console.log(item, 'DF')
    if ((item.slice(-1) !== '0' || item === '0') && showLastNumber) {
        console.log(item, 'B')
        translatedString += singleNumbers[item.slice(-1)]
    }
    if (item.length > 1 && item.slice(-2, -1) !== '0') {
        if (item.slice(-1) !== '0') {
            translatedString += 'en'
        }
        console.log(item.slice(-2, -1), 'AA')
        if (exceptions.hasOwnProperty(item.slice(-2, -1) + '0')) {
            translatedString += exceptions[item.slice(-2, -1) + '0']
        } else if (item.slice(-2, -1) !== '0') {
            translatedString += singleNumbers[item.slice(-2, -1)] + 'tig'
        }
    }
    return translatedString
}

const str = 'hello';

// ✅ Works
export default str;