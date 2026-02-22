const { sequelize, ActivityLog, School, User } = require('./models');

// Helper Data
const grades = ["7", "8", "9", "10", "11", "12"];
const sections = ["A", "B", "C", "D"];
const facilities = ["المكتبة", "المختبر العلمي", "ملعب كرة القدم", "القاعة الهاشمية", "غرفة المصادر", "الحديقة المدرسية", "مختبر الحاسوب"];
const classroomActivities = [
    "حصة توجيه جمعي حول إدارة الوقت",
    "ورشة عمل عن العنف المدرسي",
    "مناقشة سلوكيات الطلاب مع مربي الصف",
    "حملة نظافة داخل الغرفة الصفية",
    "انتخابات البرلمان الطلابي",
    "محاضرة عن التغذية السليمة",
    "نشاط ترفيهي لكسر الجمود"
];
const facilityActivities = [
    "مباراة ودية بين الصفوف",
    "حصة قراءة حرة للمطالعة",
    "تجربة علمية في مادة الكيمياء",
    "احتفال بمناسبة وطنية",
    "تدريب على الإسعافات الأولية",
    "مسابقة ثقافية عامة",
    "عرض مسرحي هادف"
];
const notesList = [
    "تفاعل ممتاز من الطلاب",
    "بحاجة إلى مزيد من التنظيم في المرات القادمة",
    "تم تسجيل بعض الملاحظات السلوكية",
    "حضور كامل للطلاب",
    "غياب عدد قليل من الطلاب بسبب المرض",
    "أبدى الطلاب حماساً كبيراً",
    "تم توزيع جوائز تشجيعية",
    "النشاط حقق أهدافه المرجوة"
];

function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

async function seedActivities() {
    try {
        console.log('🔄 Connecting to database...');
        await sequelize.sync();

        // Ensure School and User exist
        let school = await School.findByPk(1);
        let user = await User.findByPk(1);

        if (!school || !user) {
            console.error('❌ School or User not found. Run seed.js first.');
            process.exit(1);
        }

        // Date Range: 1/2/2026 to 9/2/2026
        const startDate = new Date('2026-02-01');
        const endDate = new Date('2026-02-09');
        
        let count = 0;

        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
            // Format date as YYYY-MM-DD for consistency if needed, but Date object usually works with Sequelize
            const currentDate = new Date(d);
            console.log(`📅 Processing Date: ${currentDate.toISOString().split('T')[0]}...`);

            for (let i = 0; i < 20; i++) {
                const isClassroom = Math.random() > 0.4; // 60% Classroom, 40% Facility
                
                let activityData = {
                    date: currentDate,
                    type: isClassroom ? 'Classroom' : 'Facility',
                    grade: parseInt(randomElement(grades)),
                    section: randomElement(sections),
                    facility_name: isClassroom ? null : randomElement(facilities), // Only needed for facility
                    activity_details: isClassroom ? randomElement(classroomActivities) : randomElement(facilityActivities),
                    notes: randomElement(notesList),
                    UserId: user.id,
                    SchoolId: school.id
                };

                // Add some variety to texts
                activityData.activity_details += ` - مجموعة ${i + 1}`;

                await ActivityLog.create(activityData);
                count++;
            }
        }

        console.log(`✅ Successfully added ${count} activity logs for the period 1/2/2026 - 9/2/2026.`);
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding Failed:', error);
        process.exit(1);
    }
}

seedActivities();
