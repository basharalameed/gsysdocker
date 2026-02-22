import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    ClipboardList,
    Users,
    MessageSquare,
    FileText,
    Settings,
    Menu,
    LogOut,
    Activity
} from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const location = useLocation();
    const { auth, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const userPermissions = auth.user?.permissions || [];
    const isAdmin = auth.user?.role === 'Admin';
    const hasPermission = (perm) => isAdmin || userPermissions.includes(perm);

    const menuItems = [
        { path: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard }, // Always visible
        ...(hasPermission('activities') ? [{ path: '/activities', label: 'النشاط اليومي', icon: ClipboardList }] : []),
        ...(hasPermission('counseling') ? [{ path: '/counseling', label: 'الإرشاد الفردي', icon: Users }] : []),
        ...(hasPermission('groups') ? [{ path: '/groups', label: 'التوجيه الجمعي', icon: MessageSquare }] : []),
        ...(hasPermission('special_cases') ? [{ path: '/special-cases', label: 'الحالات الخاصة', icon: FileText }] : []),
        ...(hasPermission('parents') ? [{ path: '/parents', label: 'أولياء الأمور', icon: Users }] : []),
        ...(hasPermission('reports') ? [{ path: '/reports', label: 'التقارير', icon: FileText }] : []),

        // Admin Only
        ...(isAdmin ? [
            { path: '/users', label: 'إدارة المستخدمين', icon: Users },
            { path: '/schools', label: 'إدارة المدارس', icon: Settings },
            { path: '/settings', label: 'الإعدادات', icon: Settings },
        ] : [])
    ];

    return (
        <aside
            className={`fixed inset-y-0 right-0 z-50 w-64 bg-sidebar text-white transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                } lg:relative lg:translate-x-0 shadow-xl flex flex-col border-l border-white/5`}
        >
            {/* Header */}
            <div className="flex flex-col items-center justify-center p-8 border-b border-white/5 shrink-0 gap-4">
                <div className="relative group">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 shadow-inner transition-transform duration-500 group-hover:scale-105">
                        <img
                            src="/logo.png"
                            alt="Logo"
                            className="w-full h-full object-contain p-2 transition-opacity"
                            onError={(e) => {
                                // Fallback to institutional text if logo fails
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>
                </div>
                <div className="text-center space-y-1">
                    <h1 className="text-xl font-black text-white tracking-tight">
                        مجموعة العميد
                    </h1>
                    <div className="flex items-center justify-center gap-2">
                        <span className="w-8 h-[1px] bg-accent/30"></span>
                        <p className="text-xs text-brand-400 font-bold uppercase tracking-[0.3em]">
                            التربوية
                        </p>
                        <span className="w-8 h-[1px] bg-accent/30"></span>
                    </div>
                </div>
                <button onClick={toggleSidebar} className="lg:hidden absolute top-4 left-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg">
                    <Menu size={20} />
                </button>
            </div>

            {/* Navigation (Scrollable) */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname.startsWith(item.path);

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                ? 'bg-accent text-white shadow-lg shadow-accent/30 translate-x-1'
                                : 'text-white/60 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <Icon size={20} className={`transition-transform duration-300 ${isActive ? 'scale-110 opacity-100' : 'opacity-60 group-hover:opacity-100 group-hover:scale-110'}`} />
                            <span className={`font-bold text-sm ${isActive ? 'opacity-100' : 'opacity-80'}`}>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-sidebar shrink-0">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-accent/50 flex items-center justify-center text-white font-black shrink-0 shadow-lg ring-2 ring-white/10 group-hover:ring-accent/50 transition-all">
                        {auth.user?.name?.charAt(0) || 'U'}
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-black text-white truncate leading-tight mb-0.5">
                            {auth.user?.name || 'المستخدم'}
                        </p>
                        <p className="text-[10px] font-bold text-brand-300 uppercase tracking-widest truncate">
                            {auth.user?.role === 'Admin' ? 'Admin' : 'Counselor'}
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-lg transition-all duration-200"
                        title="تسجيل الخروج"
                    >
                        <LogOut size={18} strokeWidth={2.5} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
