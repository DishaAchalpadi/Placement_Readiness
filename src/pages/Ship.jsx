import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Rocket, ChevronLeft, ShieldCheck, Trophy, Sparkles, Zap } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardContent } from '../components/UI/Card';

const Ship = () => {
    const navigate = useNavigate();
    const [isLocked, setIsLocked] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            const checklist = JSON.parse(saved);
            const passedCount = Object.values(checklist).filter(Boolean).length;
            if (passedCount === 10) {
                setIsLocked(false);
            }
        }
        setTimeout(() => setIsLoading(false), 800);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400">Verifying Shipping Eligibility...</p>
            </div>
        );
    }

    if (isLocked) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <Card className="max-w-md w-full border-t-4 border-t-red-500 shadow-2xl animate-in zoom-in duration-300">
                    <CardContent className="p-10 text-center space-y-6">
                        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
                            <Lock className="w-10 h-10" />
                        </div>
                        <div className="space-y-2">
                            <h1 className="text-2xl font-black text-gray-900 uppercase">Shipping Locked</h1>
                            <p className="text-gray-500 font-medium">
                                You cannot ship the platform until all 10 tests are passed.
                                Quality assurance is the global standard.
                            </p>
                        </div>
                        <Button
                            className="w-full py-6 text-lg"
                            onClick={() => navigate('/prp/07-test')}
                        >
                            Return to Checklist
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] -ml-48 -mb-48"></div>

            <Card className="max-w-2xl w-full bg-white/10 backdrop-blur-3xl border-white/10 shadow-3xl relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <CardContent className="p-12 text-center text-white space-y-8">
                    <div className="relative inline-block">
                        <div className="absolute inset-0 bg-primary blur-2xl opacity-50 rounded-full animate-pulse"></div>
                        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl relative z-10">
                            <Rocket className="w-12 h-12 text-primary" />
                        </div>
                        <Trophy className="absolute -top-4 -right-4 w-10 h-10 text-amber-400 rotate-12 drop-shadow-lg" />
                    </div>

                    <div className="space-y-3">
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none uppercase">Placement platform Ready.</h1>
                        <p className="text-indigo-200 text-lg font-medium opacity-80">
                            All 10 quality gates passed. Excellence in analysis, persistence, and UX verified.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
                            <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto" />
                            <p className="text-[10px] uppercase font-black tracking-widest opacity-50">Status</p>
                            <p className="font-bold">PRODUCTION READY</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
                            <Zap className="w-5 h-5 text-primary mx-auto" />
                            <p className="text-[10px] uppercase font-black tracking-widest opacity-50">Build</p>
                            <p className="font-bold">v1.2-STABLE</p>
                        </div>
                    </div>

                    <div className="pt-4 space-y-4">
                        <Button
                            className="w-full py-8 text-2xl font-black bg-white text-gray-900 hover:bg-gray-100 shadow-xl flex items-center justify-center gap-3"
                            onClick={() => alert('Platform Shipped Successfully! KodNest Premium initialized.')}
                        >
                            <Sparkles className="w-6 h-6 text-primary" />
                            FINAL SHIP
                        </Button>
                        <button
                            onClick={() => navigate('/prp/07-test')}
                            className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2 mx-auto"
                        >
                            <ChevronLeft className="w-3 h-3" />
                            Return to Checklist
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Ship;
