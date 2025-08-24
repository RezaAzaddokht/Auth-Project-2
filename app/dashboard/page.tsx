'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar/Navbar';
import Sidebar from '@/components/layout/Sidebar/Sidebar';
import styles from './dashboard.module.scss';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      <Navbar />
      <div className={styles.mainContent}>
        <Sidebar />
        <main className={styles.contentArea}>
          <div className={styles.welcomeSection}>
            <h1>Welcome to the Dashboard</h1>
            <p>Hello, {user.name.first}! You have successfully logged in.</p>
          </div>
          
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Profile Completion</h3>
              <div className={styles.statValue}>100%</div>
              <p>Your profile is complete</p>
            </div>
            
            <div className={styles.statCard}>
              <h3>Account Age</h3>
              <div className={styles.statValue}>{user.registered.age}</div>
              <p>Years registered</p>
            </div>
            
            <div className={styles.statCard}>
              <h3>Location</h3>
              <div className={styles.statValue}>{user.location.city}</div>
              <p>{user.location.state}, {user.location.country}</p>
            </div>
            
            <div className={styles.statCard}>
              <h3>Time Zone</h3>
              <div className={styles.statValue}>{user.location.timezone.offset}</div>
              <p>{user.location.timezone.description}</p>
            </div>
          </div>
          
          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <h2>Recent Activity</h2>
              <p>You logged in successfully using phone number authentication.</p>
              <p>Your session is secure and all data is stored locally.</p>
            </div>
            
            <div className={styles.infoCard}>
              <h2>Quick Actions</h2>
              <p>Your dashboard provides quick access to all your account information.</p>
              <p>All user data is fetched from the RandomUser API for demonstration purposes.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;