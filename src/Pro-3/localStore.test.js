import {
  clearSession,
  getForm,
  getSession,
  loginUser,
  saveForm,
  signupUser,
} from './localStore';

describe('localStore auth', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('signup then login succeeds', () => {
    const created = signupUser('user@example.com', 'Password1!');
    expect(created.Success).toBe(true);

    const loggedIn = loginUser('user@example.com', 'Password1!');
    expect(loggedIn.Success).toBe(true);
    expect(getSession().email).toBe('user@example.com');
  });

  test('login fails for unknown user', () => {
    const result = loginUser('missing@example.com', 'Password1!');
    expect(result.Success).toBe(false);
    expect(result.Message).toBe('User not found');
  });

  test('duplicate signup is rejected', () => {
    signupUser('user@example.com', 'Password1!');
    const again = signupUser('user@example.com', 'Password1!');
    expect(again.Success).toBe(false);
  });

  test('form data is stored per session user', () => {
    loginUserAfterSignup();
    const saved = saveForm({ Name: 'Saksham', Age: '21' });
    expect(saved.Success).toBe(true);
    expect(getForm().data.Name).toBe('Saksham');
    clearSession();
  });
});

function loginUserAfterSignup() {
  signupUser('user@example.com', 'Password1!');
  loginUser('user@example.com', 'Password1!');
}
