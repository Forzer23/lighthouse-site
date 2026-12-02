import { useState } from 'react';
import './App.css';

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.4 17.4 0 0 1-3.3 4.3" />
      <path d="M6.6 6.6A17.6 17.6 0 0 0 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.1-1.4" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg className="google-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.48z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.11C3.23 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.61H1.26C.46 8.2 0 10.04 0 12s.46 3.8 1.26 5.39l4.02-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.61l4.02 3.11c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}

function App() {
  const [mode, setMode] = useState('signin');

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [remember, setRemember] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [savedUser, setSavedUser] = useState(() => {
    try {
      const raw = localStorage.getItem('lighthouse_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!login.trim() || !password.trim()) {
      alert('Введіть логін і пароль');
      return;
    }
    alert(`Вхід виконано для: ${login}`);
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !regPassword.trim()) {
      alert('Заповніть обов’язкові поля (Full name, Email, Password)');
      return;
    }
    if (regPassword.length < 8) {
      alert('Пароль має містити щонайменше 8 символів');
      return;
    }
    if (regPassword !== confirmPassword) {
      alert('Паролі не співпадають');
      return;
    }
    if (!agreeTerms) {
      alert('Підтвердьте згоду з умовами');
      return;
    }

    const userData = { fullName, email, password: regPassword };
    localStorage.setItem('lighthouse_user', JSON.stringify(userData));
    setSavedUser(userData);

    setLogin(email);
    setPassword(regPassword);
    setMode('signin');
    alert(`Акаунт для ${fullName} створено! Тепер можна увійти.`);
  };

  const handleGoogleAuth = () => {
    alert(mode === 'signin' ? 'Вхід через Google' : 'Реєстрація через Google');
  };

  return (
    <div className="wrapper">
      <div className="left-panel">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
          alt="Coastal landscape"
          className="hero-photo"
        />
      </div>

      <div className="right-panel">
        <div className="form-box">
          <div className="brand-row">
            <span className="brand-badge">L</span>
            <span className="brand-name">Lighthouse</span>
          </div>

          {mode === 'signin' ? (
            <>
              <h1 className="title">Nice to see you again</h1>

              {savedUser && (
                <div className="saved-banner">
                  Збережений акаунт: <strong>{savedUser.email}</strong>
                </div>
              )}

              <form onSubmit={handleSignIn}>
                <div className="field">
                  <label htmlFor="login">Login</label>
                  <input
                    id="login"
                    type="text"
                    placeholder="Email or phone number"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="password">Password</label>
                  <div className="password-wrap">
                    <input
                      id="password"
                      type={showLoginPass ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowLoginPass((prev) => !prev)}
                      aria-label={showLoginPass ? 'Сховати пароль' : 'Показати пароль'}
                    >
                      <EyeIcon open={showLoginPass} />
                    </button>
                  </div>
                </div>

                <div className="options-row">
                  <label className="switch-row">
                    <input
                      type="checkbox"
                      className="switch-input"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <span className="switch-slider" />
                    <span className="switch-text">Remember me</span>
                  </label>

                  <a
                    href="#"
                    className="forgot-link"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Відновлення пароля');
                    }}
                  >
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="btn-signin">
                  Sign in
                </button>

                <div className="google-gap" />

                <button type="button" className="btn-google" onClick={handleGoogleAuth}>
                  <GoogleIcon />
                  <span>Or sign in with Google</span>
                </button>

                <button
                  type="button"
                  className="btn-signup"
                  onClick={() => setMode('signup')}
                >
                  Sign up
                </button>
              </form>

              <p className="bottom-hint">
                Dont have an account?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setMode('signup')}
                >
                  Sign up now
                </button>
              </p>
            </>
          ) : (
            <>
              <h1 className="title">Create your account</h1>

              <form onSubmit={handleCreateAccount}>
                <div className="field">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="regPassword">Password</label>
                  <div className="password-wrap">
                    <input
                      id="regPassword"
                      type={showRegPass ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowRegPass((prev) => !prev)}
                      aria-label={showRegPass ? 'Сховати пароль' : 'Показати пароль'}
                    >
                      <EyeIcon open={showRegPass} />
                    </button>
                  </div>
                  <span className="helper-note">Use 8 or more characters.</span>
                </div>

                <div className="field">
                  <label htmlFor="confirmPassword">Confirm password</label>
                  <div className="password-wrap">
                    <input
                      id="confirmPassword"
                      type={showConfirmPass ? 'text' : 'password'}
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="eye-btn"
                      onClick={() => setShowConfirmPass((prev) => !prev)}
                      aria-label={showConfirmPass ? 'Сховати пароль' : 'Показати пароль'}
                    >
                      <EyeIcon open={showConfirmPass} />
                    </button>
                  </div>
                </div>

                <div className="options-row">
                  <label className="agree-row">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <span>
                      I agree to the{' '}
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                </div>

                <button type="submit" className="btn-signin">
                  Create account
                </button>

                <div className="google-gap" />

                <button type="button" className="btn-google" onClick={handleGoogleAuth}>
                  <GoogleIcon />
                  <span>Or sign up with Google</span>
                </button>
              </form>

              <p className="bottom-hint">
                Already have an account?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setMode('signin')}
                >
                  Sign in
                </button>
              </p>
            </>
          )}

          <div className="student-info">
            Бухановський Іван | Бікс-26-2
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;