const User = require('../models/User');
const Employee = require('../models/Employee');
const { users, employees } = require('../config/db');

const seedData = async () => {
  // Clear existing data
  users.length = 0;
  employees.length = 0;

  // Create employees first
  const employee1 = new Employee({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    department: 'Engineering',
    role: 'Senior Software Engineer',
    salary: 95000,
    hireDate: new Date('2022-01-15'),
    status: 'active',
    address: {
      street: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102'
    }
  });

  const employee2 = new Employee({
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+1234567891',
    department: 'Marketing',
    role: 'Marketing Manager',
    salary: 85000,
    hireDate: new Date('2021-06-20'),
    status: 'active',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001'
    }
  });

  const employee3 = new Employee({
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob.johnson@example.com',
    phone: '+1234567892',
    department: 'Sales',
    role: 'Sales Director',
    salary: 105000,
    hireDate: new Date('2020-03-10'),
    status: 'active',
    address: {
      street: '789 Pine Rd',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    }
  });

  const employee4 = new Employee({
    firstName: 'Alice',
    lastName: 'Williams',
    email: 'alice.williams@example.com',
    phone: '+1234567893',
    department: 'HR',
    role: 'HR Manager',
    salary: 80000,
    hireDate: new Date('2021-09-01'),
    status: 'active',
    address: {
      street: '321 Elm St',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601'
    }
  });


  const employee5 = new Employee({
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charlie.brown@example.com',
    phone: '+1234567894',
    department: 'Finance',
    role: 'Financial Analyst',
    salary: 75000,
    hireDate: new Date('2023-02-14'),
    status: 'active',
    address: {
      street: '654 Maple Dr',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101'
    }
  });

  const employee6 = new Employee({
    firstName: 'Diana',
    lastName: 'Prince',
    email: 'diana.prince@example.com',
    phone: '+1234567895',
    department: 'Engineering',
    role: 'Software Engineer',
    salary: 82000,
    hireDate: new Date('2023-05-01'),
    status: 'active',
    address: {
      street: '987 Cedar Ln',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101'
    }
  });

  employees.push(employee1, employee2, employee3, employee4, employee5, employee6);

  // Create admin user
  const adminUser = new User({
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    employeeId: employee1.id
  });
  await adminUser.hashPassword();
  users.push(adminUser);

  // Create regular user
  const regularUser = new User({
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
    employeeId: employee2.id
  });
  await regularUser.hashPassword();
  users.push(regularUser);

  console.log('✅ Seed data created successfully!');
  console.log('\nTest Accounts:');
  console.log('Admin: admin@example.com / admin123');
  console.log('User: user@example.com / user123');
  console.log(`\nCreated ${employees.length} employees and ${users.length} users`);
};

module.exports = seedData;
