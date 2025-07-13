import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin, isAdminLoggedIn } from '../../utils/auth';

const Login: React.FC = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdminLoggedIn()) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(login, password)) {
      setError('');
      navigate('/admin', { replace: true });
    } else {
      setError('Identifiant ou mot de passe incorrect.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-cyan-700">Connexion administrateur</h1>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="login">
            Identifiant
          </label>
          <input
            id="login"
            type="text"
            value={login}
            onChange={e => setLogin(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-400"
            placeholder="admin"
            autoComplete="username"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2" htmlFor="password">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-400"
            placeholder="Mot de passe"
            autoComplete="current-password"
            required
          />
        </div>
        {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
        <button
          type="submit"
          className="btn-ahsat-primary w-full"
        >
          Se connecter
        </button>
      </form>
    </div>
  );
};

export default Login; 