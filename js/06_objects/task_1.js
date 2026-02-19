let user1={
  name: 'Игорь',
  age: 17
}

let user2={
  name: 'Оля',
  age: 21
}

function getOlderUser(userOne, userTwo) {
  if (user1.age < user2.age) {
    return user2.name
  } else {
    return user1.name
  }
}

let result = getOlderUser(user1, user2)
console.log('Старший пользователь:',result);