import { Menu, Bell, Search } from 'lucide-react';
import { useState } from 'react';

const Header = ({ toggleSidebar }) => {
    const [showNotifications, setShowNotifications] = useState(false);

    const notifications = [
        { id: 1, text: 'تم تسجيل دخول مستخدم جديد', time: 'منذ دقيقة', type: 'info' },
        { id: 2, text: 'تم تحديث سجل النشاط اليومي', time: 'منذ ساعة', type: 'success' },
        { id: 3, text: 'تذكير: اجتماع مجلس الأولياء', time: 'غداً', type: 'warning' },
    ];

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-accent/10 shadow-sm">
            <div className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-lg hover:bg-gray-100 lg:hidden text-gray-600"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden md:flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 w-64 focus-within:ring-2 focus-within:ring-accent/20 focus-within:border-accent transition-all">
                        <Search size={18} className="text-gray-400" />
                        <input
                            type="text"
                            placeholder="بحث في النظام..."
                            className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`relative p-2 rounded-full hover:bg-gray-50 text-gray-500 transition-colors ${showNotifications ? 'bg-accent/10 text-accent' : ''}`}
                    >
                        <Bell size={20} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-white"></span>
                    </button>

                    {showNotifications && (
                        <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-fadeIn z-50">
                            <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                                <h3 className="font-semibold text-gray-800">الإشعارات</h3>
                                <span className="text-xs text-accent cursor-pointer hover:underline">تعيين كـ مقروء</span>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {notifications.map(note => (
                                    <div key={note.id} className="px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0">
                                        <p className="text-sm text-gray-800 mb-1">{note.text}</p>
                                        <p className="text-xs text-gray-400">{note.time}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="px-4 py-2 border-t border-gray-50 text-center">
                                <span className="text-xs text-accent font-medium cursor-pointer hover:underline">عرض كل الإشعارات</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
