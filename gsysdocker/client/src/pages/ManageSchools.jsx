import { useState, useEffect } from 'react';
import { School, Users, Plus, X, Search, Edit2, Trash2, Building2, FlaskConical, Home } from 'lucide-react';
import api from '../api/axios';

const EDUCATION_STAGES = [
    {
        stage: "المرحلة الابتدائية",
        grades: ["الصف الأول", "الصف الثاني", "الصف الثالث", "الصف الرابع", "الصف الخامس", "الصف السادس"]
    },
    {
        stage: "المرحلة المتوسطة",
        grades: ["الصف الأول المتوسط", "الصف الثاني المتوسط", "الصف الثالث المتوسط"]
    },
    {
        stage: "المرحلة الإعدادية",
        grades: ["الصف الرابع الإعدادي", "الصف الخامس الإعدادي", "الصف السادس الإعدادي"]
    }
];

const SECTIONS = ["أ", "ب", "ج", "د"];

const FACILITY_TYPES = [
    { type: "classroom", name: "قاعة دراسية", icon: Building2 },
    { type: "lab", name: "مختبر", icon: FlaskConical },
    { type: "hall", name: "قاعة", icon: Home }
];

const ManageSchools = () => {
    const [schools, setSchools] = useState([]);
    const [selectedSchool, setSelectedSchool] = useState(null);
    const [students, setStudents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Modals
    const [showSchoolModal, setShowSchoolModal] = useState(false);
    const [showStudentModal, setShowStudentModal] = useState(false);
    const [editingSchool, setEditingSchool] = useState(null);
    const [editingStudent, setEditingStudent] = useState(null);

    // Filters
    const [gradeFilter, setGradeFilter] = useState('');
    const [sectionFilter, setSectionFilter] = useState('');

    // Form data
    const [schoolForm, setSchoolForm] = useState({
        name: '',
        address: '',
        grades: [],
        sections: SECTIONS,
        facilities: []
    });

    const [studentForm, setStudentForm] = useState({
        name: '',
        grade: '',
        section: '',
        gender: 'Male',
        dob: '',
        parent_name: '',
        parent_phone: ''
    });

    useEffect(() => {
        fetchSchools();
    }, []);

    useEffect(() => {
        if (selectedSchool) {
            fetchSchoolStudents(selectedSchool.id);
        }
    }, [selectedSchool, gradeFilter, sectionFilter]);

    const fetchSchools = async () => {
        try {
            setIsLoading(true);
            const { data } = await api.get('/schools');
            setSchools(data.data);
        } catch (error) {
            console.error('Failed to fetch schools', error);
            alert('فشل تحميل المدارس');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchSchoolStudents = async (schoolId) => {
        try {
            const params = {};
            if (gradeFilter) params.grade = gradeFilter;
            if (sectionFilter) params.section = sectionFilter;

            const { data } = await api.get(`/schools/${schoolId}/students`, { params });
            setStudents(data.data);
        } catch (error) {
            console.error('Failed to fetch students', error);
        }
    };

    const handleAddSchool = () => {
        setEditingSchool(null);
        setSchoolForm({
            name: '',
            address: '',
            grades: [],
            sections: SECTIONS,
            facilities: []
        });
        setShowSchoolModal(true);
    };

    const handleEditSchool = (school) => {
        setEditingSchool(school);
        setSchoolForm({
            name: school.name,
            address: school.address,
            grades: school.grades || [],
            sections: school.sections || SECTIONS,
            facilities: school.facilities || []
        });
        setShowSchoolModal(true);
    };

    const handleSaveSchool = async () => {
        try {
            if (!schoolForm.name) {
                alert('الرجاء إدخال اسم المدرسة');
                return;
            }

            if (editingSchool) {
                await api.put(`/schools/${editingSchool.id}`, schoolForm);
            } else {
                await api.post('/schools', schoolForm);
            }

            setShowSchoolModal(false);
            fetchSchools();
        } catch (error) {
            console.error('Failed to save school', error);
            alert('فشل حفظ المدرسة');
        }
    };

    const handleDeleteSchool = async (schoolId) => {
        if (window.confirm('هل أنت متأكد من حذف هذه المدرسة؟ سيتم حذف جميع الطلاب المرتبطين بها.')) {
            try {
                await api.delete(`/schools/${schoolId}`);
                fetchSchools();
                if (selectedSchool?.id === schoolId) {
                    setSelectedSchool(null);
                }
            } catch (error) {
                console.error('Failed to delete school', error);
                alert(error.response?.data?.message || 'فشل حذف المدرسة');
            }
        }
    };

    const handleAddStudent = () => {
        setEditingStudent(null);
        setStudentForm({
            name: '',
            grade: '',
            section: '',
            gender: 'Male',
            dob: '',
            parent_name: '',
            parent_phone: ''
        });
        setShowStudentModal(true);
    };

    const handleEditStudent = (student) => {
        setEditingStudent(student);
        setStudentForm({
            name: student.name,
            grade: student.grade,
            section: student.section,
            gender: student.gender,
            dob: student.dob || '',
            parent_name: student.parent_name || '',
            parent_phone: student.parent_phone || ''
        });
        setShowStudentModal(true);
    };

    const handleSaveStudent = async () => {
        try {
            if (!studentForm.name || !studentForm.grade || !studentForm.section) {
                alert('الرجاء إدخال جميع الحقول المطلوبة');
                return;
            }

            if (editingStudent) {
                await api.put(`/schools/students/${editingStudent.id}`, studentForm);
            } else {
                await api.post(`/schools/${selectedSchool.id}/students`, {
                    ...studentForm,
                    school_id: selectedSchool.id
                });
            }

            setShowStudentModal(false);
            fetchSchoolStudents(selectedSchool.id);
        } catch (error) {
            console.error('Failed to save student', error);
            alert('فشل حفظ الطالب');
        }
    };

    const handleDeleteStudent = async (studentId) => {
        if (window.confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
            try {
                await api.delete(`/schools/students/${studentId}`);
                fetchSchoolStudents(selectedSchool.id);
            } catch (error) {
                console.error('Failed to delete student', error);
                alert('فشل حذف الطالب');
            }
        }
    };

    const toggleGrade = (stageIndex, grade) => {
        const newGrades = [...schoolForm.grades];
        const gradeIndex = newGrades.findIndex(g => g.stage === EDUCATION_STAGES[stageIndex].stage);

        if (gradeIndex >= 0) {
            const grades = newGrades[gradeIndex].grades;
            const idx = grades.indexOf(grade);
            if (idx >= 0) {
                grades.splice(idx, 1);
                if (grades.length === 0) {
                    newGrades.splice(gradeIndex, 1);
                }
            } else {
                grades.push(grade);
            }
        } else {
            newGrades.push({
                stage: EDUCATION_STAGES[stageIndex].stage,
                grades: [grade]
            });
        }

        setSchoolForm({ ...schoolForm, grades: newGrades });
    };

    const isGradeSelected = (stageIndex, grade) => {
        const stageGrades = schoolForm.grades.find(g => g.stage === EDUCATION_STAGES[stageIndex].stage);
        return stageGrades?.grades.includes(grade) || false;
    };

    const addFacility = () => {
        setSchoolForm({
            ...schoolForm,
            facilities: [...schoolForm.facilities, { type: 'classroom', name: 'قاعة دراسية', count: 1 }]
        });
    };

    const updateFacility = (index, field, value) => {
        const newFacilities = [...schoolForm.facilities];
        newFacilities[index][field] = value;
        if (field === 'type') {
            const facilityType = FACILITY_TYPES.find(f => f.type === value);
            newFacilities[index].name = facilityType.name;
        }
        setSchoolForm({ ...schoolForm, facilities: newFacilities });
    };

    const removeFacility = (index) => {
        const newFacilities = schoolForm.facilities.filter((_, i) => i !== index);
        setSchoolForm({ ...schoolForm, facilities: newFacilities });
    };

    // Get all available grades from selected school, or all grades if none configured
    const availableGrades = selectedSchool?.grades?.length > 0
        ? selectedSchool.grades.flatMap(stage => stage.grades)
        : EDUCATION_STAGES.flatMap(stage => stage.grades);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">إدارة المدارس</h1>
                <button
                    onClick={handleAddSchool}
                    className="bg-accent text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-hover transition-colors"
                >
                    <Plus size={20} />
                    <span>إضافة مدرسة</span>
                </button>
            </div>

            {isLoading ? (
                <div className="text-center py-12 text-gray-500">جاري التحميل...</div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Schools Grid */}
                    <div className="lg:col-span-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {schools.map(school => (
                                <div
                                    key={school.id}
                                    className={`bg-white rounded-xl shadow-sm border-2 p-4 cursor-pointer transition-all ${selectedSchool?.id === school.id
                                        ? 'border-accent shadow-md'
                                        : 'border-gray-100 hover:border-gray-300'
                                        }`}
                                    onClick={() => setSelectedSchool(school)}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <School className="text-accent" size={24} />
                                        <div className="flex gap-1">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEditSchool(school);
                                                }}
                                                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteSchool(school.id);
                                                }}
                                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1">{school.name}</h3>
                                    <p className="text-sm text-gray-500 mb-2">{school.address}</p>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Users size={16} />
                                        <span>{school.studentCount} طالب</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* School Details & Students */}
                    {selectedSchool && (
                        <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">{selectedSchool.name}</h2>
                                    <p className="text-sm text-gray-500">{selectedSchool.address}</p>
                                </div>
                                <button
                                    onClick={handleAddStudent}
                                    className="bg-accent text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-hover transition-colors"
                                >
                                    <Plus size={20} />
                                    <span>إضافة طالب</span>
                                </button>
                            </div>

                            {/* Filters */}
                            <div className="flex gap-4 mb-4">
                                <select
                                    value={gradeFilter}
                                    onChange={(e) => setGradeFilter(e.target.value)}
                                    className="px-4 py-2 border border-gray-200 rounded-lg"
                                >
                                    <option value="">جميع الصفوف</option>
                                    {availableGrades.map(grade => (
                                        <option key={grade} value={grade}>{grade}</option>
                                    ))}
                                </select>
                                <select
                                    value={sectionFilter}
                                    onChange={(e) => setSectionFilter(e.target.value)}
                                    className="px-4 py-2 border border-gray-200 rounded-lg"
                                >
                                    <option value="">جميع الشعب</option>
                                    {SECTIONS.map(section => (
                                        <option key={section} value={section}>{section}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Students Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-right">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold text-gray-700">الاسم</th>
                                            <th className="px-4 py-3 font-semibold text-gray-700">الصف</th>
                                            <th className="px-4 py-3 font-semibold text-gray-700">الشعبة</th>
                                            <th className="px-4 py-3 font-semibold text-gray-700">الجنس</th>
                                            <th className="px-4 py-3 font-semibold text-gray-700">ولي الأمر</th>
                                            <th className="px-4 py-3 font-semibold text-gray-700">إجراءات</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {students.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="text-center py-8 text-gray-500">
                                                    لا يوجد طلاب
                                                </td>
                                            </tr>
                                        ) : (
                                            students.map(student => (
                                                <tr key={student.id} className="hover:bg-gray-50/50">
                                                    <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                                                    <td className="px-4 py-3 text-gray-600">{student.grade}</td>
                                                    <td className="px-4 py-3 text-gray-600">{student.section}</td>
                                                    <td className="px-4 py-3 text-gray-600">{student.gender === 'Male' ? 'ذكر' : 'أنثى'}</td>
                                                    <td className="px-4 py-3 text-gray-600">{student.parent_name || '-'}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => handleEditStudent(student)}
                                                                className="p-1.5 text-accent hover:bg-brand-50 rounded-lg transition-colors"
                                                            >
                                                                <Edit2 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteStudent(student.id)}
                                                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* School Modal */}
            {showSchoolModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0">
                            <h3 className="font-bold text-lg text-gray-800">
                                {editingSchool ? 'تعديل مدرسة' : 'إضافة مدرسة جديدة'}
                            </h3>
                            <button onClick={() => setShowSchoolModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Basic Info */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">اسم المدرسة *</label>
                                    <input
                                        type="text"
                                        value={schoolForm.name}
                                        onChange={(e) => setSchoolForm({ ...schoolForm, name: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                        placeholder="مدرسة النور الابتدائية"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                                    <input
                                        type="text"
                                        value={schoolForm.address}
                                        onChange={(e) => setSchoolForm({ ...schoolForm, address: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                        placeholder="بغداد - الكرادة"
                                    />
                                </div>
                            </div>

                            {/* Grades */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">الصفوف الدراسية</label>
                                <div className="space-y-4">
                                    {EDUCATION_STAGES.map((stage, stageIndex) => (
                                        <div key={stage.stage} className="border border-gray-200 rounded-lg p-4">
                                            <h4 className="font-semibold text-gray-800 mb-3">{stage.stage}</h4>
                                            <div className="grid grid-cols-3 gap-2">
                                                {stage.grades.map(grade => (
                                                    <label key={grade} className="flex items-center gap-2 cursor-pointer p-2 border border-gray-100 rounded hover:bg-gray-50">
                                                        <input
                                                            type="checkbox"
                                                            checked={isGradeSelected(stageIndex, grade)}
                                                            onChange={() => toggleGrade(stageIndex, grade)}
                                                            className="w-4 h-4 text-accent rounded"
                                                        />
                                                        <span className="text-sm text-gray-700">{grade}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Facilities */}
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <label className="block text-sm font-medium text-gray-700">المرافق</label>
                                    <button
                                        onClick={addFacility}
                                        className="text-accent hover:text-accent-hover text-sm flex items-center gap-1"
                                    >
                                        <Plus size={16} />
                                        <span>إضافة مرفق</span>
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {schoolForm.facilities.map((facility, index) => (
                                        <div key={index} className="flex gap-2 items-center">
                                            <select
                                                value={facility.type}
                                                onChange={(e) => updateFacility(index, 'type', e.target.value)}
                                                className="px-3 py-2 border border-gray-200 rounded-lg"
                                            >
                                                {FACILITY_TYPES.map(ft => (
                                                    <option key={ft.type} value={ft.type}>{ft.name}</option>
                                                ))}
                                            </select>
                                            <input
                                                type="number"
                                                min="1"
                                                value={facility.count}
                                                onChange={(e) => updateFacility(index, 'count', parseInt(e.target.value))}
                                                className="w-24 px-3 py-2 border border-gray-200 rounded-lg"
                                            />
                                            <button
                                                onClick={() => removeFacility(index)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                            <button
                                onClick={() => setShowSchoolModal(false)}
                                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                            >
                                إلغاء
                            </button>
                            <button
                                onClick={handleSaveSchool}
                                className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
                            >
                                حفظ
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Student Modal */}
            {showStudentModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-800">
                                {editingStudent ? 'تعديل طالب' : 'إضافة طالب جديد'}
                            </h3>
                            <button onClick={() => setShowStudentModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">الاسم *</label>
                                    <input
                                        type="text"
                                        value={studentForm.name}
                                        onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">الجنس *</label>
                                    <select
                                        value={studentForm.gender}
                                        onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    >
                                        <option value="Male">ذكر</option>
                                        <option value="Female">أنثى</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">الصف *</label>
                                    <select
                                        value={studentForm.grade}
                                        onChange={(e) => setStudentForm({ ...studentForm, grade: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    >
                                        <option value="">اختر الصف</option>
                                        {availableGrades.map(grade => (
                                            <option key={grade} value={grade}>{grade}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">الشعبة *</label>
                                    <select
                                        value={studentForm.section}
                                        onChange={(e) => setStudentForm({ ...studentForm, section: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    >
                                        <option value="">اختر الشعبة</option>
                                        {SECTIONS.map(section => (
                                            <option key={section} value={section}>{section}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">اسم ولي الأمر</label>
                                    <input
                                        type="text"
                                        value={studentForm.parent_name}
                                        onChange={(e) => setStudentForm({ ...studentForm, parent_name: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">هاتف ولي الأمر</label>
                                    <input
                                        type="tel"
                                        value={studentForm.parent_phone}
                                        onChange={(e) => setStudentForm({ ...studentForm, parent_phone: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الميلاد</label>
                                <input
                                    type="date"
                                    value={studentForm.dob}
                                    onChange={(e) => setStudentForm({ ...studentForm, dob: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg"
                                />
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
                            <button
                                onClick={() => setShowStudentModal(false)}
                                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                            >
                                إلغاء
                            </button>
                            <button
                                onClick={handleSaveStudent}
                                className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
                            >
                                حفظ
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageSchools;
