import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Youtube } from 'lucide-react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const LoginPage = () => {
    const navigate = useNavigate();
    const [showLoginForm, setShowLoginForm] = useState(false);

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
            >
                <Card className="flex flex-col gap-10 items-center text-center p-10 bg-white/70">
                    <div className="space-y-4">
                        <h1 className="text-6xl font-extrabold tracking-tight text-red-600 py-2">
                            Welcome Back
                        </h1>
                        <p className="text-2xl font-medium text-slate-600">
                            Sign in to your account or join us today.
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {!showLoginForm ? (
                            <motion.div
                                key="buttons"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col w-full gap-8"
                            >
                                <Button
                                    onClick={() => setShowLoginForm(true)}
                                    className="w-full text-2xl h-16 font-bold rounded-full shadow-xl"
                                >
                                    Login
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => navigate('/signup-selection')}
                                    className="w-full text-2xl h-16 font-bold rounded-full border-2"
                                >
                                    Signup
                                </Button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="w-full space-y-6"
                            >
                                <Input type="email" placeholder="Email Address" className="h-12 text-lg rounded-full px-6" />
                                <Input type="password" placeholder="Password" className="h-12 text-lg rounded-full px-6" />
                                <Button className="w-full text-xl h-14 rounded-full font-bold">
                                    Sign In
                                </Button>
                                <Button
                                    variant="link"
                                    onClick={() => setShowLoginForm(false)}
                                    className="text-lg"
                                >
                                    Back to options
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.a
                        href="https://www.youtube.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-slate-500 hover:text-red-600 transition-colors mt-8 text-xl font-bold px-6 py-3 rounded-full border-2 border-transparent hover:border-red-100 hover:bg-red-50"
                        whileHover={{ scale: 1.05 }}
                    >
                        <Youtube size={32} />
                        <span>Watch Demo</span>
                    </motion.a>
                </Card>
            </motion.div>
        </Layout>
    );
};

export default LoginPage;
