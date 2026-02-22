require('dotenv').config();
const { sequelize, School, User, Student, ActivityLog, CaseStudy, CounselingSession, GroupSession, ParentInterview, SpecialCase, StaffMeeting } = require('./models');

// --- Helper Functions ---

const firstNamesMale = ["محمد", "أحمد", "عمر", "علي", "يوسف", "إبراهيم", "خالد", "عبدالله", "محمود", "حسن", "حسين", "سعيد", "سالم", "طارق", "زياد", "رامي", "سامي", "فهد", "سلطان", "نواف"];
const firstNamesFemale = ["سارة", "فاطمة", "مريم", "نورة", "ليلى", "هدى", "زينب", "عائشة", "سلمى", "رنا", "دينا", "منى", "أمل", "نادية", "سميرة", "ريم", "هند", "شهد", "بيان", "جنى"];
const lastNames = ["الأحمد", "المحمد", "العمري", "اليوسف", "الخالد", "العبدالله", "السعيد", "الحسن", "الحسين", "السالم", "الزهراني", "الشهري", "القحطاني", "الدوسري", "العتيبي", "الغامدي", "المطيري", "الشمراني", "المالكي", "الحربي"];

const cities = ["عمان", "إربد", "الزرقاء", "السلط", "مادبا", "العقبة", "الكرك", "جرش", "عجلون", "المفرق"];
const streets = ["شارع المدينة", "شارع الجامعة", "شارع مكة", "شارع الاستقلال", "حي الرشيد", "حي الروضة", "وسط البلد", "الدوار السابع"];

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

const bcrypt = require('bcryptjs');

// ... (imports remain)

async function seed() {
    try {
        console.log('🔄 Connecting to database...');
        await sequelize.sync({ force: true }); // Force sync to drop existing tables and recreate

        // 1. School
        let school = await School.create({ name: 'المدرسة النموذجية', address: 'عمان, الأردن' });
        console.log('✅ Created Default School');

        // 2. Users with valid passwords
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
            const user = await User.create({
                username: u.username,
                password_hash: hashedPassword,
                full_name: u.name,
                role: u.role,
                school_id: school.id
            });
            console.log(`✅ Created User: ${u.username} (Password: 123456)`);
            if (u.username === 'admin') adminUser = user;
        }

        // Use adminUser for associations below instead of 'user'
        let user = adminUser;


        // 2. Students (50)
        console.log('🌱 Seeding Students...');
        const students = [];
        const grades = ["7", "8", "9", "10", "11", "12"];
        const sections = ["A", "B", "C", "D"];

        for (let i = 0; i < 50; i++) {
            const gender = Math.random() > 0.5 ? 'Male' : 'Female';
            const { fullName, parentName } = generateName(gender);

            // Check if student exists to avoid unique constraint error on re-runs (simple check by code)
            const uniqueCode = `ST-${2024}-${1000 + i}`;
            const exists = await Student.findOne({ where: { unique_code: uniqueCode } });

            if (!exists) {
                const student = await Student.create({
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
                students.push(student);
            }
        }
        console.log(`✅ Seeded ${students.length} new Students`);

        // Need to refetch all students to ensure we have IDs for associations
        const allStudents = await Student.findAll();
        if (allStudents.length === 0) {
            console.log('❌ No students found to associate data with.');
            return;
        }

        // 3. ActivityLog (50)
        console.log('🌱 Seeding ActivityLogs...');
        for (let i = 0; i < 50; i++) {
            await ActivityLog.create({
                date: randomDate(new Date(2024, 0, 1), new Date()),
                type: Math.random() > 0.3 ? 'Classroom' : 'Facility', // 70% classroom
                grade: randomInt(7, 12),
                section: randomElement(sections),
                facility_name: Math.random() > 0.5 ? 'Yard' : 'Computer Lab',
                activity_details: randomElement(activityDetails),
                notes: generateSentences(1),
                UserId: user.id, // Assuming association exists or field
                SchoolId: school.id
            });
        }
        console.log('✅ Seeded 50 ActivityLogs');

        // 4. CaseStudy (20)
        console.log('🌱 Seeding CaseStudies...');
        for (let i = 0; i < 20; i++) {
            const student = randomElement(allStudents);
            await CaseStudy.create({
                StudentId: student.id,
                living_with: "Parents",
                family_size: randomInt(3, 8),
                birth_order: randomInt(1, 5),
                social_status: randomElement(['Stable', 'Divorced', 'Orphan']),
                economic_status: randomElement(['Good', 'Average', 'Poor']),
                academic_history: generateSentences(2),
                behavioral_observations: generateSentences(2),
                student_strengths: "الذكاء الاجتماعي، القيادة",
                student_weaknesses: "التسرع، عدم التنظيم",
                recommended_plan: generateSentences(3)
            });
        }
        console.log('✅ Seeded 20 CaseStudies');

        // 5. CounselingSession (30)
        console.log('🌱 Seeding CounselingSessions...');
        for (let i = 0; i < 30; i++) {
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
        console.log('✅ Seeded 30 CounselingSessions');

        // 6. GroupSession (10)
        console.log('🌱 Seeding GroupSessions...');
        for (let i = 0; i < 10; i++) {
            await GroupSession.create({
                topic: randomElement(meetingTopics),
                target_category: `Grade ${randomInt(7, 12)} students`,
                objectives: generateSentences(1),
                procedures: generateSentences(2),
                evaluation: "جيد جداً",
                participants_count: randomInt(5, 20)
            });
        }
        console.log('✅ Seeded 10 GroupSessions');

        // 7. ParentInterview (20)
        console.log('🌱 Seeding ParentInterviews...');
        for (let i = 0; i < 20; i++) {
            const student = randomElement(allStudents);
            await ParentInterview.create({
                StudentId: student.id,
                date: randomDate(new Date(2024, 0, 1), new Date()),
                interview_type: randomElement(['Summon', 'Visit', 'Phone']),
                category: randomElement(['Academic', 'Behavioral']),
                topic: "متابعة مستوى الطالب",
                procedures: generateSentences(1),
                outcomes: "تم الاتفاق على متابعة الواجبات المسائية"
            });
        }
        console.log('✅ Seeded 20 ParentInterviews');

        // 8. SpecialCase (10)
        console.log('🌱 Seeding SpecialCases...');
        for (let i = 0; i < 10; i++) {
            const student = randomElement(allStudents);
            await SpecialCase.create({
                StudentId: student.id,
                case_type: randomElement(['Talented', 'Academic Delay', 'Absence', 'Health']),
                procedures_taken: generateSentences(2),
                evaluation: generateSentences(1),
                details: { info: "Generated Detail" }
            });
        }
        console.log('✅ Seeded 10 SpecialCases');

        // 9. StaffMeeting (10)
        console.log('🌱 Seeding StaffMeetings...');
        for (let i = 0; i < 10; i++) {
            await StaffMeeting.create({
                date: randomDate(new Date(2024, 0, 1), new Date()),
                location: "غرفة الاجتماعات",
                objectives: "مناقشة الخطة الفصلية",
                topics: [
                    { topic: "الاختبارات", responsible: "المدير" },
                    { topic: "الأنشطة", responsible: "المرشد" }
                ],
                attendees: [
                    { name: "أحمد المعلم", role: "معلم" },
                    { name: "سعيد المرشد", role: "مرشد" }
                ]
            });
        }
        console.log('✅ Seeded 10 StaffMeetings');

        console.log('🎉 Full Database Seeding Completed!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding Failed:', error);
        process.exit(1);
    }
}

seed();
