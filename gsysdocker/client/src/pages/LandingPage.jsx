import { Link } from 'react-router-dom';
import { BookOpen, Users, Activity, BarChart2 } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans" dir="rtl">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center overflow-hidden shadow-lg shadow-accent/10">
                            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain p-1" />
                        </div>
                        <span className="font-black text-xl text-slate-900 tracking-tight">
                            مجموعة العميد <span className="text-accent underline decoration-accent/20 decoration-4 underline-offset-8">التربوية</span>
                        </span>
                    </div>
                    <Link
                        to="/login"
                        className="bg-accent text-white px-6 py-2 rounded-full font-medium hover:bg-accent/90 transition-all hover:shadow-lg hover:shadow-accent/20"
                    >
                        تسجيل الدخول
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative overflow-hidden bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex flex-col items-center text-center">
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.15] mb-8">
                        رؤية متكاملة <br /><span className="text-accent relative inline-block">للتوجيه التربوي
                            <span className="absolute -bottom-2 left-0 w-full h-3 bg-accent/10 -rotate-1 rounded-full -z-10"></span>
                        </span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mb-10">
                        منصة شاملة تمكن المرشدين التربويين من متابعة الطلبة، توثيق الأنشطة، وتحليل البيانات لاتخاذ قرارات تربوية مستنيرة.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            to="/login"
                            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                        >
                            ابدأ الآن
                        </Link>
                        <a
                            href="#features"
                            className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-colors"
                        >
                            معرفة المزيد
                        </a>
                    </div>
                </div>

                {/* Background Decoration */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-200 rounded-full blur-3xl mix-blend-multiply filter"></div>
                    <div className="absolute top-20 -right-20 w-72 h-72 bg-brand-100 rounded-full blur-3xl mix-blend-multiply filter"></div>
                </div>
            </header>

            {/* Features Grid */}
            <section id="features" className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">مميزات النظام</h2>
                        <p className="text-slate-600">أدوات مصممة خصيصاً لتعزيز دور المرشد التربوي</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={BookOpen}
                            title="السجلات الرقمية"
                            desc="توثيق إلكتروني شامل لجميع الخدمات الإرشادية والأنشطة."
                            color="text-accent"
                        />
                        <FeatureCard
                            icon={Users}
                            title="الإرشاد الفردي والجمعي"
                            desc="إدارة جلسات الإرشاد ومتابعة الحالات الفردية والجمعية بكفاءة."
                            color="text-purple-500"
                        />
                        <FeatureCard
                            icon={Activity}
                            title="متابعة السلوك"
                            desc="رصد ومتابعة المخالفات السلوكية والحالات الخاصة والتأخر الدراسي."
                            color="text-red-500"
                        />
                        <FeatureCard
                            icon={BarChart2}
                            title="التقارير والإحصائيات"
                            desc="لوحات بيانات تفاعلية وتقارير تلقائية لدعم اتخاذ القرار."
                            color="text-green-500"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
                    <p>© 2026 نظام التوجيه الرقمي. جميع الحقوق محفوظة.</p>
                </div>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
        <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${color}`}>
            <Icon size={24} />
        </div>
        <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
);

export default LandingPage;
