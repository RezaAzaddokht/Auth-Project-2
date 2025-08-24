'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/contexts/AuthContext';
import { loginSchema, LoginFormData } from '@/lib/validationSchemas';
import Input from '@/components/ui/Input/Input';
import Button from '@/components/ui/Button/Button';
import { useRouter } from 'next/navigation';
import styles from './auth.module.scss';

const AuthPage: React.FC = () => {
  const { login, isLoading, user } = useAuth();
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.phoneNumber);
    } catch (error) {
      setError('root', {
        type: 'manual',
        message: error instanceof Error ? error.message : 'Login failed'
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.authCard}>
        <div className={styles.header}>
          <h1>Welcome Back</h1>
          <p>Please sign in to continue to your dashboard</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            {...register('phoneNumber')}
            id="phoneNumber"
            type="tel"
            label="Iranian Mobile Number"
            placeholder="09123456789"
            error={errors.phoneNumber?.message}
            helperText="Enter your 11-digit Iranian mobile number starting with 09"
          />
          
          {errors.root && (
            <div className={styles.errorMessage}>
              {errors.root.message}
            </div>
          )}
          
          <Button 
            type="submit" 
            size="lg" 
            isLoading={isLoading}
            className={styles.loginButton}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>
        
        <div className={styles.footer}>
          <p>This is a demo authentication system</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;