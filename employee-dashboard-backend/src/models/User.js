const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

class User {
  constructor({ id, email, password, role, employeeId }) {
    this.id = id || uuidv4();
    this.email = email;
    this.password = password;
    this.role = role || 'user';
    this.employeeId = employeeId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }

  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }

  toJSON() {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}

module.exports = User;
