const users = [];
let nextId = 1;

const Adduser = (user) => {
  const newUser = { id: nextId++,
    username: user.username,
    email: user.email,
    passwordHash: user.passwordHash

  };
  users.push(newUser);
  return newUser;
}
 

const findByUsername = (username) => {
  return users.find(u => u.username === username);
}

module.exports = {
  Adduser,
  findByUsername
};
