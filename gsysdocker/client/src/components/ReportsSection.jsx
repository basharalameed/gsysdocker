import { useState } from 'react';
import { FileSpreadsheet, Download, Users, FileText, Calendar, MessageSquare, ClipboardList } from 'lucide-react';
import * as XLSX from 'xlsx';
import api from '../api/axios';
import { showToast } from '../utils/toast';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

const ReportsSection = () => {
    const [loading, setLoading] = useState(false);

    const getReportData = async (type) => {
        let data = [];
        let fileName = `Report_${type}_${new Date().toISOString().split('T')[0]}`;
        let title = '';

        switch (type) {
            case 'students': {
                const resStudents = await api.get('/dashboard/students');
                data = resStudents.data.data.map(s => ({
                    'ID': s.id,
                    'الاسم': s.name,
                    'الصف': s.grade,
                    'الشعبة': s.section,
                    'ولي الأمر': s.parent_name,
                    'الهاتف': s.parent_phone,
                    'الجنس': s.gender
                }));
                fileName = 'Students_Record';
                title = 'سجل الطلاب الشامل';
                break;
            }
            case 'special_cases': {
                const resCases = await api.get('/special-cases');
                data = resCases.data.data.map(c => ({
                    'ID': c.id,
                    'النوع': c.case_type,
                    'الطالب': c.Student?.name,
                    'الإجراءات': c.procedures_taken,
                    'التفاصيل': JSON.stringify(c.details)
                }));
                fileName = 'Special_Cases';
                title = 'سجل الحالات الخاصة';
                break;
            }
            case 'sessions': {
                const resSessions = await api.get('/counseling/sessions');
                data = resSessions.data.data.map(s => ({
                    'التاريخ': s.date,
                    'الطالب': s.Student?.name,
                    'الصف': s.Student?.grade,
                    'النوع': s.referral_source,
                    'المشكلة': s.problem_type,
                    'الإجراءات': s.actions_taken
                }));
                fileName = 'Counseling_Record';
                title = 'سجل الإرشاد الفردي';
                break;
            }
            case 'parents': {
                const resParents = await api.get('/parents');
                data = resParents.data.data.map(p => ({
                    'التاريخ': p.date,
                    'الطالب': p.Student?.name,
                    'النوع': p.interview_type,
                    'الفئة': p.category,
                    'الموضوع': p.topic,
                    'النتائج': p.outcomes
                }));
                fileName = 'Parents_Communication';
                title = 'سجل التواصل مع أولياء الأمور';
                break;
            }
            case 'activities': {
                const resActivities = await api.get('/activities');
                data = resActivities.data.data.map(a => ({
                    'التاريخ': a.date,
                    'النوع': a.type,
                    'المكان': a.facility_name,
                    'الصف': a.grade,
                    'الشعبة': a.section,
                    'التفاصيل': a.activity_details
                }));
                fileName = 'Activities_Record';
                title = 'النشاط اليومي';
                break;
            }
            case 'groups': {
                const resGroups = await api.get('/groups/sessions');
                data = resGroups.data.data.map(g => ({
                    'الموضوع': g.topic,
                    'المستهدف': g.target_category,
                    'الأهداف': g.objectives,
                    'الإجراءات': g.procedures,
                    'التقييم': g.evaluation,
                    'عدد المشاركين': g.participants_count
                }));
                fileName = 'Group_Counseling';
                title = 'التوجيه الجمعي';
                break;
            }
        }
        return { data, fileName, title };
    };

    const exportToExcel = async (type) => {
        setLoading(true);
        try {
            const { data, fileName } = await getReportData(type);

            if (data.length === 0) {
                showToast('لا توجد بيانات لتصديرها', 'error');
                return;
            }

            const ws = XLSX.utils.json_to_sheet(data);
            const wscols = Object.keys(data[0]).map(() => ({ wch: 20 }));
            ws['!cols'] = wscols;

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
            const { data, fileName, title } = await getReportData(type);
            if (data.length === 0) {
                showToast('لا توجد بيانات لتصديرها', 'error');
                return;
            }

            const columns = Object.keys(data[0]);

            const htmlContent = `
                <div id="report-cap-node" style="padding: 40px; background: white; width: 850px; min-height: 1100px; color: black; font-family: 'Arial', sans-serif;" dir="rtl">
                    <div style="text-align: center; margin-bottom: 40px; border-bottom: 3px solid #6366f1; padding-bottom: 25px;">
                        <h1 style="color: #1e3a8a; margin: 0; font-size: 28px; font-weight: bold;">نظام التوجيه التربوي الرقمي</h1>
                        <h2 style="color: #64748b; margin: 15px 0 0 0; font-size: 18px;">${title}</h2>
                    </div>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                        <thead>
                            <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0;">
                                ${columns.map(col => `<th style="padding: 15px; text-align: right; color: #475569; border: 1px solid #e2e8f0; font-size: 14px;">${col}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${data.map(item => `
                                <tr style="border-bottom: 1px solid #f1f5f9; page-break-inside: avoid;">
                                    ${columns.map(col => `<td style="padding: 12px; color: #1e293b; border: 1px solid #e2e8f0; font-size: 14px;">${item[col] || '-'}</td>`).join('')}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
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
                overlay.id = 'pdf-loading-overlay3';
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
            const overlay = document.getElementById('pdf-loading-overlay3');
            if (overlay) document.body.removeChild(overlay);
            showToast(`فشل تصدير PDF: ${error.message || 'خطأ غير معروف'}`, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-fadeIn">
            <div className="flex items-center gap-3 mb-6">
                <FileSpreadsheet className="text-accent" size={28} />
                <div>
                    <h2 className="text-xl font-bold text-gray-900">التقارير والإحصاءات</h2>
                    <p className="text-gray-500 text-sm">تصدير بيانات النظام إلى ملفات Excel</p>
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

// eslint-disable-next-line no-unused-vars
const ReportCard = ({ title, desc, icon: Icon, color, onExcel, onPDF, loading }) => (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all flex flex-col h-full group">
        <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <Icon size={20} />
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500 text-xs mb-6 flex-1 leading-relaxed">{desc}</p>
        <div className="flex gap-2 w-full mt-auto">
            <button
                onClick={onExcel}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-green-50 hover:border-green-300 hover:text-green-700 transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
                <FileSpreadsheet size={16} />
                Excel
            </button>
            <button
                onClick={onPDF}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
                <FileText size={16} />
                PDF
            </button>
        </div>
    </div>
);

export default ReportsSection;
