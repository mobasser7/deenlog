import { useState } from 'react';
import { useLogin, useRegister } from '../hooks/queries';
import './AuthForm.css';

export default function AuthForm() {
  const login = useLogin();
  const register = useRegister();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [showPassword, setShowPassword] = useState(false);

  // Both hooks must always be called, so pick the one that matches the mode here.
  const active = mode === 'login' ? login : register;

  function switchMode(nextMode) {
    // Clear any old error so it does not follow the user to the other mode.
    login.reset();
    register.reset();
    setMode(nextMode);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (mode === 'register') {
      register.mutate(
        { email, password, displayName },);
    } else {
      login.mutate({ email, password });
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="auth-modes">
        <button
          type="button"
          aria-pressed={mode === 'login'}
          onClick={() => switchMode('login')}
        >
          Login
        </button>
        <button
          type="button"
          aria-pressed={mode === 'register'}
          onClick={() => switchMode('register')}
        >
          Register
        </button>
      </div>

      <input
        type="email"
        name="email"
        placeholder="Email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <div className="password-field">
        <input
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="button"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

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

      {active.isError && <p className="auth-error">{active.error.message}</p>}
    </form>
  );
}