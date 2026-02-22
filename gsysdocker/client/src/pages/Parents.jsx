import { useState, useRef } from 'react';
import { Users, Phone, MapPin, FileText, Save, Eraser } from 'lucide-react';
import SignatureCanvas from 'react-signature-canvas';
import StudentSearch from '../components/StudentSearch';
import api from '../api/axios';

const Parents = () => {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const sigPad = useRef({});

    const [form, setForm] = useState({
        date: new Date().toISOString().split('T')[0],
        interview_type: 'Summon',
        category: 'Academic',
        topic: '',
        procedures: '',
        outcomes: ''
    });

    const clearSig = () => sigPad.current.clear();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedStudent) return alert('الرجاء اختيار طالب');

        try {
            const signatureData = sigPad.current.isEmpty() ? null : sigPad.current.getTrimmedCanvas().toDataURL('image/png');

            await api.post('/parents', {
                student_id: selectedStudent.id,
                ...form,
                parent_signature: signatureData
            });

            alert('تم حفظ المقابلة بنجاح');
            setForm({
                date: new Date().toISOString().split('T')[0],
                interview_type: 'Summon',
                category: 'Academic',
                topic: '',
                procedures: '',
                outcomes: ''
            });
            clearSig();
            setSelectedStudent(null);
        } catch (err) {
            console.error(err);
            alert('حدث خطأ أثناء الحفظ');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
                <Users className="text-accent" size={32} />
                <h1 className="text-2xl font-bold text-gray-900">سجل التواصل مع أولياء الأمور</h1>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

                {/* Student Search */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">الطالب المعني</label>
                    <StudentSearch onSelect={setSelectedStudent} />
                    {selectedStudent && (
                        <div className="mt-4 p-3 bg-brand-50 border border-brand-100 rounded-lg flex justify-between items-center animate-slideIn">
                            <span className="font-bold text-brand-900">{selectedStudent.name}</span>
                            <button onClick={() => setSelectedStudent(null)} className="text-red-500 text-sm hover:underline">تغيير</button>
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ المقابلة</label>
                            <input
                                type="date"
                                required
                                value={form.date}
                                onChange={e => setForm({ ...form, date: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent outline-none"
                            />
                        </div>

                        {/* Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">نوع التواصل</label>
                            <div className="flex gap-4">
                                {[
                                    { id: 'Summon', label: 'استدعاء', icon: FileText },
                                    { id: 'Visit', label: 'زيارة ولي أمر', icon: Users },
                                    { id: 'Phone', label: 'اتصال هاتفي', icon: Phone },
                                ].map(type => (
                                    <button
                                        key={type.id}
                                        type="button"
                                        onClick={() => setForm({ ...form, interview_type: type.id })}
                                        className={`flex-1 p-3 rounded-lg border flex items-center justify-center gap-2 transition-all ${form.interview_type === type.id
                                            ? 'bg-accent text-white border-accent shadow-md transform scale-105'
                                            : 'bg-white text-gray-600 hover:bg-gray-50'
                                            }`}
                                    >
                                        <type.icon size={18} />
                                        <span className="font-medium">{type.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">محور المقابلة</label>
                            <select
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg"
                            >
                                <option value="Academic">تحصيلي / دراسي</option>
                                <option value="Behavioral">سلوكي / انضباطي</option>
                                <option value="Social">اجتماعي / أسري</option>
                                <option value="Other">أخرى</option>
                            </select>
                        </div>

                        {/* Topic */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">موضوع المقابلة</label>
                            <input
                                type="text"
                                value={form.topic}
                                onChange={e => setForm({ ...form, topic: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg"
                                placeholder="مثال: مناقشة ضعف التحصيل في الرياضيات"
                            />
                        </div>

                    </div>

                    {/* Procedures */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">وقائع المقابلة والإجراءات</label>
                        <textarea
                            value={form.procedures}
                            onChange={e => setForm({ ...form, procedures: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg h-24"
                            placeholder="وصف ما تم مناقشته والاتفاق عليه..."
                        />
                    </div>

                    {/* Outcomes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">النتائج والتوصيات</label>
                        <textarea
                            value={form.outcomes}
                            onChange={e => setForm({ ...form, outcomes: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg h-20"
                        />
                    </div>

                    {/* Signature */}
                    <div className="border-t pt-6">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-gray-700">توقيع ولي الأمر</label>
                            <button type="button" onClick={clearSig} className="text-sm text-red-500 flex items-center gap-1 hover:text-red-700">
                                <Eraser size={14} /> مسح التوقيع
                            </button>
                        </div>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 overflow-hidden">
                            <SignatureCanvas
                                penColor="black"
                                canvasProps={{ width: 500, height: 150, className: 'w-full h-full cursor-draw' }}
                                ref={sigPad}
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-accent text-white py-3 rounded-lg hover:bg-accent-hover font-bold shadow-lg shadow-accent/20 transition-all hover:shadow-xl flex justify-center items-center gap-2">
                        <Save size={18} />
                        حفظ السجل
                    </button>

                </form>
            </div>
        </div>
    );
};

export default Parents;
