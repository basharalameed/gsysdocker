import { useState } from 'react';
import { FileSpreadsheet, Download, Users, FileText, Calendar, MessageSquare, ClipboardList, FileBox } from 'lucide-react';
import * as XLSX from 'xlsx';
import api from '../api/axios';
import { showToast } from '../utils/toast';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

const Reports = () => {
    const [loading, setLoading] = useState(false);

    const fetchData = async (type) => {
        let rawData = [];
        let columns = [];
        let fileName = "";

        switch (type) {
            case 'students': {
                const resStudents = await api.get('/dashboard/students');
                rawData = resStudents.data.data || [];
                columns = [
                    { header: 'الاسم', dataKey: 'name' },
                    { header: 'الصف', dataKey: 'grade' },
                    { header: 'الشعبة', dataKey: 'section' },
                    { header: 'ولي الأمر', dataKey: 'parent_name' },
                    { header: 'الهاتف', dataKey: 'parent_phone' }
                ];
                fileName = 'Students_Record';
                break;
            }
            case 'activities': {
                const resActivities = await api.get('/activities');
                rawData = resActivities.data.data || [];
                columns = [
                    { header: 'التاريخ', dataKey: 'date' },
                    { header: 'النوع', dataKey: 'type' },
                    { header: 'المكان', dataKey: 'facility_name' },
                    { header: 'الصف', dataKey: 'grade' },
                    { header: 'التفاصيل', dataKey: 'activity_details' }
                ];
                fileName = 'Activities_Record';
                break;
            }
            case 'special_cases': {
                const resCases = await api.get('/special-cases');
                rawData = (resCases.data.data || []).map(c => ({ ...c, student_name: c.Student?.name }));
                columns = [
                    { header: 'النوع', dataKey: 'case_type' },
                    { header: 'الطالب', dataKey: 'student_name' },
                    { header: 'الإجراءات', dataKey: 'procedures_taken' }
                ];
                fileName = 'Special_Cases';
                break;
            }
            case 'sessions': {
                const resSessions = await api.get('/counseling/sessions');
                rawData = (resSessions.data.data || []).map(s => ({ ...s, student_name: s.Student?.name }));
                columns = [
                    { header: 'التاريخ', dataKey: 'date' },
                    { header: 'الطالب', dataKey: 'student_name' },
                    { header: 'المشكلة', dataKey: 'problem_type' },
                    { header: 'الإجراءات', dataKey: 'actions_taken' }
                ];
                fileName = 'Counseling_Sessions';
                break;
            }
            case 'parents': {
                const resParents = await api.get('/parents');
                rawData = (resParents.data.data || []).map(p => ({ ...p, student_name: p.Student?.name }));
                columns = [
                    { header: 'التاريخ', dataKey: 'date' },
                    { header: 'الطالب', dataKey: 'student_name' },
                    { header: 'النوع', dataKey: 'interview_type' },
                    { header: 'الموضوع', dataKey: 'topic' }
                ];
                fileName = 'Parents_Communication';
                break;
            }
            case 'groups': {
                const resGroups = await api.get('/groups/sessions');
                rawData = resGroups.data.data || [];
                columns = [
                    { header: 'الموضوع', dataKey: 'topic' },
                    { header: 'الفئة', dataKey: 'target_category' },
                    { header: 'المشاركين', dataKey: 'participants_count' }
                ];
                fileName = 'Group_Counseling';
                break;
            }
        }
        return { rawData, columns, fileName };
    };

    const exportToExcel = async (type) => {
        setLoading(true);
        try {
            const { rawData, columns, fileName } = await fetchData(type);
            if (rawData.length === 0) {
                showToast('لا توجد بيانات لتصديرها', 'error');
                return;
            }

            const data = rawData.map(item => {
                let row = {};
                columns.forEach(col => {
                    row[col.header] = item[col.dataKey];
                });
                return row;
            });

            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Report");
            XLSX.writeFile(wb, `${fileName}.xlsx`);
        } catch (error) {
            console.error('Export Failed', error);
            showToast('فشل تصدير التقرير', 'error');
        } finally {
            setLoading(false);
        }
    };

    const exportToPDF = async (type) => {
        setLoading(true);
        try {
            const { rawData, columns, fileName } = await fetchData(type);
            if (rawData.length === 0) {
                showToast('لا توجد بيانات لتصديرها', 'error');
                return;
            }

            const htmlContent = `
                <div id="report-cap-node" style="padding: 40px; background: white; width: 850px; min-height: 1100px; color: black; font-family: 'Arial', sans-serif;" dir="rtl">
                    <div style="text-align: center; margin-bottom: 40px; border-bottom: 3px solid #6366f1; padding-bottom: 25px;">
                        <h1 style="color: #1e3a8a; margin: 0; font-size: 28px; font-weight: bold;">نظام التوجيه التربوي الرقمي</h1>
                        <h2 style="color: #64748b; margin: 15px 0 0 0; font-size: 18px;">${fileName.replace(/_/g, ' ')}</h2>
                    </div>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                        <thead>
                            <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0;">
                                ${columns.map(col => `<th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; font-size: 14px;">${col.header}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${rawData.map(item => `
                                <tr style="border-bottom: 1px solid #f1f5f9; page-break-inside: avoid;">
                                    ${columns.map(col => `<td style="padding: 12px; color: #1e293b; border: 1px solid #e2e8f0; font-size: 14px;">${item[col.dataKey] || '-'}</td>`).join('')}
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
                overlay.id = 'pdf-loading-overlay2';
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
                pdf.save(`${fileName}.pdf`);

                document.body.removeChild(overlay);
                showToast('تم تصدير PDF بنجاح', 'success');
            } finally {
                document.body.removeChild(tempContainer);
            }

        } catch (error) {
            console.error('PDF Export Detailed Error:', error);
            const overlay = document.getElementById('pdf-loading-overlay2');
            if (overlay) document.body.removeChild(overlay);
            showToast(`فشل تصدير PDF: ${error.message || 'خطأ غير معروف'}`, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
                <FileSpreadsheet className="text-accent" size={32} />
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">التقارير والإحصاءات</h1>
                    <p className="text-gray-500">تصدير بيانات النظام إلى ملفات Excel</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ReportCard
                    title="سجل الطلاب الشامل"
                    desc="تصدير قائمة بجميع الطلاب وبياناتهم الأساسية."
                    icon={Users}
                    color="bg-brand-50 text-accent"
                    onExcel={() => exportToExcel('students')}
                    onPDF={() => exportToPDF('students')}
                    loading={loading}
                />
                <ReportCard
                    title="النشاط اليومي"
                    desc="تقرير بالأنشطة الصفية واللاصفي واستخدام المرافق."
                    icon={ClipboardList}
                    color="bg-brand-100 text-brand-900"
                    onExcel={() => exportToExcel('activities')}
                    onPDF={() => exportToPDF('activities')}
                    loading={loading}
                />
                <ReportCard
                    title="التوجيه الجمعي"
                    desc="تقرير بورش العمل وحصص التوجيه والمحاضرات."
                    icon={MessageSquare}
                    color="bg-brand-50 text-accent"
                    onExcel={() => exportToExcel('groups')}
                    onPDF={() => exportToPDF('groups')}
                    loading={loading}
                />
                <ReportCard
                    title="سجل الحالات الخاصة"
                    desc="ملفات الحالات الفردية (موهوبين، تأخر، غياب...)"
                    icon={FileText}
                    color="bg-brand-100 text-brand-900"
                    onExcel={() => exportToExcel('special_cases')}
                    onPDF={() => exportToPDF('special_cases')}
                    loading={loading}
                />
                <ReportCard
                    title="سجل الإرشاد الفردي"
                    desc="جلسات الإرشاد الفردي والعمليات المنجزة."
                    icon={Calendar}
                    color="bg-brand-50 text-accent"
                    onExcel={() => exportToExcel('sessions')}
                    onPDF={() => exportToPDF('sessions')}
                    loading={loading}
                />
                <ReportCard
                    title="سجل التواصل"
                    desc="المقابلات والاتصالات مع أولياء الأمور."
                    icon={Users}
                    color="bg-brand-100 text-brand-900"
                    onExcel={() => exportToExcel('parents')}
                    onPDF={() => exportToPDF('parents')}
                    loading={loading}
                />
            </div>
        </div>
    );
};

const ReportCard = ({ title, desc, icon: Icon, color, onExcel, onPDF, loading }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full">
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-4`}>
            <Icon size={24} />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm mb-6 flex-1 leading-relaxed">{desc}</p>
        <div className="flex flex-col gap-2 mt-auto">
            <button
                onClick={onExcel}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-sm font-medium"
            >
                <FileSpreadsheet size={16} />
                {loading ? 'جاري التحضير...' : 'تحميل Excel'}
            </button>
            <button
                onClick={onPDF}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-sm font-medium"
            >
                <FileText size={16} />
                {loading ? 'جاري التحضير...' : 'تحميل PDF'}
            </button>
        </div>
    </div>
);

export default Reports;
