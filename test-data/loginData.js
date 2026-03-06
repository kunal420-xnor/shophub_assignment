
const VALID_USERS = {
  admin: {
    email: 'admin@shophub.com',
    password: 'admin123',
    role: 'admin',
    description: 'Admin user',
  },
  user: {
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
    description: 'Regular user',
  },
  guest: {
    email: 'guest@demo.com',
    password: 'guest123',
    role: 'guest',
    description: 'Guest user',
  },
};

const INVALID_CREDENTIALS = [
  {
    id: 'wrong_password',
    description: 'Valid email, wrong password',
    email: 'admin@shophub.com',
    password: 'wrongpassword',
    expectedError: true,
  },
  {
    id: 'wrong_email',
    description: 'Wrong email, valid password',
    email: 'notexist@shophub.com',
    password: 'admin123',
    expectedError: true,
  },
  {
    id: 'both_wrong',
    description: 'Both email and password wrong',
    email: 'fake@fake.com',
    password: 'fakepass',
    expectedError: true,
  },
  {
    id: 'empty_both',
    description: 'Both fields empty',
    email: '',
    password: '',
    expectedError: true,
  },
  {
    id: 'empty_email',
    description: 'Empty email, valid password',
    email: '',
    password: 'admin123',
    expectedError: true,
  },
  {
    id: 'empty_password',
    description: 'Valid email, empty password',
    email: 'admin@shophub.com',
    password: '',
    expectedError: true,
  },
];

const EDGE_CASE_INPUTS = [
  {
    id: 'sql_injection',
    description: 'SQL injection attempt in email',
    email: "' OR '1'='1",
    password: "' OR '1'='1",
    expectedError: true,
  },
  {
    id: 'xss_email',
    description: 'XSS attempt in email field',
    email: '<script>alert("xss")</script>',
    password: 'password123',
    expectedError: true,
  },
  {
    id: 'long_email',
    description: 'Extremely long email input',
    email: 'a'.repeat(256) + '@test.com',
    password: 'password123',
    expectedError: true,
  },
  {
    id: 'long_password',
    description: 'Extremely long password input',
    email: 'admin@shophub.com',
    password: 'a'.repeat(256),
    expectedError: true,
  },
  {
    id: 'spaces_email',
    description: 'Email with leading/trailing spaces',
    email: '  admin@shophub.com  ',
    password: 'admin123',
    expectedError: false, 
  },
  {
    id: 'uppercase_email',
    description: 'Email in uppercase (case sensitivity check)',
    email: 'ADMIN@SHOPHUB.COM',
    password: 'admin123',
    expectedError: false, 
  },
  {
    id: 'invalid_email_format',
    description: 'Invalid email format (no @)',
    email: 'notanemail',
    password: 'admin123',
    expectedError: true,
  },
  {
    id: 'special_chars_password',
    description: 'Special characters in password',
    email: 'admin@shophub.com',
    password: '!@#$%^&*()',
    expectedError: true,
  },
];

module.exports = { VALID_USERS, INVALID_CREDENTIALS, EDGE_CASE_INPUTS };
