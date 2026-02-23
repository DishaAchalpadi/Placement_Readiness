import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    CheckCircle2, Circle, Link as LinkIcon,
    Github, Globe, ExternalLink, Copy,
    Zap, Rocket, AlertCircle, ShieldCheck,
    Trophy, Sparkles, ChevronLeft
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/UI/Card';
import Button from '../components/UI/Button';

const proofSteps = [
    { id: 1, label: 'Project Architecture & Setup' },
    { id: 2, label: 'Design System & Theme' },
    { id: 3, label: 'Dashboard & Metrics UI' },
    { id: 4, label: 'JD Analysis Engine' },
    { id: 5, label: 'Interactive Results Page' },
    { id: 6, label: 'History & Persistence' },
    { id: 7, label: 'Company Intel & Roadmap' },
    { id: 8, label: 'Quality Assurance (Checklist)' }
];

const Proof = () => {
    const navigate = useNavigate();
    const [steps, setSteps] = useState(() => {
        const saved = localStorage.getItem('prp_final_submission');
        const parsed = saved ? JSON.parse(saved) : {};
        return parsed.steps || proofSteps.reduce((acc, step) => ({ ...acc, [step.id]: false }), {});
    });

    const [links, setLinks] = useState(() => {
        const saved = localStorage.getItem('prp_final_submission');
        const parsed = saved ? JSON.parse(saved) : {};
        return parsed.links || { lovable: '', github: '', deployed: '' };
    });

    const [errors, setErrors] = useState({});
    const [testCount, setTestCount] = useState(0);

    useEffect(() => {
        // Load test checklist status
        const savedTests = localStorage.getItem('prp_test_checklist');
        if (savedTests) {
            const checklist = JSON.parse(savedTests);
            setTestCount(Object.values(checklist).filter(Boolean).length);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('prp_final_submission', JSON.stringify({ steps, links }));
    }, [steps, links]);

    const validateUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    };

    const handleLinkChange = (key, value) => {
        setLinks(prev => ({ ...prev, [key]: value }));
        if (value && !validateUrl(value)) {
            setErrors(prev => ({ ...prev, [key]: 'Invalid URL format' }));
        } else {
            setErrors(prev => ({ ...prev, [key]: null }));
        }
    };

    const toggleStep = (id) => {
        setSteps(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const allStepsPassed = Object.values(steps).every(Boolean);
    const allLinksValid = links.lovable && links.github && links.deployed &&
        validateUrl(links.lovable) && validateUrl(links.github) && validateUrl(links.deployed);
    const allTestsPassed = testCount === 10;

    const isShipped = allStepsPassed && allLinksValid && allTestsPassed;

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text);
        alert('Final Submission copied to clipboard!');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 font-sans selection:bg-indigo-100 pb-32">
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">

                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Proof of Work</h1>
                        </div>
                        <p className="text-gray-500 font-medium ml-1">Document your journey and prepare for final submission.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all ${isShipped ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-gray-100 border-gray-200 text-gray-400'}`}>
                            Status: {isShipped ? 'Shipped' : 'In Progress'}
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>Dashboard</Button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Step Overview */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-xl">Step Completion Overview</CardTitle>
                                <CardDescription>Track your developmental milestones.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6">
                                {proofSteps.map((step) => (
                                    <div
                                        key={step.id}
                                        onClick={() => toggleStep(step.id)}
                                        className={`
                                            flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all
                                            ${steps[step.id] ? 'bg-indigo-50/50 border-primary/20' : 'bg-white border-gray-50 hover:border-gray-100'}
                                        `}
                                    >
                                        <div className={`
                                            w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all
                                            ${steps[step.id] ? 'bg-primary border-primary text-white' : 'border-gray-200'}
                                        `}>
                                            {steps[step.id] && <CheckCircle2 className="w-3 h-3" />}
                                        </div>
                                        <span className={`text-sm font-bold ${steps[step.id] ? 'text-primary' : 'text-gray-600'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Artifact Inputs */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-xl">Artifact Proof</CardTitle>
                                <CardDescription>Provide direct links to your build and deployment.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 py-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Lovable Project Link</label>
                                    <div className="relative">
                                        <Zap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                        <input
                                            type="text"
                                            placeholder="https://lovable.dev/projects/..."
                                            className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 outline-none transition-all font-medium text-sm ${errors.lovable ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-primary/20'}`}
                                            value={links.lovable}
                                            onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                        />
                                    </div>
                                    {errors.lovable && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.lovable}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">GitHub Repository Link</label>
                                    <div className="relative">
                                        <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                        <input
                                            type="text"
                                            placeholder="https://github.com/..."
                                            className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 outline-none transition-all font-medium text-sm ${errors.github ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-primary/20'}`}
                                            value={links.github}
                                            onChange={(e) => handleLinkChange('github', e.target.value)}
                                        />
                                    </div>
                                    {errors.github && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.github}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Deployed URL</label>
                                    <div className="relative">
                                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                                        <input
                                            type="text"
                                            placeholder="https://placement-ready.vercel.app"
                                            className={`w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 outline-none transition-all font-medium text-sm ${errors.deployed ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-primary/20'}`}
                                            value={links.deployed}
                                            onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                        />
                                    </div>
                                    {errors.deployed && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.deployed}</p>}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Side: Status and Export */}
                    <div className="space-y-8">
                        <Card className={`border-l-4 transition-all duration-500 ${isShipped ? 'border-emerald-500' : 'border-amber-400'}`}>
                            <CardHeader>
                                <CardTitle className="text-sm">Submission Status</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-gray-500">8 Steps Passed</span>
                                        <span className={allStepsPassed ? 'text-emerald-500' : 'text-amber-500'}>
                                            {Object.values(steps).filter(Boolean).length}/8
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-gray-500">Checklist Ready</span>
                                        <span className={allTestsPassed ? 'text-emerald-500' : 'text-amber-500'}>
                                            {testCount}/10
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-gray-500">Links Validated</span>
                                        <span className={allLinksValid ? 'text-emerald-500' : 'text-amber-500'}>
                                            {allLinksValid ? 'YES' : 'PENDING'}
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full py-4 text-xs font-black uppercase tracking-widest"
                                    variant={isShipped ? 'primary' : 'outline'}
                                    onClick={copyFinalSubmission}
                                    disabled={!allLinksValid}
                                >
                                    <Copy className="w-4 h-4 mr-2" />
                                    Copy Final Submission
                                </Button>
                            </CardContent>
                        </Card>

                        {isShipped && (
                            <Card className="bg-emerald-600 text-white border-none shadow-xl animate-in zoom-in duration-500">
                                <CardContent className="p-8 text-center space-y-4">
                                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                                        <Trophy className="w-8 h-8 text-white" />
                                    </div>
                                    <h2 className="text-xl font-black uppercase tracking-tight leading-tight">Project Shipped.</h2>
                                    <p className="text-sm text-emerald-100 font-medium">
                                        "You built a real product. Not a tutorial. Not a clone. A structured tool that solves a real problem.<br /><br />
                                        <span className="font-black text-white px-3 py-1 bg-white/10 rounded-lg">This is your proof of work."</span>
                                    </p>
                                    <Sparkles className="w-6 h-6 text-amber-200 mx-auto animate-pulse" />
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                <div className="text-center">
                    <button
                        onClick={() => navigate('/prp/08-ship')}
                        className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors flex items-center gap-2 mx-auto"
                    >
                        <ChevronLeft className="w-3 h-3" />
                        Back to Ship Logic
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Proof;
