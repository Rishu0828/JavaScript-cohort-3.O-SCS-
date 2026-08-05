//OOPS

//Class
// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }

// const john = new Person("John", 30);

// Person.prototype.greet = function () {
//   console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
// };

// john.greet();

/***********************************/

//create constructor using function
// function CreateBook(bookName, authorName, pages) {
//   this.bookName = bookName;
//   this.authorName = authorName;
//   this.pages = pages;
// }

// let book1 = new CreateBook("Harry Potter 1", "J.K. Rowling", 500);
// let book2 = new CreateBook("Chamber of Secrets", "J.K. Rowling", 560);

// console.log(book1);
// console.log(book2);

//************************************* */

// function MakeStudents(fname, lname, contact, age, isVerified) {
//   this.fname = fname;
//   this.lname = lname;
//   this.contact = contact;
//   this.age = age;
//   this.isVerified = isVerified;
//   this.showProfile = function () {
//     if (this.isVerified) {
//       console.log(
//         `Name: ${this.fname} ${this.lname}, Contact: ${this.contact}, Age: ${this.age}`,
//       );
//     } else {
//       console.log("Profile is not verified.");
//     }
//   };
// }

// let s1 = new MakeStudents("Prince", "Kumar", 1234567890, 10, true);
// let s2 = new MakeStudents("Mithu", "Kumar", 1234567890, 7, false);
// let s3 = new MakeStudents("Ashvik", "Gorain", 1234567890, 5, true);
// let s4 = new MakeStudents("Riyansh", "Gorain", 1234567890, 4, false);
// let s5 = new MakeStudents("Advait", "Saw", 1234567890, 2, true);

// s1.showProfile();
// s2.showProfile();
// s3.showProfile();
// s4.showProfile();
// s5.showProfile();

/****************************************/
// using Class

// class MakeStudents {
//   constructor(fname, lname, contact, age, isVerified) {
//     this.fname = fname;
//     this.lname = lname;
//     this.contact = contact;
//     this.age = age;
//     this.isVerified = isVerified;
//   }
// }

// //make showprofile as a protypes of makestudents class
// MakeStudents.prototype.showProfile = function () {
//   if (this.isVerified) {
//     console.log(
//       `Name: ${this.fname} ${this.lname}, Contact: ${this.contact}, Age: ${this.age}`,
//     );
//   } else {
//     console.log("Profile is not verified.");
//   }
// };

// let s1 = new MakeStudents("Prince", "Kumar", 1234567890, 10, true);
// let s2 = new MakeStudents("Mithu", "Kumar", 1234567890, 7, false);
// let s3 = new MakeStudents("Ashvik", "Gorain", 1234567890, 5, true);
// let s4 = new MakeStudents("Riyansh", "Gorain", 1234567890, 4, false);
// let s5 = new MakeStudents("Advait", "Saw", 1234567890, 2, true);

// s1.showProfile();
// s2.showProfile();
// s3.showProfile();
// s4.showProfile();
// s5.showProfile();

/***************************/

//Protype Inheritance
// let dada = {
//   name: "saw dada",
//   age: 80,
//   land: "100 acres",
// };

// let papa = {
//   name: "saw ji",
//   age: 50,
//   shop: "saw general store",
// };

// let beta = {
//   name: "rishu",
//   age: 20,
// };

// beta.__proto__ = papa;

// papa.__proto__ = dada;

// console.log(beta.shop); // beta can access papa's properties through prototype chaining

// console.log(beta.land); // this is prototype chaining, beta can access dada's properties through papa

/********************************/

class User {
  constructor(fname, lname, contact) {
    this.fname = fname;
    this.lname = lname;
    this.contact = contact;
  }

  greetUser() {
    console.log(
      `Hello, ${this.fname} ${this.lname}! Your contact number is ${this.contact}.`,
    );
  }
}

class Admin extends User {
  constructor(fname, lname, contact) {
    super(fname, lname, contact);
    this.accessAdminPanel = true;
  }
}

let u1 = new User("Rishu", " sahu", 1234567890);
let u2 = new Admin("Prince", " Kumar", 1234567890);
u1.greetUser();
u2.greetUser();

console.log(u1);
console.log(u2);
