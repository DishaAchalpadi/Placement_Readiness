import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, AlertCircle, RotateCcw, Zap, ChevronRight, Info } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/UI/Card';
import Button from '../components/UI/Button';

const testItems = [
    { id: 'jd-req', label: 'JD required validation works', hint: 'Try clicking Analyze on Home without entering JD.' },
    { id: 'short-jd', label: 'Short JD warning shows for <200 chars', hint: 'Type a very shortJD and check for yellow alert box.' },
    { id: 'skill-group', label: 'Skills extraction groups correctly', hint: 'Check if coreCS, languages, web etc are bucketed in Results.' },
    { id: 'round-map', label: 'Round mapping changes based on company + skills', hint: 'Test Amazon (Enterprise) vs Zysk (Startup).' },
    { id: 'score-det', label: 'Score calculation is deterministic', hint: 'Check if score remains consistent for same inputs.' },
    { id: 'skill-toggle', label: 'Skill toggles update score live', hint: 'Toggle a Know/Practice button in Results and watch score circular progress.' },
    { id: 'persist', label: 'Changes persist after refresh', hint: 'Save a score, refresh page, check if value stays.' },
    { id: 'history-io', label: 'History saves and loads correctly', hint: 'Ensure new analyzes appear in Dashboard > History.' },
    { id: 'export', label: 'Export buttons copy the correct content', hint: 'Click Copy buttons and paste into Notepad to verify.' },
    { id: 'no-errors', label: 'No console errors on core pages', hint: 'Check DevTools Console tab for red errors.' }
];

const TestChecklist = () => {
    const navigate = useNavigate();
    const [checklist, setChecklist] = useState(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem('prp_test_checklist', JSON.stringify(checklist));
    }, [checklist]);

    const passedCount = Object.values(checklist).filter(Boolean).length;
    const allPassed = passedCount === testItems.length;

    const toggleItem = (id) => {
        setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const resetChecklist = () => {
        if (window.confirm('Reset all tests?')) {
            setChecklist({});
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 selection:bg-indigo-100 font-sans">
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">

                {/* Header */}
                <header className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Quality Assurance</h1>
                        </div>
                        <Button variant="ghost" onClick={() => navigate('/dashboard')}>Dashboard</Button>
                    </div>
                </header>

                {/* Summary Card */}
                <Card className={`border-2 transition-all duration-300 ${allPassed ? 'border-emerald-500 bg-emerald-50/30' : 'border-amber-200 bg-amber-50/30'}`}>
                    <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="space-y-1 text-center md:text-left">
                            <h2 className="text-2xl font-black text-gray-900">Tests Passed: <span className={allPassed ? 'text-emerald-600' : 'text-amber-600'}>{passedCount} / 10</span></h2>
                            <p className="text-gray-500 font-medium">Verify all core functionalities before final shipping.</p>
                        </div>
                        {!allPassed ? (
                            <div className="flex items-center gap-2 text-amber-600 bg-white px-4 py-2 rounded-full border border-amber-100 text-sm font-bold shadow-sm">
                                <AlertCircle className="w-4 h-4" />
                                Fix issues before shipping.
                            </div>
                        ) : (
                            <Button onClick={() => navigate('/prp/08-ship')} className="animate-pulse shadow-lg hover:shadow-emerald-200">
                                Ready to Ship <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Checklist Grid */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>System Checklist</CardTitle>
                            <CardDescription>Manually verify each requirement below.</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={resetChecklist} className="text-gray-400 border-gray-100 hover:text-red-500">
                            <RotateCcw className="w-4 h-4 mr-2" /> Reset
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-4 py-6">
                        {testItems.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => toggleItem(item.id)}
                                className={`
                                    group flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all
                                    ${checklist[item.id]
                                        ? 'bg-indigo-50/50 border-primary/20'
                                        : 'bg-white border-gray-50 hover:border-gray-100'}
                                `}
                            >
                                <div className={`
                                    w-6 h-6 rounded-lg border-2 flex-shrink-0 flex items-center justify-center transition-all
                                    ${checklist[item.id]
                                        ? 'bg-primary border-primary text-white'
                                        : 'border-gray-200 group-hover:border-primary/40'}
                                `}>
                                    {checklist[item.id] ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 opacity-0" />}
                                </div>
                                <div className="space-y-1">
                                    <h4 className={`font-bold transition-colors ${checklist[item.id] ? 'text-primary' : 'text-gray-700'}`}>
                                        {item.label}
                                    </h4>
                                    <p className="text-xs text-gray-400 font-medium leading-relaxed">
                                        <Info className="w-3 h-3 inline mr-1 opacity-50" />
                                        Testing: {item.hint}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Environment: Staging Premium</p>
                </div>
            </div>
        </div>
    );
};

export default TestChecklist;
