import { useState } from 'react';
import { User, Clipboard, Save, FileText, Activity } from 'lucide-react';
import StudentSearch from '../components/StudentSearch';
import api from '../api/axios';

const Counseling = () => {
    const [activeTab, setActiveTab] = useState('session'); // 'session' or 'case'
    const [selectedStudent, setSelectedStudent] = useState(null);

    // Session Form State
    const [sessionForm, setSessionForm] = useState({
        date: new Date().toISOString().split('T')[0],
        referral_source: 'Self',
        problem_type: '',
        actions_taken: '',
        evaluation: ''
    });

    // Case Study Form State
    const [caseForm, setCaseForm] = useState({
        living_with: '',
        family_size: '',
        social_status: 'Stable',
        economic_status: 'Average',
        academic_history: '',
        behavioral_observations: ''
    });

    const handleSessionSubmit = async (e) => {
        e.preventDefault();
        if (!selectedStudent) return alert('الرجاء اختيار طالب');
        try {
            await api.post('/counseling/sessions', { ...sessionForm, student_id: selectedStudent.id });
            alert('تم حفظ الجلسة بنجاح');
            // Reset logic...
        } catch (err) {
            console.error(err);
            alert('حدث خطأ');
        }
    };

    const handleCaseSubmit = async (e) => {
        e.preventDefault();
        if (!selectedStudent) return alert('الرجاء اختيار طالب');
        try {
            await api.post('/counseling/cases', { ...caseForm, student_id: selectedStudent.id });
            alert('تم فتح دراسة الحالة بنجاح');
            // Reset logic...
        } catch (err) {
            console.error(err);
            alert('حدث خطأ');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">الإرشاد الفردي ودراسة الحالة</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('session')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'session'
                        ? 'border-b-2 border-accent text-accent'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    جلسة إرشادية
                </button>
                <button
                    onClick={() => setActiveTab('case')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'case'
                        ? 'border-b-2 border-accent text-accent'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    دراسة حالة
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <StudentSearch onSelect={setSelectedStudent} />
                    {selectedStudent && (
                        <div className="mt-4 p-4 bg-brand-50 border border-brand-100 rounded-lg flex items-center justify-between">
                            <div>
                                <p className="font-bold text-brand-900">{selectedStudent.name}</p>
                                <p className="text-sm text-brand-700">الصف {selectedStudent.grade} - {selectedStudent.section}</p>
                            </div>
                            <button onClick={() => setSelectedStudent(null)} className="text-sm text-red-500 hover:underline">
                                إلغاء
                            </button>
                        </div>
                    )}
                </div>

                {/* Individual Session Form */}
                {activeTab === 'session' && (
                    <form onSubmit={handleSessionSubmit} className="space-y-6 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ الجلسة</label>
                                <input
                                    type="date"
                                    value={sessionForm.date}
                                    onChange={e => setSessionForm({ ...sessionForm, date: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">مصدر الإحالة</label>
                                <select
                                    value={sessionForm.referral_source}
                                    onChange={e => setSessionForm({ ...sessionForm, referral_source: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                >
                                    <option value="Self">ذاتي</option>
                                    <option value="Teacher">معلم</option>
                                    <option value="Parent">ولي أمر</option>
                                    <option value="Admin">إدارة</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع المشكلة</label>
                            <input
                                type="text"
                                value={sessionForm.problem_type}
                                onChange={e => setSessionForm({ ...sessionForm, problem_type: e.target.value })}
                                placeholder="مثال: تأخر صباحي، عنف لفظي..."
                                className="w-full p-2 border border-gray-300 rounded-lg"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الإجراءات المتخذة</label>
                            <textarea
                                value={sessionForm.actions_taken}
                                onChange={e => setSessionForm({ ...sessionForm, actions_taken: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-24"
                            />
                        </div>

                        <button type="submit" className="w-full bg-accent text-white py-2 rounded-lg hover:bg-accent-hover transition-colors">
                            حفظ الجلسة
                        </button>
                    </form>
                )}

                {/* Case Study Form */}
                {activeTab === 'case' && (
                    <form onSubmit={handleCaseSubmit} className="space-y-6 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">يعيش مع</label>
                                <input
                                    type="text"
                                    value={caseForm.living_with}
                                    onChange={e => setCaseForm({ ...caseForm, living_with: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">عدد الإخوة</label>
                                <input
                                    type="number"
                                    value={caseForm.family_size}
                                    onChange={e => setCaseForm({ ...caseForm, family_size: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">الوضع الاقتصادي</label>
                                <select
                                    value={caseForm.economic_status}
                                    onChange={e => setCaseForm({ ...caseForm, economic_status: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                >
                                    <option value="Good">جيد</option>
                                    <option value="Average">متوسط</option>
                                    <option value="Poor">ضعيف</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ أكاديمي</label>
                            <textarea
                                value={caseForm.academic_history}
                                onChange={e => setCaseForm({ ...caseForm, academic_history: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-20"
                                placeholder="مستوى التحصيل السابق والحالي..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ملاحظات سلوكية</label>
                            <textarea
                                value={caseForm.behavioral_observations}
                                onChange={e => setCaseForm({ ...caseForm, behavioral_observations: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-24"
                                placeholder="ملاحظات حول سلوك الطالب..."
                            />
                        </div>

                        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 flex items-start gap-2">
                            <Activity className="text-yellow-600 mt-1" size={20} />
                            <p className="text-sm text-yellow-800">
                                ملاحظة: سيقوم النظام تلقائياً بتوليد رمز سري (Case Code) لهذه الحالة لضمان الخصوصية عند التصدير.
                            </p>
                        </div>

                        <button type="submit" className="w-full bg-accent text-white py-2 rounded-lg hover:bg-accent-hover transition-colors">
                            فتح ملف دراسة حالة
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Counseling;
