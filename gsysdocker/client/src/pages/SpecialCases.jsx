import { useState } from 'react';
import { Star, AlertTriangle, UserMinus, Heart, HelpCircle, Save } from 'lucide-react';
import StudentSearch from '../components/StudentSearch';
import api from '../api/axios';

const SPECIAL_TYPES = [
    { id: 'Talented', label: 'الموهوبين والمتفوقين', icon: Star, color: 'text-yellow-500' },
    { id: 'Academic Delay', label: 'التأخر الدراسي', icon: AlertTriangle, color: 'text-orange-500' },
    { id: 'Absence', label: 'الغياب والتسرب', icon: UserMinus, color: 'text-red-500' },
    { id: 'Orphan', label: 'فاقدي الرعاية الأسرية', icon: Heart, color: 'text-pink-500' },
    { id: 'Health', label: 'الحالات الصحية', icon: HelpCircle, color: 'text-accent' },
];

const SpecialCases = () => {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [caseType, setCaseType] = useState('Talented');

    // Common Fields
    const [form, setForm] = useState({
        procedures_taken: '',
        evaluation: ''
    });

    // Dynamic Details State
    const [details, setDetails] = useState({});

    const handleDetailsChange = (e) => {
        setDetails({ ...details, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedStudent) return alert('الرجاء اختيار طالب');

        try {
            await api.post('/special-cases', {
                student_id: selectedStudent.id,
                case_type: caseType,
                procedures_taken: form.procedures_taken,
                evaluation: form.evaluation,
                details: details // JSON payload
            });
            alert('تم حفظ الحالة بنجاح');
            setForm({ procedures_taken: '', evaluation: '' });
            setDetails({});
        } catch (err) {
            console.error(err);
            alert('خطأ في الحفظ');
        }
    };

    const renderDynamicFields = () => {
        switch (caseType) {
            case 'Talented':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع الموهبة</label>
                            <input name="talent_type" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" placeholder="رياضية، فنية، علمية..." />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الخدمات المقدمة</label>
                            <input name="services" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" placeholder="إشراك في مسابقات..." />
                        </div>
                    </>
                );
            case 'Academic Delay':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">المبحث / المادة</label>
                            <input name="subject" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">سبب التأخر</label>
                            <input name="reason" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" placeholder="صعوبات تعلم، إهمال..." />
                        </div>
                    </>
                );
            case 'Absence':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع الغياب</label>
                            <select name="absence_type" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg">
                                <option value="">اختر...</option>
                                <option value="Truancy">هروب</option>
                                <option value="Absence">غياب متكرر</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">السبب</label>
                            <input name="reason" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" />
                        </div>
                    </>
                );
            case 'Orphan':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع الفقد</label>
                            <select name="loss_type" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg">
                                <option value="">اختر...</option>
                                <option value="Father">وفاة أب</option>
                                <option value="Mother">وفاة أم</option>
                                <option value="Both">وفاة الوالدين</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الوضع المعيشي</label>
                            <input name="living_condition" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" />
                        </div>
                    </>
                );
            case 'Health':
                return (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع المرض / العرض</label>
                            <input name="disease_type" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">أثر المرض على الطالب</label>
                            <input name="impact" onChange={handleDetailsChange} className="w-full p-2 border rounded-lg" />
                        </div>
                    </>
                );
            default: return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">سجل الحالات الخاصة والمتابعة</h1>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                {/* Student Search */}
                <div className="mb-8">
                    <StudentSearch onSelect={setSelectedStudent} />
                    {selectedStudent && (
                        <div className="mt-4 p-3 bg-brand-50 border border-brand-100 rounded-lg flex justify-between items-center">
                            <span className="font-bold text-brand-900">{selectedStudent.name}</span>
                            <button onClick={() => setSelectedStudent(null)} className="text-red-500 text-sm">تغيير</button>
                        </div>
                    )}
                </div>

                {/* Case Type Selection */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                    {SPECIAL_TYPES.map((type) => {
                        const Icon = type.icon;
                        return (
                            <button
                                key={type.id}
                                onClick={() => { setCaseType(type.id); setDetails({}); }}
                                className={`flex flex-col items-center p-3 rounded-lg border transition-all ${caseType === type.id
                                    ? 'border-accent bg-brand-50 ring-2 ring-brand-100'
                                    : 'border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                <Icon className={`${type.color} mb-2`} size={24} />
                                <span className="text-xs font-bold text-gray-700 text-center">{type.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6 border-t border-gray-100 pt-6 animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                        {renderDynamicFields()}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الإجراءات المتخذة</label>
                        <textarea
                            value={form.procedures_taken}
                            onChange={e => setForm({ ...form, procedures_taken: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg h-24"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">التقييم والمتابعة</label>
                        <textarea
                            value={form.evaluation}
                            onChange={e => setForm({ ...form, evaluation: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg h-20"
                        />
                    </div>

                    <button type="submit" className="w-full bg-accent text-white py-3 rounded-lg hover:bg-accent-hover font-bold shadow-lg shadow-accent/20 flex justify-center items-center gap-2 transition-colors">
                        <Save size={18} />
                        حفظ الحالة
                    </button>
                </form>

            </div>
        </div>
    );
};

export default SpecialCases;
