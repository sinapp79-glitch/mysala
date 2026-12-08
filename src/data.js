export const NAV = [
  { id: 'dashboard', icon: '📊', label: 'ផ្ទាំងគ្រប់គ្រង', sub: 'Dashboard' },
  { id: 'students', icon: '🎓', label: 'គ្រប់គ្រងសិស្ស', sub: 'Students' },
  { id: 'staff', icon: '👩‍🏫', label: 'បុគ្គលិក / គ្រូ', sub: 'Staff & Teachers' },
  { id: 'academics', icon: '📚', label: 'ការសិក្សា', sub: 'Academics' },
  { id: 'finance', icon: '💰', label: 'ហិរញ្ញវត្ថុ', sub: 'Finance & Fees' },
  { id: 'communication', icon: '📢', label: 'ទំនាក់ទំនង', sub: 'Communication' },
  { id: 'reports', icon: '📈', label: 'របាយការណ៍', sub: 'Reports' },
  { id: 'admin', icon: '⚙️', label: 'ការគ្រប់គ្រងប្រព័ន្ធ', sub: 'Administration' },
  { id: 'mobile', icon: '📱', label: 'កម្មវិធីទូរស័ព្ទ', sub: 'Mobile App' },
];

export const STATS = [
  { label: 'ចំនួនសិស្សសរុប', value: '1,248', note: '+32 ខែនេះ', color: '#1a7a6e', icon: '🎓' },
  { label: 'ចំនួនបុគ្គលិកសរុប', value: '86', note: 'គ្រូ 64 / បុគ្គលិក 22', color: '#2b6cb0', icon: '👥' },
  { label: 'វត្តមានសិស្សថ្ងៃនេះ', value: '96.4%', note: '1,203 / 1,248', color: '#2f855a', icon: '✅' },
  { label: 'វត្តមានបុគ្គលិក', value: '98.8%', note: '85 / 86', color: '#b7791f', icon: '🕘' },
];

export const ALERTS = [
  { type: 'fee', tone: 'warn', title: 'ថ្លៃសិក្សាដល់កំណត់', desc: 'សិស្ស 48 នាក់មិនទាន់បង់ថ្លៃសិក្សាខែឧសភា។', time: 'ថ្ងៃនេះ' },
  { type: 'exam', tone: 'info', title: 'ប្រឡងឆមាសជិតមកដល់', desc: 'ការប្រឡងឆមាសទី 2 នឹងចាប់ផ្តើមនៅថ្ងៃទី 15 មិថុនា។', time: 'ក្នុង 7 ថ្ងៃ' },
  { type: 'system', tone: 'ok', title: 'ការបម្រុងទុកទិន្នន័យ', desc: 'ប្រព័ន្ធបានបម្រុងទុកទិន្នន័យដោយជោគជ័យនៅម៉ោង 02:00។', time: 'ម្សិលមិញ' },
  { type: 'notice', tone: 'info', title: 'កិច្ចប្រជុំគ្រូបង្រៀន', desc: 'កិច្ចប្រជុំប្រចាំខែនឹងធ្វើនៅថ្ងៃសុក្រ ម៉ោង 3:00 ល្ងាច។', time: 'ថ្ងៃស្អែក' },
];

export const ATTENDANCE_WEEK = [
  { day: 'ច័ន្ទ', students: 97.2, staff: 100 },
  { day: 'អង្គារ', students: 96.8, staff: 98.8 },
  { day: 'ពុធ', students: 95.5, staff: 98.8 },
  { day: 'ព្រហ', students: 96.4, staff: 97.7 },
  { day: 'សុក្រ', students: 94.9, staff: 98.8 },
  { day: 'សៅរ៍', students: 92.0, staff: 96.5 },
];

export const CALENDAR_EVENTS = [
  { date: 3, label: 'ចាប់ផ្តើមវគ្គថ្មី', kind: 'academic' },
  { date: 8, label: 'កិច្ចប្រជុំមាតាបិតា', kind: 'event' },
  { date: 15, label: 'ប្រឡងឆមាស', kind: 'exam' },
  { date: 20, label: 'បុណ្យវិសាខបូជា', kind: 'holiday' },
  { date: 28, label: 'ប្រគល់របាយការណ៍', kind: 'academic' },
];

