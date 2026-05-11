let students = ["alliance", "aline", "Irakoze", "ange"];

console.log("First student:", students[0]);

console.log("Last Student:", students[students.length -1]);

students.push("aman");

students.pop();

for (let i=0; i < students.length; i++)
    console.log("student:", students[i])

let school = {
    name: "Gs Nyabiheke",
    location: "Gatsibo",
    students: 600
};

console.log("School name :", school.name)

console.log("School location :", school.location)

school.email = "gsnyabiheke@gmail.com";
school.students = 601;

console.log("new contact addresses of school:", school)

function greet() {
    console.log("Hello! How are you!");
}

function addnumbers(a,b) {
    return a + b;
    
}
console.log(addnumbers(2,3));

greet();
addnumbers();





