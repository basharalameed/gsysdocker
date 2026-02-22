import { useState, useEffect } from 'react';
import { Users, FileText, Calendar, MessageSquare, Activity } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import api from '../api/axios';
import ReportsSection from '../components/ReportsSection';

const COLORS = ['#14847C', '#2dd4bf', '#0f766e', '#5eead4', '#115e59'];

const Dashboard = () => {
    const [stats, setStats] = useState({ counts: {}, recentActivities: [] });
    const [chartsData, setChartsData] = useState({ casesDistribution: [], sessionsTrend: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, chartsRes] = await Promise.all([
                    api.get('/dashboard/stats'),
                    api.get('/dashboard/charts')
                ]);
                setStats(statsRes.data.data);
                setChartsData(chartsRes.data.data);
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500">جاري تحميل البيانات...</div>;

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
                    <p className="text-gray-500">نظرة عامة على أداء نظام التوجيه الرقمي</p>
                </div>
                <div className="text-sm font-medium text-gray-500 bg-white p-2 rounded-lg shadow-sm">
                    {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="إجمالي الطلاب"
                    value={stats.counts.students || 0}
                    icon={Users}
                    color="bg-accent/10 text-accent"
                />
                <StatsCard
                    title="الحالات الخاصة"
                    value={stats.counts.specialCases || 0}
                    icon={FileText}
                    color="bg-purple-50 text-purple-600"
                />
                <StatsCard
                    title="جلسات الإرشاد"
                    value={stats.counts.sessions || 0}
                    icon={Calendar}
                    color="bg-green-50 text-green-600"
                />
                <StatsCard
                    title="مقابلات الأولياء"
                    value={stats.counts.interviews || 0}
                    icon={MessageSquare}
                    color="bg-orange-50 text-orange-600"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Sessions Trend */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">نشاط جلسات الإرشاد</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartsData.sessionsTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="value" name="عدد الجلسات" fill="#14847C" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Cases Distribution */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">توزيع الحالات الخاصة</h3>
                    <div className="h-64 flex items-center justify-center">
                        {chartsData.casesDistribution.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartsData.casesDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="count"
                                        nameKey="case_type"
                                    >
                                        {chartsData.casesDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="text-gray-400 text-sm">لا توجد بيانات للعرض</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Reports Section */}
            <ReportsSection />

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-4">
                    <Activity className="text-gray-400" size={20} />
                    <h3 className="text-lg font-bold text-gray-800">آخر العمليات على النظام</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-right text-gray-500 text-sm border-b">
                                <th className="pb-3 font-medium">النشاط</th>
                                <th className="pb-3 font-medium">الوقت</th>
                                <th className="pb-3 font-medium">التفاصيل</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {stats.recentActivities.length > 0 ? (
                                stats.recentActivities.map(log => (
                                    <tr key={log.id} className="text-sm hover:bg-gray-50 transition-colors">
                                        <td className="py-3 font-medium text-gray-800">{log.action_type || 'نشاط عام'}</td>
                                        <td className="py-3 text-gray-500" dir="ltr">{new Date(log.createdAt).toLocaleString('ar-SA')}</td>
                                        <td className="py-3 text-gray-600 truncate max-w-xs">{JSON.stringify(log.details)}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="py-8 text-center text-gray-400">لا توجد أنشطة حديثة</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>


        </div>
    );
};

const StatsCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
        <div>
            <p className="text-gray-500 text-sm mb-1 font-medium">{title}</p>
            <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon size={24} />
        </div>
    </div>
);

export default Dashboard;
