const USERS_KEY = 'diveaseDemoUsers';
const CURRENT_USER_KEY = 'diveaseDemoUser';

const getUsers = () => {
  return JSON.parse(
    localStorage.getItem(USERS_KEY) || '[]'
  );
};

// Registration
export const registerUser = async (formData) => {
  const users = getUsers();

  const email = formData.email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    throw new Error(
      'An account with this email already exists.'
    );
  }

  const newUser = {
    name: formData.name.trim(),
    email,
    password: formData.password,
    role: 'customer'
  };

  users.push(newUser);

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  return {
    success: true,
    message: 'Demo account created successfully.'
  };
};

// Login
export const loginUser = async (formData) => {
  const users = getUsers();

  const email = formData.email.trim().toLowerCase();

  const user = users.find(
    (item) =>
      item.email === email &&
      item.password === formData.password
  );

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  const safeUser = {
    name: user.name,
    email: user.email,
    role: user.role
  };

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(safeUser)
  );

  return {
    success: true,
    message: `Welcome back, ${user.name}!`,
    user: safeUser
  };
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);

  return {
    success: true,
    message: 'Logged out successfully.'
  };
};