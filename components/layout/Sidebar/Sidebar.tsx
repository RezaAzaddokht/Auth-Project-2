'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import styles from './Sidebar.module.scss';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.userProfile}>
        <img 
          src={user.picture.medium} 
          alt="Profile" 
          className={styles.profileImage}
        />
        <div className={styles.userDetails}>
          <h3>{user.name.title} {user.name.first} {user.name.last}</h3>
          <p className={styles.email}>{user.email}</p>
        </div>
      </div>
      
      <div className={styles.userInfo}>
        <div className={styles.infoSection}>
          <h4>Contact Information</h4>
          <div className={styles.infoItem}>
            <span className={styles.label}>Phone:</span>
            <span>{user.phone}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Cell:</span>
            <span>{user.cell}</span>
          </div>
        </div>
        
        <div className={styles.infoSection}>
          <h4>Location</h4>
          <div className={styles.infoItem}>
            <span className={styles.label}>Address:</span>
            <span>
              {user.location.street.number} {user.location.street.name}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>City:</span>
            <span>{user.location.city}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>State:</span>
            <span>{user.location.state}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Country:</span>
            <span>{user.location.country}</span>
          </div>
        </div>
        
        <div className={styles.infoSection}>
          <h4>Personal Details</h4>
          <div className={styles.infoItem}>
            <span className={styles.label}>Age:</span>
            <span>{user.dob.age} years old</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Gender:</span>
            <span className={styles.capitalize}>{user.gender}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Username:</span>
            <span>{user.login.username}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;