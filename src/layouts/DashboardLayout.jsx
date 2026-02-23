import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code2, FileCheck, BookOpen, User, Menu, History } from 'lucide-react';

const DashboardLayout = () => {
    const navItems = [
        { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard", end: true },
        { to: "/dashboard/history", icon: History, label: "History" },
        { to: "/dashboard/practice", icon: Code2, label: "Practice" },
        { to: "/dashboard/assessments", icon: FileCheck, label: "Assessments" },
        { to: "/dashboard/resources", icon: BookOpen, label: "Resources" },
        { to: "/dashboard/profile", icon: User, label: "Profile" },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <div className="flex items-center gap-2 font-bold text-xl text-primary">
                        <Code2 className="w-6 h-6" />
                        <span>Placement Prep</span>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium
                ${isActive
                                    ? 'bg-indigo-50 text-primary'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-primary font-bold">
                            SJ
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">Student User</p>
                            <p className="text-xs text-gray-500">student@example.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header & Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:hidden">
                    <div className="font-bold text-lg text-primary">Placement Prep</div>
                    <button className="p-2 text-gray-600">
                        <Menu className="w-6 h-6" />
                    </button>
                </header>

                {/* Dashboard Content Header (Desktop) */}
                <header className="h-16 bg-white border-b border-gray-200 hidden md:flex items-center justify-between px-8">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {/* Dynamic header could go here, for now static or breadcrumb */}
                        Dashboard
                    </h2>
                    <div className="flex items-center gap-4">
                        {/* Add header actions here if needed */}
                    </div>
                </header>

                {/* Scrollable Content Area */}
                <main className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
