// 👇️ named export
export const singleNumbers = {
    '.': ' ',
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
    '.': ' ',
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
    2: 'miljoen',
    3: 'miljard',
    4: 'biljoen',
    5: 'biljard',
    6: 'triljoen',
    7: 'triljard'
}

export function translateNumber(number) {
    if (number === '') {
        return ''
    }

    let translatedString = []
    const str = parseInt(number).toLocaleString('nl-NL', {}).split('.');

    if (str === 0) {
        return singleNumbers[0]
    }

    str.reverse().forEach(function (item, index) {
        const last2 = item.slice(-2)
        if (last2 === '0') {
            return
        }

        let hundredText = '';
        let hundredNumber = item.replace(last2, '')
        if (hundredNumber && hundredNumber >= 1) {
            if (index === 0 && parseInt(str[index + 1]).toString().length === 1 && parseInt(str[index + 1]) > 0 && hundredNumber >= 1) {
                hundredText += format(parseInt(str[index + 1]) + hundredNumber)
                str[index + 1] = str[index + 1].replace(/.$/, '0')
            } else if (hundredNumber > 1) {
                console.log("AA");
                hundredText += singleNumbers[hundredNumber]
            }
            hundredText += 'honderd'
        }
        translatedString.push(hundredText + format(last2, index !== 1) + (parseInt(item) > 0 ? postFix[index] : ''))
    })


    // let combinedGroup = false
    // console.log(formatted)
    // formatted.forEach(function (item, index) {
    //     if (item.length === 3 && parseInt(item[0]) > 0) {
    //         if (item[0] !== '1' && !combinedGroup) {
    //             translatedString += singleNumbers[item[0]]
    //         }
    //         translatedString += 'honderd'
    //     }
    //     translatedString += getString(item, true)
    // });

    return translatedString.reverse().join(' ')
}

export function format(item, showLastNumber = true) {
    let translatedString = ''

    if (exceptions.hasOwnProperty(item)) {
        return exceptions[item]
    }

    if (item.slice(-1) !== '0' && showLastNumber) {
        translatedString += singleNumbers[item.slice(-1)]
    }
    if (item.length > 1 && item.slice(-2, -1) !== '0') {
        if (item.slice(-1) !== '0') {
            translatedString += 'en'
        }
        if (exceptions.hasOwnProperty(item.slice(-2, -1) + '0')) {
            translatedString += exceptions[item.slice(-2, -1) + '0']
        } else if (item.slice(-2, -1) !== '0') {
            translatedString += singleNumbers[item.slice(-2, -1)] + 'tig'
        }
    }
    return translatedString
}



export function getString(item, showLastNumber) {
    let translatedString = ''

    if (exceptions.hasOwnProperty(item)) {
        return exceptions[item]
    }

    if ((item.slice(-1) !== '0' || item === '0') && showLastNumber) {
        translatedString += singleNumbers[item.slice(-1)]
    }
    if (item.length > 1 && item.slice(-2, -1) !== '0') {
        if (item.slice(-1) !== '0') {
            translatedString += 'en'
        }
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