export const STUDENTS = [
  { id: 'S-0001', name: 'សុខ សុភា', gender: 'ស្រី', grade: 'ថ្នាក់ទី 6A', guardian: 'សុខ វិច្ឆិកា', phone: '012 345 678', status: 'សកម្ម', attendance: 98 },
  { id: 'S-0002', name: 'ចាន់ ដារ៉ា', gender: 'ប្រុស', grade: 'ថ្នាក់ទី 6A', guardian: 'ចាន់ សុផល', phone: '077 222 111', status: 'សកម្ម', attendance: 95 },
  { id: 'S-0003', name: 'លី ម៉ាលី', gender: 'ស្រី', grade: 'ថ្នាក់ទី 5B', guardian: 'លី សុវណ្ណ', phone: '098 111 222', status: 'សកម្ម', attendance: 99 },
  { id: 'S-0004', name: 'ពេជ្រ រតនា', gender: 'ប្រុស', grade: 'ថ្នាក់ទី 4A', guardian: 'ពេជ្រ សំណាង', phone: '088 333 444', status: 'សកម្ម', attendance: 91 },
  { id: 'S-0005', name: 'កែវ ចន្ទា', gender: 'ស្រី', grade: 'ថ្នាក់ទី 3C', guardian: 'កែវ បូរ៉ា', phone: '096 555 666', status: 'ឈប់សម្រាក', attendance: 87 },
  { id: 'S-0006', name: 'ហេង វិសាល', gender: 'ប្រុស', grade: 'ថ្នាក់ទី 2A', guardian: 'ហេង សារឿន', phone: '015 777 888', status: 'សកម្ម', attendance: 96 },
];

export const STAFF = [
  { id: 'T-001', name: 'លោក គឹម សុវណ្ណ', role: 'នាយកសាលា', subject: 'គ្រប់គ្រង', phone: '012 900 001', status: 'វត្តមាន', workload: '—' },
  { id: 'T-002', name: 'លោកស្រី មាស ចន្ទនី', role: 'គ្រូបង្រៀន', subject: 'គណិតវិទ្យា', phone: '012 900 002', status: 'វត្តមាន', workload: '22 ម៉ោង/សប្តាហ៍' },
  { id: 'T-003', name: 'លោក រិទ្ធី សុភ័ក្រ', role: 'គ្រូបង្រៀន', subject: 'ភាសាខ្មែរ', phone: '012 900 003', status: 'វត្តមាន', workload: '20 ម៉ោង/សប្តាហ៍' },
  { id: 'T-004', name: 'លោកស្រី ស្រីមុំ វណ្ណា', role: 'គ្រូបង្រៀន', subject: 'ភាសាអង់គ្លេស', phone: '012 900 004', status: 'ច្បាប់', workload: '18 ម៉ោង/សប្តាហ៍' },
  { id: 'T-005', name: 'លោក ជា ប៊ុនថុង', role: 'គណនេយ្យ', subject: 'ហិរញ្ញវត្ថុ', phone: '012 900 005', status: 'វត្តមាន', workload: '—' },
];

export const CLASSES = [
  { name: 'ថ្នាក់ទី 1', sections: 3, students: 120, homeroom: 'លោកស្រី ស៊ុន នីតា' },
  { name: 'ថ្នាក់ទី 2', sections: 3, students: 115, homeroom: 'លោក វុធ ផល្លា' },
  { name: 'ថ្នាក់ទី 3', sections: 3, students: 118, homeroom: 'លោកស្រី ហេង ស្រីណុច' },
  { name: 'ថ្នាក់ទី 4', sections: 2, students: 96, homeroom: 'លោក ពៅ ម៉េង' },
  { name: 'ថ្នាក់ទី 5', sections: 2, students: 94, homeroom: 'លោកស្រី ណារី បុប្ផា' },
  { name: 'ថ្នាក់ទី 6', sections: 2, students: 92, homeroom: 'លោក គឹម សុវណ្ណ' },
];

export const SUBJECTS = ['ភាសាខ្មែរ', 'គណិតវិទ្យា', 'វិទ្យាសាស្ត្រ', 'សិក្សាសង្គម', 'ភាសាអង់គ្លេស', 'កីឡា', 'សិល្បៈ', 'ព័ត៌មានវិទ្យា'];

export const EXAMS = [
  { name: 'ប្រឡងប្រចាំខែ', date: '2026-06-05', class: 'ថ្នាក់ទី 4-6', status: 'បានកំណត់' },
  { name: 'ប្រឡងឆមាសទី 2', date: '2026-06-15', class: 'ទាំងអស់', status: 'ជិតមកដល់' },
  { name: 'ប្រឡងបញ្ចប់ឆ្នាំ', date: '2026-07-20', class: 'ទាំងអស់', status: 'រៀបចំ' },
];

