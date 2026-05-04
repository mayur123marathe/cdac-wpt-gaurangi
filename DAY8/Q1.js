class Employee {
    constructor(name, email, salary, department) {
        this.name = name;
        this.email = email;
        this.salary = Number(salary); // Ensure salary is a number
        this.department = department;
    }

    calculateTax() {
        // Simple logic: 10% tax
        return this.salary * 0.1;
    }
}

function createEmployee() {
    // 1. Grab data from input tags
    const nameVal = document.getElementById('name').value;
    const emailVal = document.getElementById('email').value;
    const salaryVal = document.getElementById('salary').value;
    const deptVal = document.getElementById('dept').value;

    // 2. Instantiate the object
    const emp = new Employee(nameVal, emailVal, salaryVal, deptVal);

    // 3. Check object and method in console
    console.log("Employee Object:", emp);
    console.log("Calculated Tax:", emp.calculateTax());
}
