import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
    const navigate = useNavigate();
    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring" }}
            >
                <Card className="p-12 text-center flex flex-col items-center gap-6">
                    <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle size={40} />
                    </div>
                    <div className="space-y-3">
                        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Welcome Aboard!</h1>
                        <p className="text-slate-500 text-xl">Your account has been successfully created.</p>
                    </div>
                    <Button onClick={() => navigate('/')} variant="outline" className="mt-4">
                        Sign Out
                    </Button>
                </Card>
            </motion.div>
        </Layout>
    );
};

export default DashboardPage;
