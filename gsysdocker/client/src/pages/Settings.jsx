import { useState, useContext } from 'react';
import { User, Lock, Save, Server, Shield } from 'lucide-react';
import AuthContext from '../context/AuthContext';

const Settings = () => {
    const { auth } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('profile');

    // Profile State
    const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });

    // System State (Mock)
    const [schoolName, setSchoolName] = useState('المدرسة النموذجية');
    const [academicYear, setAcademicYear] = useState('2024-2025');

    const handlePasswordChange = (e) => {
        e.preventDefault();
        // Here we would call API to change password
        alert('تم تغيير كلمة المرور بنجاح (محاكاة)');
        setPasswordData({ current: '', new: '', confirm: '' });
    };

    const handleSystemSave = (e) => {
        e.preventDefault();
        alert('تم حفظ إعدادات النظام');
    };

    return (
        <div className="max-w-4xl mx-auto animate-fadeIn">
            <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="text-accent" />
                الإعدادات
            </h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-gray-100">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'profile'
                            ? 'text-accent border-b-2 border-accent bg-brand-50/50'
                            : 'text-gray-500 hover:bg-gray-50'
                            }`}
                    >
                        الملف الشخصي
                    </button>
                    {auth.user?.role === 'Admin' && (
                        <button
                            onClick={() => setActiveTab('system')}
                            className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'system'
                                ? 'text-accent border-b-2 border-accent bg-brand-50/50'
                                : 'text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            إعدادات النظام
                        </button>
                    )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                    {activeTab === 'profile' ? (
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-accent text-xl font-bold">
                                    {auth.user?.name?.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{auth.user?.name}</h3>
                                    <p className="text-gray-500">{auth.user?.role}</p>
                                </div>
                            </div>

                            <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                                <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">تغيير كلمة المرور</h4>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الحالية</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                        value={passwordData.current}
                                        onChange={e => setPasswordData({ ...passwordData, current: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الجديدة</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                        value={passwordData.new}
                                        onChange={e => setPasswordData({ ...passwordData, new: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">تأكيد كلمة المرور</label>
                                    <input
                                        type="password"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                        value={passwordData.confirm}
                                        onChange={e => setPasswordData({ ...passwordData, confirm: e.target.value })}
                                        required
                                    />
                                </div>
                                <button type="submit" className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent-hover transition-colors flex items-center gap-2">
                                    <Save size={18} />
                                    حفظ التغييرات
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <form onSubmit={handleSystemSave} className="space-y-4 max-w-md">
                                <h4 className="font-bold text-gray-800 border-b pb-2 mb-4">بيانات المدرسة</h4>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">اسم المدرسة</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                        value={schoolName}
                                        onChange={e => setSchoolName(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">العام الدراسي</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                                        value={academicYear}
                                        onChange={e => setAcademicYear(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent-hover transition flex items-center gap-2">
                                    <Save size={18} />
                                    حفظ الإعدادات
                                </button>
                            </form>

                            <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg mt-8">
                                <h4 className="font-bold text-brand-800 mb-2 flex items-center gap-2">
                                    <Server size={18} />
                                    النسخ الاحتياطي
                                </h4>
                                <p className="text-sm text-brand-700 mb-4">
                                    يمكنك تحميل نسخة كاملة من قاعدة البيانات للاحتفاظ بها.
                                </p>
                                <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-hover transition text-sm shadow-sm">
                                    تحميل قاعدة البيانات (Backup)
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
