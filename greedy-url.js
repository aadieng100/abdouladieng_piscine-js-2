// const dataSet = `qqq http:// qqqq q qqqqq https://something.com/hello qqqqqqq qhttp://example.com/hello?you=something&something=you qq 233.123.12.234 qw w wq wqw  wqw  ijnjjnfapsdbjnkfsdiqw klfsdjn fs fsd https://devdocs.io/javascript/global_objects/object/fromentries njnkfsdjnk sfdjn fsp fd192.168.1.123:8080 https://devdocs.io/javascript/global_objects/regexp/@@split
// htpp://wrong/url hello %$& wf* ][½¬ http://correct/url?correct=yes è[}£§ https://nan-academy.github.io/js-training/?page=editor#data.nested 255.256.1233.2
// ssages has become an accepted http://hummm/how?how=come&same=[123,21]&you=nextperson&id=123312&next=123DSAD&ok=true&notOk=true part of many cultures, as happened earlier with emailing. htt://[1] This makes texting a quick and http://www.example.com/mypage.html?crcat=test&crsource=test&crkw=buy-a-loteasy way to communicate 255.256.2 with friends, family and colleagues, including 255.256.555.2 in contexts where a call would be when one knows the other person is busy 192.169.1.23 with family or work activities).; 172.01.123.254:1234
// for example, to order products or 10.1.23.7 http://www_example.com/
// services fromhttps://regex-performance.github.io/exercises.html
// this permits communication even between busy individuals255.253.123.2:8000 https: // . Text messages can also http:// be used to http://example.com/path?name=Branch&products=[Journeys,Email,Universal%20Ads]interact with automated systems,https:// regex -performance.github.io/ exercises.html172.01.123.999:1234
// https//nan-academy.github.io/js-training/?page=editor#data.nested impolite or inappropriate (e.g., calling very late at night orhttp://localhost/exercises
// https://192.168.1.123?something=nothing&pro=[23] htts:/nan-academy.github.io/js-training?b=123&a=123/?page=editor#data.nested  Like e-mail and voicemail and unlike calls https://www.notherExample.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot&id=3&qwe=ty (in which the caller hopes to speak directly with the recipient),
// http://www.example.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot texting does not require the caller and recipient to both be free at the same moment0.0.0.0`

const urlReg = /(http|https):\/\/\w+\S+/g

const getURL = (str) => {
    return str.match(urlReg)
}

const greedyQuery = (str) => {
    const all = str.match(urlReg)
    let res = []
    for (let elem of all) {
        if (atLeast3(elem)) {
            res.push(elem)
        }
    }
    return res
}

const notSoGreedy = (str) => {
    const all = str.match(urlReg)
    let res = []
    for (let elem of all) {
        if (least2Most3(elem)) {
            res.push(elem)
        }
    }
    return res
}


const atLeast3 = (str) => {
    let sign = 0, equal = 0 
    for (let i = 0 ; i < str.length ; i++) {
        if (str[i] === '&' || str[i] === '?') {
            sign++
        }
        if (str[i] === '=') {
            equal++
        }
        if (sign >= 3 && equal >= 3) {
            return true
        }
    }
    return false
}

const least2Most3 = (str) => {
    let sign = 0, equal = 0 
    for (let i = 0 ; i < str.length ; i++) {
        if (str[i] === '&' || str[i] === '?') {
            sign++
        }
        if (str[i] === '=') {
            equal++
        }
    }
    if ((sign === 2 || sign === 3) && (sign === equal) ) {
        return true
    }
    return false
}

// console.log(notSoGreedy(dataSet))
// const $notSoGreedy = [
//     'http://example.com/hello?you=something&something=you',
//     'http://www.example.com/mypage.html?crcat=test&crsource=test&crkw=buy-a-loteasy',
//     'http://example.com/path?name=Branch&products=[Journeys,Email,Universal%20Ads]interact',
//     'https://192.168.1.123?something=nothing&pro=[23]',
//   ]
