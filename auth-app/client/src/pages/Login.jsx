import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (data) => {
        setSubmitting(true);
        try {
            await login(data.email, data.password);
            toast.success('Welcome back to Wanderon!');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <div className="wanderon-bg"></div>
            
            <div className="w-full max-w-md relative z-10 animate-stagger">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="logo-icon mb-4"></div>
                    <h1 className="text-4xl text-slate-900 mb-2">Welcome Back</h1>
                    <p className="text-slate-500 font-medium">Log in to continue your adventure.</p>
                </div>

                <div className="brand-card">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-slate-700 text-sm font-bold ml-1">Email Address</label>
                            <input 
                                {...register("email", { required: "Email is required" })}
                                className="brand-input"
                                placeholder="name@email.com"
                                type="email"
                            />
                            {errors.email && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="block text-slate-700 text-sm font-bold">Password</label>
                                <a href="#" className="text-xs font-bold text-wanderon-blue hover:underline">Forgot?</a>
                            </div>
                            <input 
                                {...register("password", { required: "Password is required" })}
                                className="brand-input"
                                type="password"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.password.message}</p>}
                        </div>

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className="w-full brand-button text-lg"
                        >
                            {submitting ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Don't have an account? 
                            <Link to="/register" className="text-wanderon-blue hover:text-cyan-600 font-bold ml-1 transition-colors">Create Account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;


