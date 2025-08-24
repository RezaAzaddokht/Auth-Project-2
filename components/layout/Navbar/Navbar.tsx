'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button/Button';
import styles from './Navbar.module.scss';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h2>Dashboard</h2>
        </div>
        
        {user && (
          <div className={styles.userSection}>
            <div className={styles.userInfo}>
              <img 
                src={user.picture.thumbnail} 
                alt="User Avatar" 
                className={styles.avatar}
              />
              <span className={styles.userName}>
                {user.name.first} {user.name.last}
              </span>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;