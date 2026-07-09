import React, { useState, useEffect } from 'react';
import { ConfigProvider } from 'antd';
import AppLayout from './components/AppLayout';
import LoginPage from './components/LoginPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          fontFamily: '"Inter", "Roboto", "Helvetica Neue", sans-serif',
          borderRadius: 8,
          fontSize: 13,
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            bodyBg: '#f5f7fa',
          },
          Card: {
            boxShadowTertiary: '0 4px 12px rgba(0,0,0,0.05)',
          }
        }
      }}
    >
      {isAuthenticated ? (
        <AppLayout onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </ConfigProvider>
  );
}

export default App;
