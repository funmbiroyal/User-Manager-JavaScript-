const bcrypt = require('bcryptjs');


class User {
  constructor({ id, username, email, password, role = 'user' }) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password; 
    this.role = role;
  }
}



const users = [];

const UserManager = {
  
  async signup({ username, email, password, role }) {
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      id: Date.now(), 
      username,
      email,
      password: hashedPassword,
      role: role || 'user'
    });
    users.push(user);
    return { id: user.id, username: user.username, email: user.email, role: user.role };
  },

  async login({ email, password }) {
    const user = users.find(u => u.email === email);
    if (!user) throw new Error('User not found');
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error('Password incorrect');
    return { message: 'Login successful', user: { id: user.id, username: user.username, email: user.email, role: user.role } };
  },


  async updateProfile(userId, { username, email, password, role }) {
    const user = users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');
    if (username) user.username = username;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    if (role) user.role = role;
    return { id: user.id, username: user.username, email: user.email, role: user.role };
  },

 
  deleteUser(userId) {
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) throw new Error('User not found');
    const removed = users.splice(index, 1)[0];
    return { message: 'User deleted', user: { id: removed.id, username: removed.username, email: removed.email, role: removed.role } };
  },

  getAllUsers() {
    return users.map(u => ({ id: u.id, username: u.username, email: u.email, role: u.role }));
  }
};
module.exports = UserManager;
