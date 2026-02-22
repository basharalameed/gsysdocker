const sequelize = require('../config/database');
const School = require('./School');
const User = require('./User');
const Student = require('./Student');
const ActivityLog = require('./ActivityLog');
const CounselingSession = require('./CounselingSession');
const CaseStudy = require('./CaseStudy');
const GroupSession = require('./GroupSession');
const StaffMeeting = require('./StaffMeeting');
const SpecialCase = require('./SpecialCase');
const ParentInterview = require('./ParentInterview');

// --- Associations ---

// School & User
School.hasMany(User, { foreignKey: 'school_id' });
User.belongsTo(School, { foreignKey: 'school_id' });

// School & Student
School.hasMany(Student, { foreignKey: 'school_id' });
Student.belongsTo(School, { foreignKey: 'school_id' });

// User & ActivityLog
User.hasMany(ActivityLog, { foreignKey: 'user_id' });
ActivityLog.belongsTo(User, { foreignKey: 'user_id' });

// School & ActivityLog
School.hasMany(ActivityLog, { foreignKey: 'school_id' });
ActivityLog.belongsTo(School, { foreignKey: 'school_id' });

// Student & CounselingSession
Student.hasMany(CounselingSession, { foreignKey: 'student_id' });
CounselingSession.belongsTo(Student, { foreignKey: 'student_id' });

// User (Counselor) & CounselingSession
User.hasMany(CounselingSession, { foreignKey: 'counselor_id' });
CounselingSession.belongsTo(User, { foreignKey: 'counselor_id', as: 'Counselor' });

// Student & CaseStudy
Student.hasOne(CaseStudy, { foreignKey: 'student_id' });
CaseStudy.belongsTo(Student, { foreignKey: 'student_id' });

// User (Counselor) & CaseStudy
User.hasMany(CaseStudy, { foreignKey: 'counselor_id' });
CaseStudy.belongsTo(User, { foreignKey: 'counselor_id' });

// User (Counselor) & GroupSession (Module 3)
User.hasMany(GroupSession, { foreignKey: 'counselor_id' });
GroupSession.belongsTo(User, { foreignKey: 'counselor_id' });

// User (Counselor) & SpecialCase (Module 4)
User.hasMany(SpecialCase, { foreignKey: 'counselor_id' });
SpecialCase.belongsTo(User, { foreignKey: 'counselor_id' });

// Student & SpecialCase
Student.hasMany(SpecialCase, { foreignKey: 'student_id' });
SpecialCase.belongsTo(Student, { foreignKey: 'student_id' });

// Module 5: Parent Interviews
Student.hasMany(ParentInterview, { foreignKey: 'student_id' });
ParentInterview.belongsTo(Student, { foreignKey: 'student_id' });

User.hasMany(ParentInterview, { foreignKey: 'counselor_id' });
ParentInterview.belongsTo(User, { foreignKey: 'counselor_id' });

module.exports = {
    sequelize,
    School,
    User,
    Student,
    ActivityLog,
    CounselingSession,
    CaseStudy,
    GroupSession,
    StaffMeeting,
    SpecialCase,
    ParentInterview
};
