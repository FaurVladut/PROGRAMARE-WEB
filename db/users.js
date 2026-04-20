const crypto = require('crypto');

const getHashedPassword = (password) => {
    return crypto.createHash('sha256').update(password).digest('base64');
}

const users = [
    {
        firstName: 'John',
        lastName: 'Doe',
        email: 'johndoe@email.com',
        password: 'XohImNooBHFR0OVvjcYpJ3NgPQ1qq73WKhHvch0VQtg=' // password
    }
];

module.exports = { users, getHashedPassword };