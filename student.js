class Student {
    constructor(name, age, group, hobby) {
        this.name = name;
        this.age = age;
        this.group = group;
        this.hobby = hobby
    }
    hello() {
        console.log(`Hello, my name is ${this.name}`);
    }
}
module.exports = Student;