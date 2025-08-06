const student = {
    name:"Chandu",
    age:21,
    course: "BCA",

getDetails: function()
{
    return `Name: ${this.name}, Age: ${this.age},Course: ${this.course}`;
},
updateAge: function (newAge)
{
    this.age=newAge;
}
};
console.log("Initial Student Details:");
console.log(student.getDetails());
student.updateAge(22);
console.log("\nAfter Updating Age:");
console.log(student.getDetails());