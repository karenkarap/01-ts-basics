function printUserInfo(name: string, age: number, email?: string): void {
  console.log('Name:', name);
  console.log('Age:', age);
  if (email) {
    console.log('Email:', email);
  }
}

printUserInfo('Alice', 30);
printUserInfo('Bob', 25, 'bob@mail.com');

// variant 2 with type
// type UserInfo = (name: string, age: number, email?: string) => void;

// const printUserInfo: UserInfo = function (name, age, email) {
//   console.log("Name:", name);
//   console.log("Age:", age);
//   if (email) {
//     console.log("Email:", email);
//   }
// };

// printUserInfo("Alice", 30);
// printUserInfo("Bob", 25, "bob@mail.com");
