function getAge(yearBirth) {
    let currentDate = new Date()
    let currentYear = currentDate.getFullYear()
    return currentYear - yearBirth
}

console.log(getAge(2006))