import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, Search, Building2, Briefcase, AlertCircle, Zap } from 'lucide-react';
import Button from '../components/UI/Button';
import { analyzeJD } from '../utils/analysisEngine';

const LandingPage = () => {
    const navigate = useNavigate();
    const [jd, setJd] = useState('');
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [error, setError] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = (e) => {
        e.preventDefault();

        if (!jd.trim()) {
            setError('Job Description is required.');
            return;
        }

        setIsAnalyzing(true);
        setError('');

        // Standardize and persist to localStorage
        const analysis = analyzeJD(jd, company, role);
        const storedHistory = JSON.parse(localStorage.getItem('prep_history') || '[]');
        localStorage.setItem('prep_history', JSON.stringify([analysis, ...storedHistory]));

        // Simulate a brief "analysis" feel
        setTimeout(() => {
            navigate(`/dashboard/results/${analysis.id}`);
        }, 1200);
    };

    const jdLength = jd.trim().length;

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white selection:bg-indigo-100">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-extrabold text-xl tracking-tight text-gray-900 uppercase">Prep<span className="text-primary">Ready</span></span>
                    </div>
                    <Button variant="ghost" onClick={() => navigate('/dashboard')}>Enter Dashboard</Button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50/50 to-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -mr-64 -mt-64"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl -ml-48 -mb-48"></div>

                <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm font-bold text-primary animate-bounce">
                        ✨ Launching AI Analysis 2.0
                    </div>
                    <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
                        Predict Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-400">Readiness.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto font-medium">
                        Paste your Job Description below. We'll extract skills, map interview rounds, and build your 7-day master plan.
                    </p>
                </div>

                {/* Analysis Form */}
                <div className="max-w-3xl mx-auto mt-16 mt-20">
                    <div className="bg-white p-2 rounded-3xl shadow-2xl border border-gray-100 translate-y-4">
                        <form onSubmit={handleAnalyze} className="p-6 md:p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Company Name</label>
                                    <div className="relative group">
                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="e.g. Amazon, Google, Startup X"
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white outline-none transition-all font-medium"
                                            value={company}
                                            onChange={(e) => setCompany(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Target Role</label>
                                    <div className="relative group">
                                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="e.g. SDE-1, Backend Eng"
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white outline-none transition-all font-medium"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1 flex justify-between">
                                    Job Description
                                    <span className={`text-[10px] ${jdLength > 0 && jdLength < 200 ? 'text-amber-500' : 'text-gray-400'}`}>
                                        {jdLength} characters
                                    </span>
                                </label>
                                <textarea
                                    className="w-full p-6 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white outline-none transition-all font-medium min-h-[220px] resize-none"
                                    placeholder="Paste the full job description here..."
                                    value={jd}
                                    onChange={(e) => setJd(e.target.value)}
                                    required
                                />
                                {jdLength > 0 && jdLength < 200 && (
                                    <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-4 rounded-xl border border-amber-100 text-sm font-bold animate-in slide-in-from-top-2">
                                        <AlertCircle className="w-4 h-4" />
                                        This JD is too short to analyze deeply. Paste full JD for better output.
                                    </div>
                                )}
                                {error && (
                                    <div className="text-red-500 text-sm font-bold ml-1">{error}</div>
                                )}
                            </div>

                            <Button
                                type="submit"
                                className="w-full py-5 text-lg font-bold shadow-xl hover:shadow-primary/20 disabled:animate-pulse"
                                disabled={isAnalyzing}
                            >
                                {isAnalyzing ? 'Analyzing Alignment...' : 'Analyze Placement Readiness'}
                            </Button>
                        </form>
                    </div>
                </div>
            </header>

            {/* Value Props Section */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                <Code className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 leading-tight">Expert Skill<br />Extraction</h3>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                Our heuristic engine identifies core CS, Web, Cloud and Data skills from any JD automatically.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center">
                                <Video className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 leading-tight">Dynamic Interview<br />Roadmaps</h3>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                Get custom interview flows mapped specifically to company size and your target role complexity.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center">
                                <BarChart3 className="w-8 h-8 text-amber-600" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 leading-tight">Live Readiness<br />Scoring</h3>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                Adjust your confidence per skill and watch your placement probability update in real-time.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-gray-100 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="w-6 h-6 bg-gray-200 rounded-lg flex items-center justify-center opacity-50">
                        <Zap className="w-3 h-3 text-gray-400" />
                    </div>
                    <span className="font-bold text-gray-400 tracking-tight uppercase text-xs">PrepReady Platform v1.2</span>
                </div>
                <p className="text-gray-400 text-sm font-medium">&copy; {new Date().getFullYear()} KodNest Premium. Global Readiness Standard.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
