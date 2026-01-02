import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
    const { register: registerAccount } = useContext(AuthContext);
    const navigate = useNavigate();
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (data) => {
        setSubmitting(true);
        try {
            await registerAccount(data.username, data.email, data.password);
            toast.success('Registration successful! Welcome to the family.');
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
            <div className="wanderon-bg"></div>
            
            <div className="w-full max-w-lg relative z-10 animate-stagger">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="logo-icon mb-4"></div>
                    <h1 className="text-4xl text-slate-900 mb-2">Create Account</h1>
                    <p className="text-slate-500 font-medium">Join Wanderon and start your journey today.</p>
                </div>

                <div className="brand-card">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-slate-700 text-sm font-bold ml-1">Username</label>
                                <input 
                                    {...register("username", { required: "Username is required" })}
                                    className="brand-input"
                                    placeholder="Username"
                                />
                                {errors.username && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.username.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-slate-700 text-sm font-bold ml-1">Email Address</label>
                                <input 
                                    {...register("email", { required: "Email is required" })}
                                    className="brand-input"
                                    type="email"
                                    placeholder="you@email.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.email.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-slate-700 text-sm font-bold ml-1">Password</label>
                            <input 
                                {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
                                className="brand-input"
                                type="password"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.password.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-slate-700 text-sm font-bold ml-1">Confirm Password</label>
                            <input 
                                {...register("confirmPassword", { 
                                    required: "Please confirm password",
                                    validate: (val) => watch('password') === val || "Passwords don't match"
                                })}
                                className="brand-input"
                                type="password"
                                placeholder="••••••••"
                            />
                            {errors.confirmPassword && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.confirmPassword.message}</p>}
                        </div>

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className="w-full brand-button text-lg !bg-wanderon-blue"
                        >
                            {submitting ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Already have an account? 
                            <Link to="/login" className="text-wanderon-blue hover:text-cyan-600 font-bold ml-1 transition-colors">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;

