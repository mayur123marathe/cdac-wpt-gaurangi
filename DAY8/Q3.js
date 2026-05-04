// 1. Create the Person constructor function
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// 2. Add the greet method to Person's prototype
Person.prototype.greet = function() {
    return `Hello, I'm ${this.name}!`;
};

// 3. Create the Student constructor function
function Student(name, age, subject) {
    // Call the Person constructor to inherit properties (name and age)
    Person.call(this, name, age); 
    this.subject = subject;
}

// 4. INHERITANCE STEP: Link Student prototype to Person prototype
// This allows Student to access Person's methods (like greet)
Student.prototype = Object.create(Person.prototype);

// 5. Reset the constructor pointer (good practice)
Student.prototype.constructor = Student;
//Student.prototype=new Person()

// 6. Add the study method to Student's prototype
Student.prototype.study = function() {
    return `${this.name} is studying ${this.subject}.`;
};

// --- TESTING THE CODE ---
const student1 = new Student("Aryan", 20, "JavaScript");

console.log(student1.greet()); // Output: Hello, I'm Aryan! (Inherited)
console.log(student1.study()); // Output: Aryan is studying JavaScript. (Own method)
