class Person {
    #id; 

    constructor(name, age, id) {
        if (this.constructor === Person) {
            throw new Error("Person class can't be instanced.");
        }
        this.name = name;
        this.age = age;
        this.#id = id;
    }

    get id() { return this.#id; }
    set id(val) { this.#id = val; }

    display() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

class Employee extends Person {
    static employeeCount = 0; 

    constructor(name, age, id, salary) {
        super(name, age, id);
        this.salary = salary;
        Employee.employeeCount++;
    }

    static displayHTRules() {
        console.log("HR Rules: 1. Punctuality 2. Respect 3. Deadlines.");
    }

    display() {
        console.log(`Employee: ${this.name}, Salary: ${this.salary}`);
    }

    calculateSalary(bonus = 0, tax = 0) {
        return this.salary + bonus - tax;
    }
}

class Student extends Person {
    constructor(name, age, id) {
        super(name, age, id);
        this.courses = []; 

        if (new.target !== Student) {
            throw new Error("Student class is sealed and cannot be inherited.");
        }
    }
}

class Course {
    constructor(title, code) {
        this.title = title;
        this.code = code;
    }
}

const SalaryMixin = {
    showSalary() {
        console.log(`Salary: ${this.salary}`);
    },
    increaseSalary(amount) {
        this.salary += amount;
        console.log(`New Salary: ${this.salary}`);
    }
};

Object.assign(Employee.prototype, SalaryMixin);

const ScientificDepartment = {
    name: "CS Department",
    Location: "Mansoura University",
    Address: {
        City: "Mansoura",
        Street: "University St.",
        zipCode: "35516"
    },
    display() {
        console.log(`Dept: ${this.name}, City: ${this.Address.City}`);
    }
};

try {
    const emp1 = new Employee("Rawan", 21, "E123", 9000);
    emp1.display();
    emp1.showSalary();
    
    Employee.displayHTRules();
    console.log(`Count: ${Employee.employeeCount}`);

    ScientificDepartment.display();
} catch (e) {
    console.log("Error: " + e.message);
}

/* ANSWERS:
  - Static vs Member method: Static belongs to the class (called via ClassName), Member belongs to instance.
  - Getters & Setters: Better for encapsulation and data validation.
  - Overloading: Simulated in JS via default parameters.
  - Interface vs Abstract: Interface is a contract, Abstract is a partial base class. Both simulated in JS.
  - Literal vs Class: Literal for single use, Class for multiple instances.
*/