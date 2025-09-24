import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';
import url_auth from '../assets/images/auth.jpg';

type AuthMode = 'login' | 'signup';

const AuthPage: React.FC = () => {
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);


    const handleLogin = async (email: string, password: string) => {
        setLoading(true);
        try {
            // TODO: Implement login logic here
            console.log('Login:', { email, password });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Handle successful login
            alert('Đăng nhập thành công!');
        } catch (error) {
            console.error('Login error:', error);
            alert('Đăng nhập thất bại!');
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (email: string, password: string, confirmPassword: string, name: string) => {
        setLoading(true);
        try {
            // TODO: Implement signup logic here
            console.log('Signup:', { email, password, name });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Handle successful signup
            alert('Đăng ký thành công!');
            setMode('login');
        } catch (error) {
            console.error('Signup error:', error);
            alert('Đăng ký thất bại!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-screen  flex items-center justify-end">
            <div className='w-auto h-full'>
                <img src={url_auth} alt="Logo" className="w-auto h-full" />
            </div>
            <div className='bg-gradient-to-br from-blue-200 to-indigo-400 w-180 h-full flex items-center justify-center'>
                <div className="max-w-md ">
                    {mode === 'login' ? (
                        <LoginForm
                            onSubmit={handleLogin}
                            onSwitchToSignup={() => setMode('signup')}
                            loading={loading}
                        />
                    ) : (
                        <SignupForm
                            onSubmit={handleSignup}
                            onSwitchToLogin={() => setMode('login')}
                            loading={loading}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthPage;