import { useState, useEffect } from 'react';
import { Plus, Edit, Trash, User, Search, Save, X } from 'lucide-react';
import api from '../api/axios';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        full_name: '',
        role: 'Counselor',
        specialization: '',
        permissions: []
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const { data } = await api.get('/users'); // Assuming /api/users exists and returns list
            setUsers(data.data);
        } catch (error) {
            console.error('Failed to fetch users', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
            try {
                await api.delete(`/users/${id}`);
                setUsers(users.filter(u => u.id !== id));
            } catch (error) {
                alert('فشل الحذف');
            }
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            username: user.username,
            password: '', // Don't show password
            full_name: user.full_name,
            role: user.role,
            specialization: user.specialization || '',
            permissions: user.permissions && typeof user.permissions === 'string'
                ? JSON.parse(user.permissions)
                : (Array.isArray(user.permissions) ? user.permissions : [])
        });
        setShowModal(true);
    };

    const handleAddNew = () => {
        setEditingUser(null);
        setFormData({
            username: '',
            password: '',
            full_name: '',
            role: 'Counselor',
            specialization: '',
            permissions: []
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingUser) {
                // Update
                const payload = { ...formData };
                if (!payload.password) delete payload.password; // Don't send empty password

                const { data } = await api.put(`/users/${editingUser.id}`, payload);
                setUsers(users.map(u => u.id === editingUser.id ? data.data : u));
            } else {
                // Create
                const { data } = await api.post('/users', formData);
                setUsers([...users, data.data]);
            }
            setShowModal(false);
        } catch (error) {
            console.error('Save error', error);
            alert('فشل الحفظ. تأكد من عدم تكرار اسم المستخدم.');
        }
    };

    const filteredUsers = users.filter(user =>
        user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">إدارة المستخدمين</h1>
                <button
                    onClick={handleAddNew}
                    className="bg-accent text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-accent-hover transition-colors"
                >
                    <Plus size={20} />
                    <span>إضافة مستخدم</span>
                </button>
            </div>

            {/* Search */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="بحث عن مستخدم..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                />
                <Search className="absolute right-3 top-3.5 text-gray-400" size={20} />
            </div>

            {/* Users List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-700">الاسم الكامل</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">اسم المستخدم</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">الدور</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">التخصص</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {isLoading ? (
                                <tr><td colSpan="5" className="text-center py-8 text-gray-500">جاري التحميل...</td></tr>
                            ) : filteredUsers.length === 0 ? (
                                <tr><td colSpan="5" className="text-center py-8 text-gray-500">لا يوجد مستخدمين</td></tr>
                            ) : (
                                filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-accent font-bold text-xs">
                                                {user.full_name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-gray-900">{user.full_name}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{user.username}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'Admin' ? 'bg-brand-900 text-white' :
                                                user.role === 'Counselor' ? 'bg-brand-50 text-accent' :
                                                    'bg-gray-100 text-gray-700'
                                                }`}>
                                                {user.role === 'Admin' ? 'مدير نظام' :
                                                    user.role === 'Counselor' ? 'مرشد' : user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">{user.specialization || '-'}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="p-1.5 text-accent hover:bg-brand-50 rounded-lg transition-colors"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash size={18} />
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

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-fadeIn">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-800">
                                {editingUser ? 'تعديل مستخدم' : 'إضافة مستخدم جديد'}
                            </h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded-lg"
                                        disabled={!!editingUser} // Prevent changing username on edit if desired, or allow
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {editingUser ? 'كلمة المرور (اتركها فارغة للإبقاء)' : 'كلمة المرور'}
                                    </label>
                                    <input
                                        required={!editingUser}
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded-lg"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.full_name}
                                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded-lg"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">الدور</label>
                                    <select
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded-lg"
                                    >
                                        <option value="Counselor">مرشد</option>
                                        <option value="Admin">مدير نظام</option>
                                        <option value="Teacher">معلم</option>
                                        <option value="Principal">مدير مدرسة</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">التخصص</label>
                                    <input
                                        type="text"
                                        value={formData.specialization}
                                        onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                                        className="w-full p-2 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div className="pt-4 border-t border-gray-100">
                                    <label className="block text-sm font-medium text-gray-700 mb-3">الصلاحيات (الأقسام المسموح برؤيتها)</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { id: 'activities', label: 'النشاط اليومي' },
                                            { id: 'counseling', label: 'الإرشاد الفردي' },
                                            { id: 'groups', label: 'التوجيه الجمعي' },
                                            { id: 'special_cases', label: 'الحالات الخاصة' },
                                            { id: 'parents', label: 'أولياء الأمور' },
                                            { id: 'reports', label: 'التقارير' }
                                        ].map(perm => (
                                            <label key={perm.id} className="flex items-center gap-2 cursor-pointer p-2 border border-gray-100 rounded-lg hover:bg-gray-50">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.permissions.includes(perm.id)}
                                                    onChange={(e) => {
                                                        const newPerms = e.target.checked
                                                            ? [...formData.permissions, perm.id]
                                                            : formData.permissions.filter(p => p !== perm.id);
                                                        setFormData({ ...formData, permissions: newPerms });
                                                    }}
                                                    className="w-4 h-4 text-accent rounded focus:ring-accent"
                                                />
                                                <span className="text-sm text-gray-700">{perm.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3 bg-gray-50 px-6 py-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover font-medium shadow-lg shadow-accent/20 transition-colors"
                                >
                                    حفظ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageUsers;
