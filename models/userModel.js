const users = [];

module.exports = {
  users,
  addUser: (user) => users.push(user),
  findUserByUsername: (username) => users.find((u) => u.username === username),
};
