let whiteList = ['my-email@gmail.ru', 'jsfunc@mail.ru', 'annavkmail@vk.ru', 'fullname@skill.ru', 'goodday@day.ru', 'madday@day.ru']
let blackList = ['jsfunc@mail.ru','goodday@day.ru']

function filter(whiteList, blackList) {
    let filteredList = []

    for (let a = 0; a < whiteList.length; ++a) {
        if (!blackList.includes(whiteList[a])) {
            filteredList.push(whiteList[a])
        } 
    }

    return filteredList
}

let result = filter(whiteList, blackList)

console.log(result)