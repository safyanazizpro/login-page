import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, FlaskConical, Pill, ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const SelectionCard = ({ icon: Icon, title, onClick, delay }) => (
    <motion.button
        onClick={onClick}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 0.3 }}
        whileHover={{ y: -8, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex flex-col items-center justify-center p-6 bg-white/60 hover:bg-white/90 border border-white/40 rounded-2xl shadow-lg transition-colors gap-4 w-full h-40 group backdrop-blur-sm"
    >
        <div className="p-4 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <span className="text-lg font-semibold text-slate-700">{title}</span>
    </motion.button>
);

const SignupSelectionPage = () => {
    const navigate = useNavigate();

    const options = [
        { title: 'Doctor', icon: Stethoscope },
        { title: 'Lab', icon: FlaskConical },
        { title: 'Pharmacy', icon: Pill },
    ];

    return (
        <Layout>
            <div className="space-y-6 w-full max-w-lg mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-900 leading-tight py-1">
                            Choose Account Type
                        </h1>
                        <p className="text-lg text-slate-500 mt-2">Select your professional category</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {options.map((opt, idx) => (
                        <SelectionCard
                            key={opt.title}
                            title={opt.title}
                            icon={opt.icon}
                            delay={idx * 0.1}
                            onClick={() => navigate('/signup-form')}
                        />
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default SignupSelectionPage;
