import { useState, useEffect, useRef } from 'react';
import { Save, Calendar, MapPin, FileText, ChevronDown, Filter, PieChart, Download, FileSpreadsheet } from 'lucide-react';
import api from '../api/axios';
import * as XLSX from 'xlsx';
import { showToast } from '../utils/toast';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

const ActivityLog = () => {
    const reportTableRef = useRef(null);
    const [activeTab, setActiveTab] = useState('entry'); // 'entry' or 'reports'
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [reportStartDate, setReportStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [reportEndDate, setReportEndDate] = useState(new Date().toISOString().split('T')[0]);

    // Form State
    const [selectedGrade, setSelectedGrade] = useState('');
    const [selectedSection, setSelectedSection] = useState('');
    const [selectedFacility, setSelectedFacility] = useState('');
    const [details, setDetails] = useState('');
    const [notes, setNotes] = useState('');

    // Data State
    const [logs, setLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isExportingPDF, setIsExportingPDF] = useState(false);

    // Static Data
    const allGrades = [
        { id: '1', name: 'الأول الابتدائي' },
        { id: '2', name: 'الثاني الابتدائي' },
        { id: '3', name: 'الثالث الابتدائي' },
        { id: '4', name: 'الرابع الابتدائي' },
        { id: '5', name: 'الخامس الابتدائي' },
        { id: '6', name: 'السادس الابتدائي' },
        { id: '7', name: 'الأول المتوسط' },
        { id: '8', name: 'الثاني المتوسط' },
        { id: '9', name: 'الثالث المتوسط' },
        { id: '10', name: 'الرابع الإعدادي' },
        { id: '11', name: 'الخامس الإعدادي' },
        { id: '12', name: 'السادس الإعدادي' }
    ];

    const sections = ['أ', 'ب', 'ج', 'د'];

    const facilities = [
        { id: 'Yard', name: 'ساحة الرياضة' },
        { id: 'Mosque', name: 'المصلى' },
        { id: 'Computer Lab', name: 'قاعة الحاسوب' },
        { id: 'Science Lab', name: 'مختبر العلوم' },
        { id: 'Library', name: 'المكتبة' },
        { id: 'Art Room', name: 'غرفة الفنية' }
    ];

    useEffect(() => {
        if (activeTab === 'entry') {
            fetchLogs();
        } else {
            setLogs([]); // Clear logs when switching tabs initially
        }
    }, [date, activeTab]);

    const fetchLogs = async () => {
        setIsLoading(true);
        try {
            let params = {};
            if (activeTab === 'entry') {
                params = { startDate: date, endDate: date };
            } else {
                params = { startDate: reportStartDate, endDate: reportEndDate };
            }

            const { data } = await api.get('/activities', { params });
            setLogs(data.data || []);
        } catch (error) {
            console.error('Fetch error', error);
            setLogs([]);
        } finally {
            setIsLoading(false);
        }
    };

    const exportToExcel = () => {
        if (logs.length === 0) {
            showToast('لا توجد بيانات لتصديرها', 'error');
            return;
        }

        const data = logs.map(log => ({
            'التاريخ': log.date,
            'المكان/الصف': getLocationDisplay(log),
            'تفاصيل النشاط': log.activity_details,
            'ملاحظات': log.notes || '-'
        }));

        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "النشاطات");
        XLSX.writeFile(wb, `Activity_Log_${reportStartDate}_to_${reportEndDate}.xlsx`);
    };

    const exportToPDF = async () => {
        if (logs.length === 0) {
            showToast('لا توجد بيانات لتصديرها', 'error');
            return;
        }

        setIsExportingPDF(true);
        try {
            const htmlContent = `
                <div id="pdf-capture-node" style="padding: 40px; background: white; width: 850px; min-height: 1100px; color: black; font-family: 'Arial', sans-serif;" dir="rtl">
                    <div style="text-align: center; margin-bottom: 40px; border-bottom: 3px solid #6366f1; padding-bottom: 25px;">
                        <h1 style="color: #1e3a8a; margin: 0; font-size: 28px; font-weight: bold;">سجل النشاط اليومي</h1>
                        <p style="color: #64748b; margin: 15px 0 0 0; font-size: 16px;">
                            الفترة من: <span dir="ltr">${reportStartDate}</span> إلى: <span dir="ltr">${reportEndDate}</span>
                        </p>
                    </div>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 20px; table-layout: fixed;">
                        <thead>
                            <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0;">
                                <th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; width: 15%;">التاريخ</th>
                                <th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; width: 20%;">المكان/الصف</th>
                                <th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; width: 40%;">تفاصيل النشاط</th>
                                <th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; width: 25%;">ملاحظات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${logs.map(log => `
                                <tr style="border-bottom: 1px solid #f1f5f9; page-break-inside: avoid;">
                                    <td style="padding: 12px; color: #1e293b; border: 1px solid #e2e8f0; font-size: 14px;">${log.date}</td>
                                    <td style="padding: 12px; border: 1px solid #e2e8f0; font-size: 14px;">
                                        <div style="font-weight: bold; color: #6366f1;">${getLocationDisplay(log)}</div>
                                    </td>
                                    <td style="padding: 12px; color: #334155; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.5; word-wrap: break-word;">${log.activity_details}</td>
                                    <td style="padding: 12px; color: #64748b; border: 1px solid #e2e8f0; font-size: 12px; word-wrap: break-word;">${log.notes || '-'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <div style="margin-top: 60px; text-align: left; color: #94a3b8; font-size: 12px; border-top: 1px solid #f1f5f9; padding-top: 15px;">
                        استخراج آلي - نظام التوجيه الرقمي | ${new Date().toLocaleString('ar-EG')}
                    </div>
                </div>
            `;

            // Create a temporary container for the HTML
            const tempContainer = document.createElement('div');
            tempContainer.innerHTML = htmlContent;

            // Critical for html-to-image: element must be in the document
            tempContainer.style.position = 'absolute';
            tempContainer.style.left = '-9999px';
            tempContainer.style.top = '-9999px';
            document.body.appendChild(tempContainer);

            const element = tempContainer.children[0];

            try {
                // Show loading overlay
                const overlay = document.createElement('div');
                overlay.id = 'pdf-loading-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100vw';
                overlay.style.height = '100vh';
                overlay.style.backgroundColor = 'rgba(255,255,255,0.95)';
                overlay.style.zIndex = '999999';
                overlay.style.display = 'flex';
                overlay.style.flexDirection = 'column';
                overlay.style.alignItems = 'center';
                overlay.style.justifyContent = 'center';
                overlay.innerHTML = '<h2 style="color:#1e3a8a; font-family:sans-serif; font-size: 24px;">جاري تجهيز ملف الـ PDF...</h2><p style="color:#64748b; font-family:sans-serif; margin-top: 10px;">يرجى الانتظار (قد يستغرق بضع ثوانٍ)</p>';
                document.body.appendChild(overlay);

                // Generate Image from HTML (Preserves Arabic text shaping perfectly via SVG)
                const dataUrl = await toPng(element, {
                    quality: 0.98,
                    backgroundColor: 'white',
                    pixelRatio: 2 // High resolution
                });

                // Calculate PDF dimensions
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (element.offsetHeight * pdfWidth) / element.offsetWidth;

                pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save(`Activity_Log_${reportStartDate}.pdf`);

                document.body.removeChild(overlay);
                showToast('تم تصدير PDF بنجاح', 'success');
            } finally {
                document.body.removeChild(tempContainer);
            }

        } catch (error) {
            console.error('PDF Export Detailed Error:', error);
            const overlay = document.getElementById('pdf-loading-overlay');
            if (overlay) document.body.removeChild(overlay);
            showToast(`فشل تصدير PDF: ${error.message || 'خطأ غير معروف'}`, 'error');
        } finally {
            setIsExportingPDF(false);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation: At least a grade or a facility must be selected
        if (!selectedGrade && !selectedFacility) {
            showToast('يرجى اختيار الصف أو المرفق على الأقل', 'error');
            return;
        }
        if (selectedGrade && !selectedSection) {
            showToast('يرجى اختيار الشعبة للصف المختار', 'error');
            return;
        }

        const payload = {
            date,
            type: selectedGrade ? 'Classroom' : 'Facility',
            grade: selectedGrade || null,
            section: selectedSection || null,
            facility_name: selectedFacility || null,
            activity_details: details,
            notes
        };

        try {
            await api.post('/activities', payload);
            showToast('تم الحفظ بنجاح', 'success');
            setLogs([payload, ...logs]); // Optimistic update

            // Reset form
            setDetails('');
            setNotes('');
        } catch (error) {
            console.error('Save error', error);
            showToast('فشل الحفظ', 'error');
        }
    };

    const getLocationDisplay = (log) => {
        let parts = [];

        if (log.grade) {
            const gradeName = allGrades.find(g => g.id == log.grade)?.name || log.grade;
            parts.push(`${gradeName} - ${log.section}`);
        }

        if (log.facility_name) {
            const facilityName = facilities.find(f => f.id === log.facility_name)?.name || log.facility_name;
            parts.push(facilityName);
        }

        return parts.join(' / ') || 'غير محدد';
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header with Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">سجل النشاط اليومي</h1>
                    <p className="text-sm text-gray-500">للعام الدراسي 2025-2026</p>
                </div>

                <div className="flex gap-2 mt-4 md:mt-0 bg-gray-50 p-1 rounded-xl">
                    <button
                        onClick={() => setActiveTab('entry')}
                        className={`px - 6 py - 2 rounded - lg font - medium transition - all ${activeTab === 'entry'
                            ? 'bg-white text-accent shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            } `}
                    >
                        تسجيل نشاط
                    </button>
                    <button
                        onClick={() => setActiveTab('reports')}
                        className={`px - 6 py - 2 rounded - lg font - medium transition - all ${activeTab === 'reports'
                            ? 'bg-white text-accent shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            } `}
                    >
                        التقارير
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            {activeTab === 'entry' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-50">
                                <MapPin className="text-accent" size={24} />
                                <h2 className="text-lg font-bold text-gray-800">مكان النشاط</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* 1. Grade & Section Selection */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-6 bg-accent rounded-full"></div>
                                        <h3 className="font-bold text-gray-700">الصف والشعبة</h3>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="relative">
                                            <select
                                                value={selectedGrade}
                                                onChange={(e) => {
                                                    setSelectedGrade(e.target.value);
                                                    if (!e.target.value) setSelectedSection('');
                                                }}
                                                className="w-full p-3.5 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-brand-100 appearance-none font-medium text-right"
                                            >
                                                <option value="">-- اختر الصف --</option>
                                                {allGrades.map(g => (
                                                    <option key={g.id} value={g.id}>{g.name}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute left-3 top-4 text-gray-400 pointer-events-none" size={18} />
                                        </div>

                                        <div className="grid grid-cols-4 gap-2">
                                            {sections.map(s => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    onClick={() => setSelectedSection(s === selectedSection ? '' : s)}
                                                    className={`py - 3 rounded - xl border font - bold transition - all ${selectedSection === s
                                                        ? 'bg-accent text-white border-accent shadow-md ring-2 ring-brand-100 ring-offset-2'
                                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                                        } ${!selectedGrade ? 'opacity-50 cursor-not-allowed' : ''} `}
                                                    disabled={!selectedGrade}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* 2. Facility Selection */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-1.5 h-6 bg-brand-500 rounded-full"></div>
                                        <h3 className="font-bold text-gray-700">المرفق / الملحق</h3>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        {facilities.map(f => (
                                            <button
                                                key={f.id}
                                                type="button"
                                                onClick={() => setSelectedFacility(selectedFacility === f.id ? '' : f.id)}
                                                className={`p - 3 rounded - xl border text - sm font - bold transition - all text - center ${selectedFacility === f.id
                                                    ? 'bg-brand-50 text-accent border-brand-200 ring-2 ring-brand-100'
                                                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                                    } `}
                                            >
                                                {f.name}
                                            </button>
                                        ))}
                                    </div>
                                    {selectedFacility && (
                                        <button
                                            type="button"
                                            onClick={() => setSelectedFacility('')}
                                            className="text-xs text-red-500 hover:underline mt-1"
                                        >
                                            إلغاء اختيار المرفق
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Details & Notes Split Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                                <div className="flex items-center gap-2 mb-4">
                                    <FileText className="text-brand-600" size={20} />
                                    <h3 className="font-bold text-gray-800">تفاصيل النشاط</h3>
                                </div>
                                <textarea
                                    value={details}
                                    onChange={(e) => setDetails(e.target.value)}
                                    className="w-full flex-1 p-4 bg-gray-50 border-none rounded-xl resize-none focus:ring-2 focus:ring-brand-100 outline-none min-h-[150px]"
                                    placeholder="اكتب ما تم إنجازه..."
                                />
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                                <div className="flex items-center gap-2 mb-4">
                                    <Filter className="text-brand-500" size={20} />
                                    <h3 className="font-bold text-gray-800">ملاحظات</h3>
                                </div>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="w-full flex-1 p-4 bg-gray-50 border-none rounded-xl resize-none focus:ring-2 focus:ring-brand-100 outline-none min-h-[150px]"
                                    placeholder="ملاحظات إضافية..."
                                />
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <button
                                onClick={handleSubmit}
                                className="bg-gradient-to-r from-accent to-brand-700 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-accent/20 transition-all flex items-center gap-2"
                            >
                                <Save size={20} />
                                <span>حفظ السجل</span>
                            </button>
                        </div>
                    </div>

                    {/* Left Column: Today's Summary & Date */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <label className="block text-sm font-medium text-gray-500 mb-2">تاريخ اليوم</label>
                            <div className="flex items-center gap-3 bg-brand-50 p-3 rounded-xl border border-brand-100">
                                <Calendar className="text-accent" size={24} />
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="bg-transparent border-none outline-none font-bold text-gray-800 w-full"
                                />
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                                <h3 className="font-bold text-gray-800 text-sm">نشاطات اليوم المسجلة</h3>
                            </div>
                            <div className="max-h-[500px] overflow-y-auto p-4 space-y-3">
                                {logs.length === 0 ? (
                                    <p className="text-center text-gray-400 text-sm py-8">لا توجد نشاطات بعد</p>
                                ) : (
                                    logs.map((log, idx) => (
                                        <div key={idx} className="p-3 rounded-xl border border-gray-100 hover:border-blue-100 hover:bg-blue-50/30 transition-colors group">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`text - xs font - bold px - 2 py - 1 rounded - md ${log.type === 'Facility' ? 'bg-brand-100 text-brand-800' : 'bg-brand-50 text-accent'
                                                    } `}>
                                                    {getLocationDisplay(log)}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-700 line-clamp-2 mb-2">{log.activity_details}</p>
                                            {log.notes && (
                                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg">
                                                    {log.notes}
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* REPORTS TAB */
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[600px]">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-brand-50 rounded-xl text-accent">
                                <PieChart size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">تقارير النشاط اليومي</h2>
                                <p className="text-sm text-gray-500">استعراض وتصدير سِجل العمليات</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-2 print:hidden">
                            <button
                                onClick={exportToExcel}
                                disabled={logs.length === 0}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <FileSpreadsheet size={18} />
                                <span>تحميل Excel</span>
                            </button>
                            <button
                                onClick={exportToPDF}
                                disabled={logs.length === 0 || isExportingPDF}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <FileText size={18} />
                                <span>{isExportingPDF ? 'جاري التحضير...' : 'تحميل PDF'}</span>
                            </button>
                            <button
                                onClick={() => window.print()}
                                disabled={logs.length === 0}
                                className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <FileText size={18} />
                                <span>طباعة</span>
                            </button>
                        </div>
                    </div>

                    {/* Filter Controls (Hidden when printing) */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8 print:hidden">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                fetchLogs();
                            }}
                            className="flex flex-col md:flex-row items-end gap-4"
                        >
                            <div className="flex-1 w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-2">من تاريخ</label>
                                <input
                                    type="date"
                                    required
                                    value={reportStartDate}
                                    onChange={(e) => setReportStartDate(e.target.value)}
                                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-100 outline-none"
                                />
                            </div>
                            <div className="flex-1 w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-2">إلى تاريخ</label>
                                <input
                                    type="date"
                                    required
                                    value={reportEndDate}
                                    onChange={(e) => setReportEndDate(e.target.value)}
                                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-100 outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full md:w-auto px-6 py-2.5 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover disabled:opacity-70 transition-colors flex items-center justify-center gap-2"
                            >
                                {isLoading ? 'جاري البحث...' : 'عـرض التقرير'}
                            </button>
                        </form>
                    </div>

                    {/* Report Table */}
                    <div className="overflow-x-auto" ref={reportTableRef}>
                        <table className="w-full text-right border-collapse bg-white">
                            <thead>
                                <tr className="bg-gray-50 border-y border-gray-200 text-gray-600 text-sm">
                                    <th className="py-3 px-4 font-semibold">التاريخ</th>
                                    <th className="py-3 px-4 font-semibold">المكان / الصف</th>
                                    <th className="py-3 px-4 font-semibold">تفاصيل النشاط</th>
                                    <th className="py-3 px-4 font-semibold">ملاحظات</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {logs.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-8 text-center text-gray-400">
                                            {isLoading ? 'جاري تحميل البيانات...' : 'لا توجد بيانات للعرض. يرجى اختيار نطاق تاريخ وضغط "عرض التقرير".'}
                                        </td>
                                    </tr>
                                ) : (
                                    logs.map((log, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-3 px-4 text-gray-900 font-medium whitespace-nowrap">{log.date}</td>
                                            <td className="py-3 px-4 text-gray-600">
                                                <span className={`inline - block px - 2 py - 1 rounded text - xs font - bold ${log.type === 'Facility' ? 'bg-brand-100 text-brand-800' : 'bg-brand-50 text-accent'
                                                    } `}>
                                                    {getLocationDisplay(log)}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-gray-800">{log.activity_details}</td>
                                            <td className="py-3 px-4 text-gray-500 text-sm">{log.notes || '-'}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Print Only Footer */}
                    <div className="hidden print:block mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
                        <p>تم استخراج هذا التقرير من نظام التوجيه الرقمي في {new Date().toLocaleDateString('ar-EG')}</p>
                    </div>

                    <style>{`
        @media print {
            body * {
                visibility: hidden;
            }
            .bg-white.rounded-2xl.shadow-sm.border.border-gray-100.p-6.min-h-\\[600px\\],
            .bg-white.rounded-2xl.shadow-sm.border.border-gray-100.p-6.min-h-\\[600px\\] * {
                visibility: visible;
            }
            .bg-white.rounded-2xl.shadow-sm.border.border-gray-100.p-6.min-h-\\[600px\\] {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                box-shadow: none;
                border: none;
            }
            .print\\:hidden {
                display: none !important;
            }
            .hidden.print\\:block {
                display: block !important;
            }
        }
`}</style>
                </div>
            )}
        </div>
    );
};

export default ActivityLog;
