import { useState, useRef } from 'react';
import { Users, Calendar, Clipboard, Plus, Trash2, PenTool } from 'lucide-react';
import SignatureCanvas from 'react-signature-canvas';
import api from '../api/axios';

const Groups = () => {
    const [activeTab, setActiveTab] = useState('group'); // 'group' or 'meeting'

    // Group Session Form
    const [sessionForm, setSessionForm] = useState({
        topic: '',
        target_category: '', // Class or Group
        objectives: '',
        procedures: '',
        evaluation: ''
    });

    // Staff Meeting Form
    const [meetingForm, setMeetingForm] = useState({
        date: new Date().toISOString().split('T')[0],
        location: '',
        objectives: '',
    });

    // Dynamic Attendees for Meeting
    const [attendees, setAttendees] = useState([]);
    const [currentAttendee, setCurrentAttendee] = useState({ name: '', subject: '' });
    const sigPad = useRef({});
    const [showSigPad, setShowSigPad] = useState(false);

    const addAttendee = () => {
        if (!currentAttendee.name) return alert('الرجاء إدخال اسم المعلم');

        // Get signature data
        if (sigPad.current && !sigPad.current.isEmpty()) {
            const signature = sigPad.current.toDataURL();
            setAttendees([...attendees, { ...currentAttendee, signature }]);
            setCurrentAttendee({ name: '', subject: '' });
            sigPad.current.clear();
            setShowSigPad(false);
        } else {
            alert('الرجاء التوقيع أولاً');
        }
    };

    const removeAttendee = (index) => {
        setAttendees(attendees.filter((_, i) => i !== index));
    };

    // Submissions
    const handleSessionSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/groups/sessions', sessionForm);
            alert('تم حفظ جلسة التوجيه الجمعي');
            setSessionForm({ topic: '', target_category: '', objectives: '', procedures: '', evaluation: '' });
        } catch (err) {
            console.error(err);
            alert('خطأ في الحفظ');
        }
    };

    const handleMeetingSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/groups/meetings', {
                ...meetingForm,
                attendees: attendees,
                topics: [] // Can add dynamic topics later if needed
            });
            alert('تم حفظ محضر الاجتماع');
            setAttendees([]);
            setMeetingForm({ ...meetingForm, location: '', objectives: '' });
        } catch (err) {
            console.error(err);
            alert('خطأ في الحفظ');
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">التوجيه الجمعي والاجتماعات</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('group')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'group'
                        ? 'border-b-2 border-accent text-accent'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    توجيه جمعي
                </button>
                <button
                    onClick={() => setActiveTab('meeting')}
                    className={`pb-3 px-4 font-medium transition-colors ${activeTab === 'meeting'
                        ? 'border-b-2 border-accent text-accent'
                        : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    اجتماع هيئة تدريسية
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                {/* Group Session Form */}
                {activeTab === 'group' && (
                    <form onSubmit={handleSessionSubmit} className="space-y-6 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">عنوان النشاط / الموضوع</label>
                                <input
                                    type="text"
                                    value={sessionForm.topic}
                                    onChange={e => setSessionForm({ ...sessionForm, topic: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">الفئة المستهدفة</label>
                                <input
                                    type="text"
                                    placeholder="مثال: الصف العاشر، الطلاب المتأخرين..."
                                    value={sessionForm.target_category}
                                    onChange={e => setSessionForm({ ...sessionForm, target_category: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الأهداف</label>
                            <textarea
                                value={sessionForm.objectives}
                                onChange={e => setSessionForm({ ...sessionForm, objectives: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-20"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الإجراءات والأنشطة</label>
                            <textarea
                                value={sessionForm.procedures}
                                onChange={e => setSessionForm({ ...sessionForm, procedures: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-24"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">التقييم والملاحظات</label>
                            <textarea
                                value={sessionForm.evaluation}
                                onChange={e => setSessionForm({ ...sessionForm, evaluation: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-20"
                            />
                        </div>

                        <button type="submit" className="w-full bg-accent text-white py-2 rounded-lg hover:bg-accent-hover transition-colors">
                            حفظ الجلسة
                        </button>
                    </form>
                )}

                {/* Staff Meeting Form */}
                {activeTab === 'meeting' && (
                    <form onSubmit={handleMeetingSubmit} className="space-y-6 animate-fadeIn">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ الاجتماع</label>
                                <input
                                    type="date"
                                    value={meetingForm.date}
                                    onChange={e => setMeetingForm({ ...meetingForm, date: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">المكان</label>
                                <input
                                    type="text"
                                    value={meetingForm.location}
                                    onChange={e => setMeetingForm({ ...meetingForm, location: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">أهداف الاجتماع</label>
                            <textarea
                                value={meetingForm.objectives}
                                onChange={e => setMeetingForm({ ...meetingForm, objectives: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg h-20"
                            />
                        </div>

                        {/* Attendees Section with Signature */}
                        <div className="border-t border-gray-200 pt-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Users size={20} />
                                سجل الحضور
                            </h3>

                            <div className="bg-gray-50 p-4 rounded-lg mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                    <input
                                        type="text"
                                        placeholder="اسم المعلم"
                                        value={currentAttendee.name}
                                        onChange={e => setCurrentAttendee({ ...currentAttendee, name: e.target.value })}
                                        className="p-2 border border-gray-300 rounded-lg"
                                    />
                                    <input
                                        type="text"
                                        placeholder="المبحث / الصف"
                                        value={currentAttendee.subject}
                                        onChange={e => setCurrentAttendee({ ...currentAttendee, subject: e.target.value })}
                                        className="p-2 border border-gray-300 rounded-lg"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowSigPad(!showSigPad)}
                                    className="mb-3 text-accent text-sm flex items-center gap-1 hover:underline"
                                >
                                    <PenTool size={16} />
                                    {showSigPad ? 'إخفاء لوحة التوقيع' : 'اضغط للتوقيع'}
                                </button>

                                {showSigPad && (
                                    <div className="border border-gray-300 bg-white rounded-lg mb-3 overflow-hidden">
                                        <SignatureCanvas
                                            ref={sigPad}
                                            penColor="black"
                                            canvasProps={{ width: 500, height: 150, className: 'sigCanvas w-full' }}
                                        />
                                        <div className="bg-gray-100 px-3 py-1 text-xs text-center text-gray-500">
                                            وقع هنا (يمكن استخدام اللمس)
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={addAttendee}
                                    className="bg-accent text-white px-4 py-2 rounded-lg text-sm hover:bg-accent-hover flex items-center gap-2 transition-colors"
                                >
                                    <Plus size={16} />
                                    إضافة للحضور
                                </button>
                            </div>

                            {/* Attendees List */}
                            <div className="space-y-2">
                                {attendees.map((attendee, index) => (
                                    <div key={index} className="flex items-center justify-between bg-white p-3 border border-gray-200 rounded-lg shadow-sm">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                                                {attendee.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-800">{attendee.name}</p>
                                                <p className="text-xs text-gray-500">{attendee.subject}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            {attendee.signature && (
                                                <img src={attendee.signature} alt="Sig" className="h-8 border border-gray-100 rounded bg-white" />
                                            )}
                                            <button onClick={() => removeAttendee(index)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {attendees.length === 0 && <p className="text-center text-gray-400 py-4">لا يوجد حضور مضاف</p>}
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-accent text-white py-3 rounded-lg hover:bg-accent-hover font-bold shadow-lg shadow-accent/20 transition-all">
                            حفظ محضر الاجتماع
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Groups;
