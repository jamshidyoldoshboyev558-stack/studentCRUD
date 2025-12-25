class Teacher {
    constructor(name, age, subject, hobby) {
        this.name = name;
        this.age = age;
        this.subject = subject;
        this.hobby = hobby
    }
    hello() {
        console.log(`Hello, my name is ${this.name}`);
}
}
module.exports = Teacher;