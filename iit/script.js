const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

function getActiveUsers(users) {
  return users.filter(user => user.isActive);
}

const getUserNames = (users) => users.map(user => user.name);

function findUserById(users, id) {
  return users.find(user => user.id === id) || null;
}

function getUsersStatistics(users) {
  const active = users.filter(user => user.isActive).length;
  return {
    total: users.length,
    active: active,
    inactive: users.length - active
  };
}

function getAverageAge(users) {
  const sum = users.reduce((acc, user) => acc + user.age, 0);
  return sum / users.length;
}

function groupUsersByCity(users) {
  return users.reduce((acc, user) => {
    if (!acc[user.city]) {
      acc[user.city] = [];
    }
    acc[user.city].push(user);
    return acc;
  }, {});
}


console.log("Задание 1");
console.log(getActiveUsers(users));

console.log("\nЗадание 2");
console.log(getUserNames(users));

console.log("\nЗадание 3");
console.log(findUserById(users, 4));
console.log(findUserById(users, 99));

console.log("\nЗадание 4");
console.log(getUsersStatistics(users));

console.log("\nЗадание 5");
console.log(getAverageAge(users));

console.log("\nЗадание 6");
console.log(groupUsersByCity(users));
