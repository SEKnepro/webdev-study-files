let userName = 'Pavel';
let userSurname = 'Durov';

editName = userName.toLowerCase();
editSurname = userSurname.toLowerCase();

let NameFirst = editName.substring(0, 1);
let SurnameFirst = editSurname.substring(0, 1);
let Name = (NameFirst.toUpperCase() + editName.substring(1));
let Surname = (SurnameFirst.toUpperCase() + editSurname.substring(1));

console.log((Name === userName && Surname === userSurname) ?  'Имя осталось без изменений:' : 'Имя было преобразовано:', Name, Surname)