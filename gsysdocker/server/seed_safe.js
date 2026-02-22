const { sequelize, School, User, Student, ActivityLog, CaseStudy, CounselingSession, GroupSession, ParentInterview, SpecialCase, StaffMeeting } = require('./models');
const bcrypt = require('bcryptjs');

// --- Helper Functions ---

const firstNamesMale = ["محمد", "أحمد", "عمر", "علي", "يوسف", "إبراهيم", "خالد", "عبدالله", "محمود", "حسن", "حسين", "سعيد", "سالم", "طارق", "زياد", "رامي", "سامي", "فهد", "سلطان", "نواف"];
const firstNamesFemale = ["سارة", "فاطمة", "مريم", "نورة", "ليلى", "هدى", "زينب", "عائشة", "سلمى", "رنا", "دينا", "منى", "أمل", "نادية", "سميرة", "ريم", "هند", "شهد", "بيان", "جنى"];
const lastNames = ["الأحمد", "المحمد", "العمري", "اليوسف", "الخالد", "العبدالله", "السعيد", "الحسن", "الحسين", "السالم", "الزهراني", "الشهري", "القحطاني", "الدوسري", "العتيبي", "الغامدي", "المطيري", "الشمراني", "المالكي", "الحربي"];

const problemTypes = ["تأخر دراسي", "سلوك عدواني", "غياب متكرر", "قلق وتوتر", "مشاكل أسرية", "صعوبات تعلم", "عزلة اجتماعية", "فرط نشاط"];
const activityDetails = ["حصة توجيه جمعي", "نشاط لاصفي", "مباراة كرة قدم", "إذاعة مدرسية", "زيارة ميدانية", "حملة نظافة", "مسابقة ثقافية"];
const meetingTopics = ["مناقشة التحصيل الدراسي", "التخطيط لليوم المفتوح", "تقييم سلوك الطلاب", "توزيع المهام", "مناقشة الحالات الخاصة"];

function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomPhone() {
    return "07" + ["7", "8", "9"][randomInt(0, 2)] + randomInt(1000000, 9999999);
}

function generateName(gender) {
    const first = gender === 'Male' ? randomElement(firstNamesMale) : randomElement(firstNamesFemale);
    const middle = randomElement(firstNamesMale); // Father's name usually male
    const last = randomElement(lastNames);
    return {
        fullName: `${first} ${middle} ${last}`,
        parentName: middle
    };
}

function generateSentences(count) {
    const sentences = [
        "الطالب يظهر تحسناً ملحوظاً في الآونة الأخيرة.",
        "يحتاج إلى مزيد من المتابعة من قبل الأهل.",
        "سلوك الطالب مقبول ولكنه يميل إلى الانطواء أحياناً.",
        "مستوى التحصيل الدراسي جيد جداً ويشارك بفاعلية.",
        "يعاني من صعوبة في التركيز أثناء الحصص.",
        "تم توجيه الطالب للالتزام بالزي المدرسي.",
        "أبدى ولي الأمر تعاوناً كبيراً في حل المشكلة.",
        "تم وضع خطة علاجية لتحسين الأداء.",
        "يشارك في الأنشطة المدرسية بحماس.",
        "هناك تحسن في العلاقة مع الزملاء."
    ];
    let result = "";
    for (let i = 0; i < count; i++) {
        result += randomElement(sentences) + " ";
    }
    return result.trim();
}

