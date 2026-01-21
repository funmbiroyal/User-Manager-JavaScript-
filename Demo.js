
const UserManager = require('./UserManager');
(async () => {
  const user = await UserManager.signup({ username: 'Grace', email: 'grace@test.com', password: '12345', role: 'admin' });
  console.log('New User:', user);

// Attempt login with wrong password
try {
  await UserManager.login({
    email: 'grace@test.com',
    password: 'wrongpassword'
  });
} catch (err) {
  console.log(err.message,': Wrong password test passed, you can now enter the correct password to log in');
}


  const loginRes = await UserManager.login({ email: 'grace@test.com', password: '12345' });
  console.log('Login:', loginRes);

  const updatedUser = await UserManager.updateProfile(user.id, { username: 'Grace Updated' });
  console.log('Updated:', updatedUser);

  console.log('All Users:', UserManager.getAllUsers());

  const deletedUser =UserManager.deleteUser(user.id);
  console.log('Deleted:', deletedUser);

  console.log('Users after deletion:',UserManager.getAllUsers());
})();
