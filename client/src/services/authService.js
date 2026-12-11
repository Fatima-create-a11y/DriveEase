
const USERS_KEY = 'driveeaseDemoUsers';
const CURRENT_USER_KEY = 'driveeaseDemoUser';

// Get all registered demo users.
const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
};

// Get the currently logged-in user.
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    localStorage.removeItem(CURRENT_USER_KEY);
    return null;
  }
};

export const isAuthenticated = () => {
  return Boolean(getCurrentUser());
};

// Register a new customer.
export const registerUser = async (formData) => {
  const users = getUsers();

  const email = formData.email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    throw new Error('An account with this email already exists.');
  }

  const newUser = {
    name: formData.name.trim(),
    email,
    phone: formData.phone,
    password: formData.password,
    role: 'customer',
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return {
    success: true,
    message: 'Your account has been created successfully.',
  };
};

// Log in an existing user.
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

  // Do not expose the password in the active session.
  const sessionUser = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role || 'customer',
  };

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(sessionUser)
  );

  return {
    success: true,
    message: `Welcome back, ${user.name}!`,
    user: sessionUser,
  };
};

// Log out the current user.
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);

  return {
    success: true,
    message: 'You have logged out successfully.',
  };
};
