const { v4: uuidv4 } = require('uuid');

class Employee {
  constructor({
    id,
    firstName,
    lastName,
    email,
    phone,
    department,
    role,
    salary,
    hireDate,
    status,
    address
  }) {
    this.id = id || uuidv4();
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.department = department;
    this.role = role;
    this.salary = salary;
    this.hireDate = hireDate || new Date();
    this.status = status || 'active';
    this.address = address || {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    };
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  update(data) {
    Object.keys(data).forEach(key => {
      if (data[key] !== undefined && key !== 'id' && key !== 'createdAt') {
        this[key] = data[key];
      }
    });
    this.updatedAt = new Date();
  }
}

module.exports = Employee;
