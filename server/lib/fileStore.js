const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'store.json');

function emptyStore() {
  return { users: [], forms: [] };
}

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch {
    return emptyStore();
  }
}

function save(data) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function findUser(email) {
  const needle = String(email || '').toLowerCase();
  return load().users.find((user) => user.email.toLowerCase() === needle) || null;
}

function createUser({ email, password }) {
  const db = load();
  const needle = String(email || '').toLowerCase();
  if (db.users.some((user) => user.email.toLowerCase() === needle)) {
    const error = new Error('User already exists');
    error.code = 'EXISTS';
    throw error;
  }
  const user = { email, password, createdAt: Date.now() };
  db.users.push(user);
  save(db);
  return user;
}

function saveForm(form) {
  const db = load();
  db.forms.push({ ...form, createdAt: Date.now() });
  save(db);
  return form;
}

function latestForm() {
  const db = load();
  return db.forms[db.forms.length - 1] || null;
}

module.exports = { findUser, createUser, saveForm, latestForm };
