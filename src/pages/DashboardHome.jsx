import React from 'react';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';

const DashboardHome = () => {
    // Mock data for Radar Chart
    const radarData = [
        { subject: 'DSA', A: 75, fullMark: 100 },
        { subject: 'Sys Design', A: 60, fullMark: 100 },
        { subject: 'Comm', A: 80, fullMark: 100 },
        { subject: 'Resume', A: 85, fullMark: 100 },
        { subject: 'Aptitude', A: 70, fullMark: 100 },
    ];

    // Weekly goals data
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const activeDays = [true, true, true, false, true, false, false]; // Activity indicator

    const assessments = [
        { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM' },
        { title: 'System Design Review', time: 'Wed, 2:00 PM' },
        { title: 'HR Interview Prep', time: 'Friday, 11:00 AM' },
    ];

    // Circular Progress Calculation
    const score = 72;
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Placement Dashboard</h1>
                <p className="text-gray-500 mt-1">Track your progress and upcoming assessments.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. Overall Readiness */}
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Readiness</CardTitle>
                        <CardDescription>Your current score based on all activities</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-6">
                        <div className="relative w-48 h-48">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r={radius}
                                    stroke="currentColor"
                                    strokeWidth="12"
                                    fill="transparent"
                                    className="text-gray-100"
                                />
                                <circle
                                    cx="96"
                                    cy="96"
                                    r={radius}
                                    stroke="hsl(245, 58%, 51%)"
                                    strokeWidth="12"
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={offset}
                                    strokeLinecap="round"
                                    className="transition-all duration-1000 ease-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-gray-900">{score}</span>
                                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Readiness Score</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Skill Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle>Skill Breakdown</CardTitle>
                        <CardDescription>Performance across key domains</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="#e2e8f0" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Score"
                                    dataKey="A"
                                    stroke="hsl(245, 58%, 51%)"
                                    fill="hsl(245, 58%, 51%)"
                                    fillOpacity={0.6}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Left Column Group */}
                <div className="space-y-8">
                    {/* 3. Continue Practice */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Continue Practice</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-indigo-50/50 rounded-xl p-5 border border-indigo-100">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-lg">Dynamic Programming</h4>
                                        <p className="text-sm text-gray-600 mt-1">Complexity: Hard • 10 Problems</p>
                                    </div>
                                    <Button size="sm">Continue</Button>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600 font-medium">Progress</span>
                                        <span className="text-primary font-bold">3/10 Completed</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{ width: '30%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 4. Weekly Goals */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Weekly Goals</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-gray-700">Problems Solved</span>
                                        <span className="text-gray-900">12/20 this week</span>
                                    </div>
                                    <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary rounded-full" style={{ width: '60%' }}></div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center px-2">
                                    {days.map((day, i) => (
                                        <div key={day} className="flex flex-col items-center gap-2">
                                            <div
                                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeDays[i]
                                                        ? 'bg-primary text-white shadow-md'
                                                        : 'bg-gray-100 text-gray-400'
                                                    }`}
                                            >
                                                {activeDays[i] && <CheckCircle2 className="w-5 h-5" />}
                                            </div>
                                            <span className="text-[10px] uppercase font-bold text-gray-400">{day}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* 5. Upcoming Assessments */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Upcoming Assessments</CardTitle>
                            <CardDescription>Scheduled tests and reviews</CardDescription>
                        </div>
                        <Calendar className="w-5 h-5 text-gray-400" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {assessments.map((item, i) => (
                            <div
                                key={i}
                                className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-white hover:border-primary/20 hover:bg-gray-50 transition-all cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-indigo-100 group-hover:text-primary transition-colors">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                        <p className="text-sm text-gray-500">{item.time}</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary" />
                            </div>
                        ))}
                        <Button variant="outline" className="w-full mt-2">View Full Calendar</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DashboardHome;
