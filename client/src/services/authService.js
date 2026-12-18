
const USERS_KEY = 'driveeaseDemoUsers';
const CURRENT_USER_KEY = 'driveEaseDemoUser';

// Predefined demo administrator account.
// In the database module, this will be replaced with secure backend authentication.
const ADMIN_ACCOUNT = {
  name: 'DriveEase Administrator',
  email: 'admin@driveease.com',
  phone: '',
  password: 'Admin@123',
  role: 'admin',
};

// Get all registered users and ensure the demo admin exists.
const getUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

    // Keep the reserved admin account separate from customer registration.
    const adminIndex = users.findIndex(
      (user) => user.email === ADMIN_ACCOUNT.email
    );

    if (adminIndex === -1) {
      users.push(ADMIN_ACCOUNT);
    } else {
      users[adminIndex] = ADMIN_ACCOUNT;
    }

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    return users;
  } catch {
    localStorage.removeItem(USERS_KEY);
    localStorage.setItem(USERS_KEY, JSON.stringify([ADMIN_ACCOUNT]));

    return [ADMIN_ACCOUNT];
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

  // The reserved administrator email cannot be registered as a customer.
  if (email === ADMIN_ACCOUNT.email) {
    throw new Error('This email address is reserved.');
  }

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
