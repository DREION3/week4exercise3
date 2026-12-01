// TODO: Create a global variable called globalCount 
var globalCount ="Count"


// TODO: Create a function that demonstrates local scope 


function myFunction() {
  let carName = "Volvo";
 
}



// TODO: Create a function that tries to modify both variables 

let a = 5;
let b = 10;

function modifyBoth(x, y) {
  x += 1;
  y *= 2;
  return [x, y];
}


[a, b] = modifyBoth(a, b);

console.log(a); // 6
console.log(b); // 20

// TODO: Create a Student constructor function
function Student(name, age, major, gpa) {
  this.name = name;
  this.age = age;
  this.major = major;
  this.gpa = gpa;
  

  this.introduce = function() {
    return `Hi, I'm ${this.name} and I'm studying ${this.major}.`;
  };
}
const student1 = new Student("Alice Johnson", 20, "Computer Science", 3.8);
const student2 = new Student("Marcus Vance", 22, "Mechanical Engineering", 3.5);
const student3 = new Student("Elena Gomez", 19, "Biology", 3.9);

console.log(student1.introduce());


const universityDepartment = {
  departmentName: "School of Engineering and Applied Sciences",
  building: "Tech Hall",
  dean: {
    name: "Dr. Robert Chen",
    email: "rchen@university.edu",
    office: {
      roomNumber: 402,
      floor: 4
    }
  },
  enrolledStudents: [student1, student2],
  isAccredited: true
};

// Example usage of nested properties
console.log(universityDepartment.dean.name);              // Output: Dr. Robert Chen
console.log(universityDepartment.dean.office.roomNumber); // Output: 402
console.log(universityDepartment.enrolledStudents[0].name); // Output: Alice Johnson