async function seedSafe() {
    try {
        console.log('🔄 Connecting to database for SAFE seeding...');
        // Do NOT force sync. Just sync to ensure tables exist.
        await sequelize.sync();

        // 1. School
        let [school, created] = await School.findOrCreate({
            where: { name: 'المدرسة النموذجية' },
            defaults: { address: 'عمان, الأردن' }
        });
        if (created) console.log('✅ Created Default School');
        else console.log('ℹ️ School already exists');

        // 2. Users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        const usersData = [
            { username: 'admin', role: 'Admin', name: 'مدير النظام' },
            { username: 'counselor', role: 'Counselor', name: 'المرشد الطلابي' },
            { username: 'teacher', role: 'Teacher', name: 'المعلم الأول' },
            { username: 'principal', role: 'Principal', name: 'مديرة المدرسة' }
        ];

        let adminUser = null;

        for (const u of usersData) {
            let [user, userCreated] = await User.findOrCreate({
                where: { username: u.username },
                defaults: {
                    password_hash: hashedPassword,
                    full_name: u.name,
                    role: u.role,
                    school_id: school.id
                }
            });
            if (userCreated) console.log(`✅ Created User: ${u.username}`);
            else console.log(`ℹ️ User ${u.username} already exists`);

            if (u.username === 'admin') adminUser = user;
        }

        // 3. Students (Ensure at least 50 exist)
        console.log('🌱 Checking Students...');
        const currentStudentCount = await Student.count();
        const studentsNeeded = 50 - currentStudentCount;

        if (studentsNeeded > 0) {
            console.log(`Creating ${studentsNeeded} more students...`);
            const grades = ["7", "8", "9", "10", "11", "12"];
            const sections = ["A", "B", "C", "D"];

            for (let i = 0; i < studentsNeeded; i++) {
                const gender = Math.random() > 0.5 ? 'Male' : 'Female';
                const { fullName, parentName } = generateName(gender);
                const uniqueCode = `ST-${2025}-${1000 + currentStudentCount + i}`;

                await Student.create({
                    name: fullName,
                    grade: randomElement(grades),
                    section: randomElement(sections),
                    dob: randomDate(new Date(2005, 0, 1), new Date(2010, 0, 1)),
                    parent_name: parentName,
                    parent_phone: randomPhone(),
                    gender: gender,
                    unique_code: uniqueCode,
                    school_id: school.id,
                    image_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random`
                });
            }
            console.log(`✅ Added ${studentsNeeded} new Students`);
        } else {
            console.log('ℹ️ Sufficient students exist');
        }

        const allStudents = await Student.findAll();
        // Use adminUser as default for activities if no user found (though we ensure admin exists)
        const targetUser = adminUser || (await User.findOne());

        // 4. Activity Logs (Ensure at least 20 exist)
        const activityCount = await ActivityLog.count();
        if (activityCount < 20) {
            console.log('🌱 Seeding ActivityLogs...');
            for (let i = 0; i < 20 - activityCount; i++) {
                await ActivityLog.create({
                    date: randomDate(new Date(2024, 0, 1), new Date()),
                    type: Math.random() > 0.3 ? 'Classroom' : 'Facility',
                    grade: randomInt(7, 12),
                    section: randomElement(["A", "B", "C"]),
                    facility_name: Math.random() > 0.5 ? 'Yard' : 'Computer Lab',
                    activity_details: randomElement(activityDetails),
                    notes: generateSentences(1),
                    UserId: targetUser.id,
                    SchoolId: school.id
                });
            }
            console.log('✅ Seeded missing ActivityLogs');
        }

        // 5. Counseling Sessions (Ensure at least 15 exist)
        const sessionCount = await CounselingSession.count();
        if (sessionCount < 15) {
            console.log('🌱 Seeding CounselingSessions...');
            for (let i = 0; i < 15 - sessionCount; i++) {
                const student = randomElement(allStudents);
                await CounselingSession.create({
                    StudentId: student.id,
                    date: randomDate(new Date(2024, 0, 1), new Date()),
                    referral_source: randomElement(['Self', 'Teacher', 'Parent']),
                    problem_type: randomElement(problemTypes),
                    problem_impact: generateSentences(1),
                    student_perspective: generateSentences(1),
                    actions_taken: generateSentences(2),
                    evaluation: generateSentences(1)
                });
            }
            console.log('✅ Seeded missing CounselingSessions');
        }

        // 6. Special Cases (Ensure at least 5 exist)
        const specialCaseCount = await SpecialCase.count();
        if (specialCaseCount < 5) {
            console.log('🌱 Seeding SpecialCases...');
            for (let i = 0; i < 5 - specialCaseCount; i++) {
                const student = randomElement(allStudents);
                await SpecialCase.create({
                    StudentId: student.id,
                    case_type: randomElement(['Talented', 'Academic Delay', 'Absence', 'Health']),
                    procedures_taken: generateSentences(2),
                    evaluation: generateSentences(1),
                    details: { info: "Generated Detail" }
                });
            }
            console.log('✅ Seeded missing SpecialCases');
        }

        console.log('🎉 Safe Database Seeding Completed!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding Failed:', error);
        process.exit(1);
    }
}

seedSafe();
