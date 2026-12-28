const USERS_KEY = 'nutrafit_users';
const SESSION_KEY = 'nutrafit_session';
const FORMS_KEY = 'nutrafit_forms';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getUsers() {
  return readJson(USERS_KEY, []);
}

function saveUsers(users) {
  writeJson(USERS_KEY, users);
}

export function setSession(email) {
  writeJson(SESSION_KEY, { email, at: Date.now() });
}

export function getSession() {
  return readJson(SESSION_KEY, null);
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function signupUser(email, password) {
  const users = getUsers();
  const exists = users.some(
    (user) => user.email.toLowerCase() === String(email).toLowerCase()
  );
  if (exists) {
    return { Success: false, Message: 'User already exists. Please login.' };
  }
  users.push({ email, password });
  saveUsers(users);
  return { Success: true, Message: 'Data saved successfully' };
}

export function mirrorUser(email, password) {
  if (!email || !password) return;
  const users = getUsers();
  const index = users.findIndex(
    (user) => user.email.toLowerCase() === String(email).toLowerCase()
  );
  if (index >= 0) {
    users[index] = { ...users[index], password };
  } else {
    users.push({ email, password });
  }
  saveUsers(users);
}

export function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(
    (entry) => entry.email.toLowerCase() === String(email).toLowerCase()
  );
  if (!user) {
    return { Success: false, Message: 'User not found' };
  }
  if (user.password !== password) {
    return { Success: false, Message: 'Incorrect password' };
  }
  setSession(email);
  return { Success: true, Message: 'Login successful' };
}

export function saveForm(form) {
  const session = getSession();
  const email = session?.email || 'default';
  const all = readJson(FORMS_KEY, {});
  all[email] = form;
  all.__latest = form;
  writeJson(FORMS_KEY, all);
  return { Success: true, Message: 'Data saved successfully' };
}

export function getForm() {
  const session = getSession();
  const all = readJson(FORMS_KEY, {});
  const data = (session?.email && all[session.email]) || all.__latest || null;
  return { Success: true, data };
}

export function parseRequestBody(data) {
  if (!data) return {};
  if (typeof data === 'object') return data;
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
}
