import React from 'react';

const Profile = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">User Profile</h1>
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-2xl">
                <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-primary text-2xl font-bold">
                        SJ
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Student User</h2>
                        <p className="text-gray-600">student@example.com</p>
                        <p className="text-sm text-indigo-600 mt-1">Free Plan</p>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Account Settings</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                            <span className="text-gray-700">Email Notifications</span>
                            <span className="text-green-600 text-sm font-medium">Enabled</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                            <span className="text-gray-700">Password</span>
                            <button className="text-primary text-sm font-medium hover:underline">Change</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
