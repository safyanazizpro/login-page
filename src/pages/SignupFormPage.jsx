import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const SignupFormPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Card className="p-8">
                    <div className="flex items-center gap-2 mb-6">
                        <Button variant="ghost" size="icon" onClick={() => navigate('/signup-selection')} className="-ml-3">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Create Account</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase">First Name</label>
                                <Input placeholder="John" required />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-500 uppercase">Last Name</label>
                                <Input placeholder="Doe" required />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Email</label>
                            <Input type="email" placeholder="john@hospital.com" required />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Password</label>
                            <Input type="password" placeholder="••••••••" required />
                        </div>

                        <div className="pt-4">
                            <Button type="submit" className="w-full text-lg h-12 shadow-blue-200" isLoading={isLoading}>
                                Complete Signup
                            </Button>
                        </div>
                    </form>
                </Card>
            </motion.div>
        </Layout>
    );
};

export default SignupFormPage;
