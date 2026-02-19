let allUsers = [
  {
    name: 'Валя',
    age: 11
  },
  {
    name: 'Таня',
    age: 24
  },
  {
    name: 'Рома',
    age: 21
  },
  {
    name: 'Надя',
    age: 34
  },
  {
    name: 'Антон',
    age: 7
  }
]

function getOlderUserArray() {
  let oldestUsers = [];
  let maxAge = 0;

  for (let i = 0; i < allUsers.length; i++) {
    let objAge = allUsers[i].age
    let objName = allUsers[i].name
    if (objAge > maxAge) {
      maxAge = objAge;
      oldestUsers = objName;
    }
  }  
  return oldestUsers;
}

let result2 = getOlderUserArray()
console.log('Старший пользователь:', result2);