export const FEE_ROWS = [
  { student: 'សុខ សុភា', grade: 'ថ្នាក់ទី 6A', total: 120, paid: 120, due: 0, status: 'បានបង់រួច' },
  { student: 'ចាន់ ដារ៉ា', grade: 'ថ្នាក់ទី 6A', total: 120, paid: 60, due: 60, status: 'បង់មួយផ្នែក' },
  { student: 'លី ម៉ាលី', grade: 'ថ្នាក់ទី 5B', total: 110, paid: 110, due: 0, status: 'បានបង់រួច' },
  { student: 'ពេជ្រ រតនា', grade: 'ថ្នាក់ទី 4A', total: 100, paid: 0, due: 100, status: 'នៅជំពាក់' },
  { student: 'កែវ ចន្ទា', grade: 'ថ្នាក់ទី 3C', total: 100, paid: 50, due: 50, status: 'បង់មួយផ្នែក' },
];

export const EXPENSES = [
  { item: 'ប្រាក់បៀវត្សបុគ្គលិក', amount: 18500, date: '2026-06-01', cat: 'ប្រាក់ខែ' },
  { item: 'ថ្លៃអគ្គិសនី & ទឹក', amount: 420, date: '2026-06-02', cat: 'ប្រតិបត្តិការ' },
  { item: 'សម្ភារៈសិក្សា', amount: 860, date: '2026-06-03', cat: 'សម្ភារៈ' },
  { item: 'ជួសជុលអគារ', amount: 1200, date: '2026-06-05', cat: 'ថែទាំ' },
];

export const ANNOUNCEMENTS = [
  { title: 'ការប្រឡងឆមាសទី 2', audience: 'ទាំងសាលា', date: '2026-06-01', body: 'សូមជម្រាបដំណឹងដល់សិស្សានុសិស្សទាំងអស់ថា ការប្រឡងឆមាសទី 2 នឹងចាប់ផ្តើមនៅថ្ងៃទី 15 មិថុនា។' },
  { title: 'កិច្ចប្រជុំមាតាបិតា', audience: 'មាតាបិតាថ្នាក់ទី 6', date: '2026-06-03', body: 'សូមអញ្ជើញមាតាបិតាអាណាព្យាបាលសិស្សថ្នាក់ទី 6 ចូលរួមកិច្ចប្រជុំនៅថ្ងៃទី 8 មិថុនា។' },
  { title: 'បុណ្យវិសាខបូជា - ឈប់សម្រាក', audience: 'ទាំងសាលា', date: '2026-05-28', body: 'សាលានឹងឈប់សម្រាកនៅថ្ងៃទី 20 មិថុនា ក្នុងឱកាសបុណ្យវិសាខបូជា។' },
];

export const AUDIT_LOGS = [
  { time: '2026-06-08 08:12', user: 'admin', action: 'បានចូលប្រព័ន្ធ', detail: 'ចូលពី IP 192.168.1.10' },
  { time: '2026-06-08 08:20', user: 'admin', action: 'បន្ថែមសិស្ស', detail: 'បានចុះឈ្មោះ S-0007' },
  { time: '2026-06-08 09:05', user: 'គ្រូ ចន្ទនី', action: 'កត់ត្រាវត្តមាន', detail: 'ថ្នាក់ទី 6A - 32/33 វត្តមាន' },
  { time: '2026-06-08 09:30', user: 'គណនេយ្យ', action: 'កត់ត្រាការបង់ប្រាក់', detail: 'S-0002 បង់ $60 (បង្កាន់ដៃ #R-1042)' },
  { time: '2026-06-08 10:00', user: 'admin', action: 'ប្រកាសជូនដំណឹង', detail: 'ការប្រឡងឆមាសទី 2' },
];

export const REPORT_CARDS = [
  { subject: 'ភាសាខ្មែរ', score: 88, grade: 'A', remark: 'ល្អណាស់' },
  { subject: 'គណិតវិទ្យា', score: 92, grade: 'A', remark: 'ល្អណាស់' },
  { subject: 'វិទ្យាសាស្ត្រ', score: 79, grade: 'B', remark: 'ល្អ' },
  { subject: 'សិក្សាសង្គម', score: 85, grade: 'B+', remark: 'ល្អប្រសើរ' },
  { subject: 'ភាសាអង់គ្លេស', score: 74, grade: 'C+', remark: 'មធ្យម' },
];
