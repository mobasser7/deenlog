import { useState } from 'react';
import { useLogin, useRegister } from '../hooks/queries';

export default function AuthForm() {
  const login = useLogin();
  const register = useRegister();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [mode, setMode] = useState('login'); // 'login' or 'register'

  // Both hooks must always be called, so pick the one that matches the mode here.
  const active = mode === 'login' ? login : register;

  function toggleMode() {
    // Clear any old error so it does not follow the user to the other mode.
    login.reset();
    register.reset();
    setMode(mode === 'login' ? 'register' : 'login');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (mode === 'register') {
      register.mutate(
        { email, password, displayName },
        {
          // Account created: sign in with the same details.
          onSuccess: () => login.mutate({ email, password }),
        }
      );
    } else {
      login.mutate({ email, password });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {mode === 'register' ? <h2>Create an account</h2> : <h2>Login</h2>}

      <button type="button" onClick={toggleMode}>
        {mode === 'login' ? 'Switch to Register' : 'Switch to Login'}
      </button>

      <input
        type="email"
        name="email"
        placeholder="Email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        minLength={8}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {mode === 'register' && (
        <input
          type="text"
          name="displayName"
          placeholder="Display Name"
          autoComplete="nickname"
          minLength={2}
          maxLength={40}
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
      )}

      <button type="submit" disabled={active.isPending}>
        {active.isPending
          ? 'Please wait...'
          : mode === 'register'
            ? 'Sign Up'
            : 'Login'}
      </button>

      {active.isError && <p>{active.error.message}</p>}
    </form>
  );
}