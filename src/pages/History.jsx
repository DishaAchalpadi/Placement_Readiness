import React, { useEffect, useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/UI/Card';
import Button from '../components/UI/Button';
import { useNavigate } from 'react-router-dom';
import { Clock, BarChart, ChevronRight, Filter, AlertTriangle, Zap } from 'lucide-react';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loadError, setLoadError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        try {
            const raw = localStorage.getItem('prep_history');
            const storedHistory = raw ? JSON.parse(raw) : [];

            // Strict validation: skip entries that don't match the new schema or are corrupted
            const validHistory = storedHistory.filter(entry => {
                return entry && entry.id && entry.extractedSkills && typeof entry.baseScore === 'number';
            });

            if (validHistory.length !== storedHistory.length) {
                setLoadError(true);
            }

            if (validHistory.length === 0 && (!raw || raw === '[]')) {
                const mockHistory = [
                    {
                        id: 'm1',
                        createdAt: '2026-02-22T14:30:00Z',
                        company: 'Amazon',
                        role: 'SDE-1',
                        jdText: 'Software Development Engineer role focusing on DSA and System Design.',
                        extractedSkills: {
                            coreCS: ['DSA', 'Algorithms', 'OS'],
                            languages: ['Java', 'Python'],
                            web: [],
                            data: ['SQL'],
                            cloud: ['AWS'],
                            testing: [],
                            other: []
                        },
                        roundMapping: [
                            { roundTitle: "Online Assessment", focusAreas: ["DSA", "Aptitude"], whyItMatters: "Standard filter." },
                            { roundTitle: "Technical Round", focusAreas: ["Core CS"], whyItMatters: "Foundation check." }
                        ],
                        checklist: [{ roundTitle: "General", items: ["Resume", "Mock"] }],
                        plan7Days: [{ day: 1, focus: "Intro", tasks: ["JD Review"] }],
                        questions: ["Why Amazon?"],
                        baseScore: 68,
                        skillConfidenceMap: { 'DSA': 'know', 'Algorithms': 'know' },
                        finalScore: 72,
                        updatedAt: '2026-02-22T15:00:00Z'
                    },
                    {
                        id: 'm2',
                        createdAt: '2026-02-20T10:00:00Z',
                        company: 'Zysk Tech',
                        role: 'Frontend Dev',
                        jdText: 'Building modern web apps with React and Node.',
                        extractedSkills: {
                            coreCS: [],
                            languages: ['Javascript'],
                            web: ['React', 'Node', 'HTML', 'CSS'],
                            data: [],
                            cloud: [],
                            testing: ['Jest'],
                            other: []
                        },
                        roundMapping: [
                            { roundTitle: "Practical", focusAreas: ["React"], whyItMatters: "Skills check." }
                        ],
                        checklist: [{ roundTitle: "General", items: ["Mock"] }],
                        plan7Days: [{ day: 1, focus: "Basics", tasks: ["React Hooks"] }],
                        questions: ["Explain Virtual DOM."],
                        baseScore: 55,
                        skillConfidenceMap: {},
                        finalScore: 55,
                        updatedAt: '2026-02-20T10:00:00Z'
                    }
                ];
                localStorage.setItem('prep_history', JSON.stringify(mockHistory));
                setHistory(mockHistory);
            } else {
                setHistory(validHistory);
            }
        } catch (e) {
            console.error("History load error:", e);
            setLoadError(true);
            setHistory([]);
        }
    }, []);

    // Helper to get first few skills for display
    const getSkillPreview = (extractedSkills) => {
        return Object.values(extractedSkills).flat().slice(0, 3);
    };

    const getTotalSkillsCount = (extractedSkills) => {
        return Object.values(extractedSkills).flat().length;
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Hardened History</h1>
                    <p className="text-gray-500 font-medium">Valid entries filtered from protected local storage.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
                        <Zap className="w-4 h-4 mr-2" />
                        New Analysis
                    </Button>
                </div>
            </header>

            {loadError && (
                <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-700 text-sm font-bold animate-in slide-in-from-top-2">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                    One saved entry couldn't be loaded due to corruption. Create a new analysis.
                </div>
            )}

            <div className="grid grid-cols-1 gap-4">
                {history.map((entry) => {
                    const previewSkills = getSkillPreview(entry.extractedSkills);
                    const totalCount = getTotalSkillsCount(entry.extractedSkills);

                    return (
                        <Card key={entry.id} className="hover:border-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md" onClick={() => navigate(`/dashboard/results/${entry.id}`)}>
                            <CardContent className="p-0">
                                <div className="flex flex-col md:flex-row md:items-center">
                                    <div className="p-6 flex-1 flex flex-col gap-2">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-black text-gray-900 group-hover:text-primary transition-colors">
                                                {entry.company || 'Unknown'} <span className="text-gray-300 font-medium mx-1">/</span> {entry.role || 'General Role'}
                                            </h3>
                                        </div>
                                        <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3 h-3" />
                                                {new Date(entry.createdAt).toLocaleDateString()}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <BarChart className="w-3 h-3" />
                                                Stable Base: {entry.baseScore}%
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-6 py-4 md:py-0 flex flex-wrap gap-2 md:justify-center border-t md:border-t-0 md:border-l border-gray-100 min-w-[200px]">
                                        {previewSkills.map(skill => (
                                            <span key={skill} className="px-3 py-1 bg-indigo-50/50 text-primary rounded-lg text-xs font-black uppercase tracking-tight">
                                                {skill}
                                            </span>
                                        ))}
                                        {totalCount > 3 && (
                                            <span className="px-3 py-1 bg-gray-50 text-gray-400 rounded-lg text-xs font-bold">
                                                +{totalCount - 3}
                                            </span>
                                        )}
                                    </div>

                                    <div className="p-6 bg-gray-50/50 flex items-center gap-6 border-t md:border-t-0 md:border-l border-gray-100">
                                        <div className="text-center min-w-[80px]">
                                            <div className="text-2xl font-black text-gray-900 leading-none">
                                                {entry.finalScore}%
                                            </div>
                                            <div className="text-[9px] text-gray-400 uppercase font-black tracking-widest mt-1">Readiness</div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-transform group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {history.length === 0 && (
                <div className="py-20 text-center space-y-4">
                    <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-3">
                        <Zap className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900">No Hardened Data Yet</h3>
                    <p className="text-gray-500 font-medium max-w-xs mx-auto text-sm">
                        Start your first deep JD analysis on the home page to populate your history.
                    </p>
                    <div className="pt-4">
                        <Button onClick={() => navigate('/')}>Get Started Now</Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default History;
