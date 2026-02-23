import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '../components/UI/Card';
import Button from '../components/UI/Button';
import {
    Download, Copy, CheckCircle2, Circle, AlertCircle,
    ChevronLeft, ListChecks, Calendar, MessageSquare, Save,
    Building2, Users, MapPin, Briefcase, Zap, Info
} from 'lucide-react';

const Results = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [entry, setEntry] = useState(null);
    const [skillConfidenceMap, setSkillConfidenceMap] = useState({});
    const [saveStatus, setSaveStatus] = useState('');

    useEffect(() => {
        const storedHistory = JSON.parse(localStorage.getItem('prep_history') || '[]');
        const currentEntry = storedHistory.find(e => e.id === id);

        if (currentEntry) {
            setEntry(currentEntry);
            setSkillConfidenceMap(currentEntry.skillConfidenceMap || {});
        } else {
            navigate('/dashboard/history');
        }
    }, [id, navigate]);

    // Flatten skills from the categorized object
    const allSkills = useMemo(() => {
        if (!entry || !entry.extractedSkills) return [];
        return Object.values(entry.extractedSkills).flat();
    }, [entry]);

    // Heuristic Engine for Intel (Company name based)
    const companyIntel = useMemo(() => {
        if (!entry || !entry.company) return null;

        const enterpriseList = ['Amazon', 'Google', 'Meta', 'Microsoft', 'Netflix', 'Apple', 'IBM', 'Oracle', 'Salesforce', 'Adobe', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant'];
        const midSizeList = ['Zomato', 'Swiggy', 'Paytm', 'Razorpay', 'PhonePe', 'Ola', 'Uber'];

        const isEnterprise = enterpriseList.some(name => entry.company.toLowerCase().includes(name.toLowerCase()));
        const isMidSize = !isEnterprise && midSizeList.some(name => entry.company.toLowerCase().includes(name.toLowerCase()));

        let size = 'Startup (<200)';
        let type = 'startup';
        if (isEnterprise) { size = 'Enterprise (2000+)'; type = 'enterprise'; }
        else if (isMidSize) { size = 'Mid-size (200-2000)'; type = 'mid-size'; }

        return {
            name: entry.company,
            size,
            industry: 'Technology Services',
            focus: type === 'enterprise' ? 'Structured DSA + Core CS Fundamentals' : 'Practical Problem Solving + Stack Depth',
            type
        };
    }, [entry]);

    // Calculate current score based on baseScore and toggles
    // BaseScore is stable. FinalScore tracks toggles.
    const currentScore = useMemo(() => {
        if (!entry) return 0;
        let score = entry.baseScore;
        allSkills.forEach(skill => {
            if (skillConfidenceMap[skill] === 'know') {
                score += 2;
            } else if (skillConfidenceMap[skill] === 'practice') {
                score -= 2;
            }
        });
        return Math.min(100, Math.max(0, score));
    }, [entry, allSkills, skillConfidenceMap]);

    const handleToggle = (skill) => {
        setSkillConfidenceMap(prev => ({
            ...prev,
            [skill]: prev[skill] === 'know' ? 'practice' : 'know'
        }));
    };

    const saveChanges = () => {
        const storedHistory = JSON.parse(localStorage.getItem('prep_history') || '[]');
        const updatedHistory = storedHistory.map(e => {
            if (e.id === id) {
                return {
                    ...e,
                    skillConfidenceMap,
                    finalScore: currentScore,
                    updatedAt: new Date().toISOString()
                };
            }
            return e;
        });
        localStorage.setItem('prep_history', JSON.stringify(updatedHistory));
        setSaveStatus('Results hard-synced!');
        setTimeout(() => setSaveStatus(''), 3000);
    };

    const getWeakSkills = () => {
        return allSkills.filter(skill => skillConfidenceMap[skill] !== 'know').slice(0, 3);
    };

    const downloadAsTxt = () => {
        if (!entry) return;
        const content = `
ASSESSMENT REPORT: ${entry.company} - ${entry.role}
Date: ${new Date(entry.createdAt).toLocaleDateString()}
Readiness Score: ${currentScore}%

SKILLS ANALYSIS:
${allSkills.map(s => `- ${s}: ${skillConfidenceMap[s] === 'know' ? 'Proficient' : 'Learning'}`).join('\n')}

7-DAY PREP PLAN:
${entry.plan7Days.map(d => `Day ${d.day} (${d.focus}): ${d.tasks.join(', ')}`).join('\n')}

ROUND CHECKLIST:
${entry.checklist.map(c => `- ${c.roundTitle}: ${c.items.join(', ')}`).join('\n')}
        `;
        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `Analysis_${entry.id}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    if (!entry) return <div className="p-10 text-center">Loading hardened results...</div>;

    const weakSkills = getWeakSkills();
    const mapping = entry.roundMapping || [];

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
            <header className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard/history')}>
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Back to History
                </Button>
            </header>

            <div className="flex flex-col md:flex-row items-start justify-between gap-8">
                <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-[10px] font-black text-primary uppercase tracking-widest">
                        <CheckCircle2 className="w-3 h-3" />
                        Analysis Verified
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        {entry.role || 'Career'} Readiness <span className="text-primary">— Results</span>
                    </h1>
                    <p className="text-lg text-gray-500">
                        {entry.company ? `Targeting ${entry.company}` : 'Standard analysis'} based on JD extraction.
                    </p>
                </div>

                <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 min-w-[200px]">
                    <div className="relative w-32 h-32 mb-4">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="50" stroke="#f3f4f6" strokeWidth="8" fill="transparent" />
                            <circle
                                cx="64" cy="64" r="50"
                                stroke="hsl(245, 58%, 51%)"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray="314"
                                strokeDashoffset={314 - (currentScore / 100) * 314}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-bold text-gray-900">{currentScore}</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Score</span>
                        </div>
                    </div>
                    <Button size="sm" onClick={saveChanges} className="w-full">
                        <Save className="w-4 h-4 mr-2" />
                        Persist Score
                    </Button>
                    {saveStatus && <p className="text-[10px] text-primary mt-2 font-bold animate-pulse uppercase tracking-widest">{saveStatus}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Skills Grid - Logic updated for extraction nesting */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Zap className="w-5 h-5 text-primary" />
                                Skill Matrix Extraction
                            </CardTitle>
                            <CardDescription>We've categorized skills into core buckets. Mark progress to update score.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {Object.entries(entry.extractedSkills).map(([category, skills]) =>
                                skills.length > 0 && (
                                    <div key={category} className="space-y-3">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">{category}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {skills.map(skill => {
                                                const isKnow = skillConfidenceMap[skill] === 'know';
                                                return (
                                                    <button
                                                        key={skill}
                                                        onClick={() => handleToggle(skill)}
                                                        className={`
                                                            inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all
                                                            ${isKnow
                                                                ? 'bg-indigo-50 border-primary text-primary'
                                                                : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'}
                                                        `}
                                                    >
                                                        {isKnow ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 opacity-20" />}
                                                        {skill}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )
                            )}
                        </CardContent>
                    </Card>

                    {/* Company Intel */}
                    {companyIntel && (
                        <Card className="border-l-4 border-l-primary overflow-hidden shadow-sm">
                            <CardHeader className="bg-gray-50/50">
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    Business Intelligence
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="grid grid-cols-1 md:grid-cols-2">
                                    <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100 space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Scale</span>
                                            <span className="font-black text-gray-900">{companyIntel.size}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Sector</span>
                                            <span className="font-black text-gray-900">{companyIntel.industry}</span>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-indigo-50/20">
                                        <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 uppercase">Strategy Focus</h5>
                                        <p className="text-sm font-bold text-gray-700 leading-relaxed uppercase">
                                            {companyIntel.focus}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                <div className="space-y-8">
                    {/* Roadmap */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary" />
                                Prep Roadmap
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-6">
                            <div className="relative border-l-2 border-primary/20 ml-2 py-2">
                                {mapping.map((round, idx) => (
                                    <div key={idx} className="mb-8 ml-6 relative">
                                        <div className="absolute -left-[32px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                                        <h4 className="font-black text-gray-900 text-sm uppercase tracking-tight">{round.roundTitle}</h4>
                                        <p className="text-[10px] font-bold text-primary uppercase mt-1 opacity-70">{round.focusAreas.join(' • ')}</p>
                                        <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-600 italic">
                                            "{round.whyItMatters}"
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Exports */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Standard Exports</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button variant="outline" className="w-full justify-start text-xs font-bold" onClick={downloadAsTxt}>
                                <Download className="w-4 h-4 mr-2" />
                                Full Report (TXT)
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Success Action */}
            <Card className="bg-gray-900 text-white border-none shadow-2xl overflow-hidden">
                <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-primary-foreground border border-white/10">
                            Action Phase
                        </div>
                        <h2 className="text-3xl font-black">Ready to execute?</h2>
                        <p className="text-gray-400 font-medium">
                            Focus on your {weakSkills.length} priorities: <span className="text-white">{weakSkills.join(', ')}</span>
                        </p>
                    </div>
                    <Button variant="secondary" className="px-10 py-6 text-xl font-black rounded-2xl" onClick={() => navigate('/dashboard/practice')}>
                        Start Day 1 Focus
                    </Button>
                </CardContent>
            </Card>

            <div className="text-center opacity-30 flex items-center justify-center gap-2">
                <Info className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Hardened Data Engine 1.0</span>
            </div>
        </div>
    );
};

export default Results;
