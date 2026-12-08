import { useMemo, useState } from 'react';
import './App.css';
import {
  NAV, STATS, ALERTS, ATTENDANCE_WEEK, CALENDAR_EVENTS,
  STUDENTS, STAFF, CLASSES, SUBJECTS, EXAMS,
  FEE_ROWS, EXPENSES, ANNOUNCEMENTS, AUDIT_LOGS, REPORT_CARDS,
} from './data';

const MONTH_NAME = 'មិថុនា 2026';
const DAYS_KH = ['អាទិ', 'ច័ន្ទ', 'អង្គ', 'ពុធ', 'ព្រហ', 'សុក្រ', 'សៅរ៍'];

function Badge({ kind, children }) {
  return <span className={`badge badge-${kind}`}>{children}</span>;
}

function StatCard({ s }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: s.color + '18', color: s.color }}>{s.icon}</div>
      <div className="stat-body">
        <div className="stat-label">{s.label}</div>
        <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
        <div className="stat-note">{s.note}</div>
      </div>
    </div>
  );
}

function SectionHead({ title, sub, action }) {
  return (
    <div className="section-head">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function AttendanceChart() {
  return (
    <div className="chart">
      {ATTENDANCE_WEEK.map((d) => (
        <div className="chart-col" key={d.day}>
          <div className="chart-bars">
            <div className="chart-bar students" style={{ height: `${d.students}%` }} title={`សិស្ស ${d.students}%`}>
              <span className="bar-val">{d.students}%</span>
            </div>
            <div className="chart-bar staffbar" style={{ height: `${d.staff}%` }} title={`បុគ្គលិក ${d.staff}%`}>
              <span className="bar-val">{d.staff}%</span>
            </div>
          </div>
          <div className="chart-label">{d.day}</div>
        </div>
      ))}
    </div>
  );
}

function MiniCalendar() {
  // June 2026 starts on Monday (index 1). 30 days.
  const startDay = 1;
  const daysInMonth = 30;
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const eventMap = {};
  CALENDAR_EVENTS.forEach((e) => { eventMap[e.date] = e; });
  return (
    <div>
      <div className="cal-header">
        <span className="cal-month">{MONTH_NAME}</span>
      </div>
      <div className="cal-grid cal-dow">
        {DAYS_KH.map((d) => <div key={d} className="cal-dow-cell">{d}</div>)}
      </div>
      <div className="cal-grid">
        {cells.map((d, i) => {
          const ev = d ? eventMap[d] : null;
          return (
            <div key={i} className={`cal-cell ${!d ? 'empty' : ''} ${d === 8 ? 'today' : ''} ${ev ? 'has-event' : ''}`}>
              {d && <span className="cal-day">{d}</span>}
              {ev && <span className={`cal-dot ${ev.kind}`} title={ev.label}></span>}
            </div>
          );
        })}
      </div>
      <div className="cal-events">
        {CALENDAR_EVENTS.map((e) => (
          <div className="cal-event" key={e.date}>
            <span className={`cal-dot inline ${e.kind}`}></span>
            <span className="cal-event-date">{e.date} មិថុនា</span>
            <span className="cal-event-label">{e.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ onNavigate }) {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">សាលាបឋមសិក្សា គំរូកម្ពុជា</p>
          <h1 className="page-title">ផ្ទាំងគ្រប់គ្រង</h1>
          <p className="page-desc">ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធគ្រប់គ្រងសាលារៀន — ថ្ងៃច័ន្ទ ទី 8 មិថុនា 2026</p>
        </div>
        <div className="page-header-actions">
          <button className="btn ghost" onClick={() => onNavigate('reports')}>📄 មើលរបាយការណ៍</button>
        </div>
      </div>

      <div className="stats-grid">
        {STATS.map((s) => <StatCard key={s.label} s={s} />)}
      </div>

      <div className="panel">
        <SectionHead title="សកម្មភាពរហ័ស" sub="ការងារប្រចាំថ្ងៃដែលប្រើញឹកញាប់" />
        <div className="quick-actions">
          <button className="qa-btn" onClick={() => onNavigate('students')}>
            <span className="qa-icon">📝</span>
            <span className="qa-label">កត់ត្រាវត្តមានសិស្ស</span>
            <span className="qa-sub">Attendance</span>
          </button>
          <button className="qa-btn" onClick={() => onNavigate('students')}>
            <span className="qa-icon">➕</span>
            <span className="qa-label">បញ្ចូលសិស្សថ្មី</span>
            <span className="qa-sub">New Student</span>
          </button>
          <button className="qa-btn" onClick={() => onNavigate('communication')}>
            <span className="qa-icon">📣</span>
            <span className="qa-label">ប្រកាសជូនដំណឹង</span>
            <span className="qa-sub">Announcement</span>
          </button>
          <button className="qa-btn" onClick={() => onNavigate('finance')}>
            <span className="qa-icon">🧾</span>
            <span className="qa-label">កត់ត្រាការបង់ប្រាក់</span>
            <span className="qa-sub">Record Payment</span>
          </button>
          <button className="qa-btn" onClick={() => onNavigate('academics')}>
            <span className="qa-icon">🗓️</span>
            <span className="qa-label">រៀបចំកាលវិភាគ</span>
            <span className="qa-sub">Timetable</span>
          </button>
        </div>
      </div>

      <div className="two-col">
        <div className="panel">
          <SectionHead
            title="ស្ថិតិវត្តមានប្រចាំសប្តាហ៍"
            sub="សិស្ស និងបុគ្គលិក (សប្តាហ៍នេះ)"
            action={<div className="legend"><span className="leg"><i className="dot students"></i>សិស្ស</span><span className="leg"><i className="dot staffbar"></i>បុគ្គលិក</span></div>}
          />
          <AttendanceChart />
        </div>
        <div className="panel">
          <SectionHead title="ការជូនដំណឹង" sub="Alerts & Notifications" />
          <div className="alert-list">
            {ALERTS.map((a, i) => (
              <div className="alert-item" key={i}>
                <div className={`alert-dot ${a.tone}`}></div>
                <div className="alert-body">
                  <div className="alert-top">
                    <span className="alert-title">{a.title}</span>
                    <span className="alert-time">{a.time}</span>
                  </div>
                  <p className="alert-desc">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="two-col">
        <div className="panel">
          <SectionHead title="ប្រតិទិនសិក្សា" sub="Academic Calendar" />
          <MiniCalendar />
        </div>
        <div className="panel">
          <SectionHead title="សិស្សចុះឈ្មោះថ្មីៗ" sub="ការចុះឈ្មោះថ្មី" action={<button className="btn ghost small" onClick={() => onNavigate('students')}>មើលទាំងអស់</button>} />
          <table className="table">
            <thead><tr><th>អត្តលេខ</th><th>ឈ្មោះ</th><th>ថ្នាក់</th><th>ស្ថានភាព</th></tr></thead>
            <tbody>
              {STUDENTS.slice(0, 5).map((s) => (
                <tr key={s.id}>
                  <td className="muted">{s.id}</td>
                  <td className="name-cell">{s.name}</td>
                  <td>{s.grade}</td>
                  <td><Badge kind={s.status === 'សកម្ម' ? 'green' : 'gray'}>{s.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Students() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('profiles');
  const filtered = useMemo(() => STUDENTS.filter(s =>
    (s.name + s.id + s.grade).toLowerCase().includes(q.toLowerCase())
  ), [q]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 02</p>
          <h1 className="page-title">ការគ្រប់គ្រងសិស្ស</h1>
          <p className="page-desc">ព័ត៌មានប្រវត្តិសិស្ស ការចុះឈ្មោះ វត្តមាន និងកំណត់ត្រាសិក្សា</p>
        </div>
        <div className="page-header-actions">
          <button className="btn primary">+ បញ្ចូលសិស្សថ្មី</button>
        </div>
      </div>

      <div className="stats-grid four">
        <StatCard s={{ icon: '🎓', label: 'សិស្សសរុប', value: '1,248', note: 'ឆ្នាំសិក្សា 2025-2026', color: '#1a7a6e' }} />
        <StatCard s={{ icon: '🆕', label: 'ចុះឈ្មោះថ្មីខែនេះ', value: '32', note: 'ខែមិថុនា', color: '#2b6cb0' }} />
        <StatCard s={{ icon: '✅', label: 'វត្តមានមធ្យម', value: '96.4%', note: 'សប្តាហ៍នេះ', color: '#2f855a' }} />
        <StatCard s={{ icon: '🏆', label: 'ជាប់មធ្យមភាគ A', value: '18%', note: 'ឆមាសទី 1', color: '#b7791f' }} />
      </div>

      <div className="panel">
        <div className="tabs">
          {[
            ['profiles', 'ព័ត៌មានប្រវត្តិសិស្ស'],
            ['enrollment', 'ចុះឈ្មោះ / ជ្រើសរើស'],
            ['placement', 'បែងចែកថ្នាក់'],
            ['attendance', 'វត្តមានសិស្ស'],
            ['records', 'កំណត់ត្រាសិក្សា'],
          ].map(([id, label]) => (
            <button key={id} className={`tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {tab === 'profiles' && (
          <>
            <div className="toolbar">
              <input className="input" placeholder="ស្វែងរកសិស្ស (ឈ្មោះ, អត្តលេខ, ថ្នាក់)..." value={q} onChange={e => setQ(e.target.value)} />
              <div className="toolbar-right">
                <span className="muted">បង្ហាញ {filtered.length} នាក់</span>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>អត្តលេខ</th><th>ឈ្មោះ</th><th>ភេទ</th><th>ថ្នាក់</th><th>អាណាព្យាបាល</th><th>ទូរស័ព្ទ</th><th>វត្តមាន</th><th>ស្ថានភាព</th></tr></thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id}>
                      <td className="muted">{s.id}</td>
                      <td className="name-cell">{s.name}</td>
                      <td>{s.gender}</td>
                      <td>{s.grade}</td>
                      <td>{s.guardian}</td>
                      <td className="muted">{s.phone}</td>
                      <td>
                        <div className="progress-row">
                          <div className="progress"><div className="progress-fill" style={{ width: s.attendance + '%', background: s.attendance >= 95 ? '#2f855a' : s.attendance >= 90 ? '#b7791f' : '#c53030' }}></div></div>
                          <span className="muted">{s.attendance}%</span>
                        </div>
                      </td>
                      <td><Badge kind={s.status === 'សកម្ម' ? 'green' : 'gray'}>{s.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'enrollment' && (
          <div className="form-layout">
            <div className="form-card">
              <h3 className="card-title">ទម្រង់ចុះឈ្មោះសិស្សថ្មី</h3>
              <p className="muted" style={{marginBottom:16}}>បំពេញព័ត៌មានសម្រាប់ចុះឈ្មោះសិស្សចូលរៀនថ្មី។</p>
              <div className="form-grid">
                <label className="field"><span>គោត្តនាម និងនាម</span><input className="input" placeholder="ឧ. សុខ សុភា" /></label>
                <label className="field"><span>ភេទ</span><select className="input"><option>ស្រី</option><option>ប្រុស</option></select></label>
                <label className="field"><span>ថ្ងៃខែឆ្នាំកំណើត</span><input className="input" type="date" /></label>
                <label className="field"><span>សញ្ជាតិ</span><input className="input" defaultValue="ខ្មែរ" /></label>
                <label className="field"><span>ភាសាដែលប្រើប្រាស់</span><input className="input" defaultValue="ខ្មែរ" /></label>
                <label className="field"><span>ថ្នាក់ចុះឈ្មោះ</span><select className="input">{['ថ្នាក់ទី 1','ថ្នាក់ទី 2','ថ្នាក់ទី 3','ថ្នាក់ទី 4','ថ្នាក់ទី 5','ថ្នាក់ទី 6'].map(g=><option key={g}>{g}</option>)}</select></label>
                <label className="field full"><span>អាសយដ្ឋាន</span><input className="input" placeholder="ភូមិ ឃុំ/សង្កាត់ ស្រុក/ខណ្ឌ ខេត្ត/រាជធានី" /></label>
                <label className="field"><span>ឈ្មោះអាណាព្យាបាល</span><input className="input" placeholder="ឈ្មោះឪពុក/ម្តាយ" /></label>
                <label className="field"><span>លេខទូរស័ព្ទអាណាព្យាបាល</span><input className="input" placeholder="0xx xxx xxx" /></label>
              </div>
              <div className="form-actions">
                <button className="btn primary" onClick={() => alert('នេះជាគំរូសាកល្បង (Demo) — ទិន្នន័យមិនត្រូវបានរក្សាទុក។')}>រក្សាទុកការចុះឈ្មោះ</button>
                <button className="btn ghost">សម្អាត</button>
              </div>
            </div>
            <div className="info-card">
              <h3 className="card-title">ការណែនាំ</h3>
              <ul className="check-list">
                <li>ត្រូវមានសំបុត្រកំណើត ឬឯកសារសម្គាល់ខ្លួន</li>
                <li>បំពេញព័ត៌មានអាណាព្យាបាលឱ្យបានគ្រប់គ្រាន់</li>
                <li>ពិនិត្យថ្នាក់ និងក្រុមសិក្សាមុននឹងបញ្ជាក់</li>
                <li>ប្រព័ន្ធនឹងបង្កើតអត្តលេខសិស្សដោយស្វ័យប្រវត្តិ</li>
              </ul>
            </div>
          </div>
        )}

        {tab === 'placement' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ថ្នាក់</th><th>ចំនួនក្រុម</th><th>សិស្សសរុប</th><th>គ្រូទទួលបន្ទុក</th><th>សមត្ថភាព/ក្រុម</th></tr></thead>
              <tbody>
                {CLASSES.map(c => (
                  <tr key={c.name}>
                    <td className="name-cell">{c.name}</td>
                    <td>{c.sections} ក្រុម (A, B, C)</td>
                    <td>{c.students} នាក់</td>
                    <td>{c.homeroom}</td>
                    <td><Badge kind="blue">~{Math.round(c.students / c.sections)} នាក់</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'attendance' && (
          <div>
            <div className="toolbar">
              <div className="toolbar-left">
                <select className="input" style={{width:'auto'}}><option>ថ្នាក់ទី 6A</option><option>ថ្នាក់ទី 5B</option><option>ថ្នាក់ទី 4A</option></select>
                <input className="input" type="date" defaultValue="2026-06-08" style={{width:'auto'}} />
              </div>
              <button className="btn primary small" onClick={() => alert('វត្តមានត្រូវបានរក្សាទុក (Demo)')}>រក្សាទុកវត្តមាន</button>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>អត្តលេខ</th><th>ឈ្មោះ</th><th>ស្ថានភាព</th><th>មកដល់</th><th>ចំណាំ</th></tr></thead>
                <tbody>
                  {STUDENTS.filter(s=>s.grade==='ថ្នាក់ទី 6A' || s.id==='S-0003' || s.id==='S-0004').map((s, i) => (
                    <tr key={s.id}>
                      <td className="muted">{s.id}</td>
                      <td className="name-cell">{s.name}</td>
                      <td>
                        <select className="input input-sm" defaultValue={i === 3 ? 'អវត្តមាន' : 'វត្តមាន'}>
                          <option>វត្តមាន</option>
                          <option>យឺត</option>
                          <option>អវត្តមាន</option>
                          <option>ច្បាប់</option>
                        </select>
                      </td>
                      <td className="muted">{i === 3 ? '—' : '07:0' + (i+1)}</td>
                      <td><input className="input input-sm" placeholder="..." /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'records' && (
          <div>
            <div className="record-student">
              <div className="avatar">ស</div>
              <div>
                <div className="name-cell" style={{fontSize:18}}>សុខ សុភា</div>
                <div className="muted">S-0001 · ថ្នាក់ទី 6A · ឆ្នាំសិក្សា 2025-2026 · ឆមាសទី 1</div>
              </div>
              <div style={{marginLeft:'auto'}}><Badge kind="green">ជាប់លំដាប់ល្អ</Badge></div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>មុខវិជ្ជា</th><th>ពិន្ទុ</th><th>និទ្ទេស</th><th>ចំណាំ</th><th>វាយតម្លៃ</th></tr></thead>
                <tbody>
                  {REPORT_CARDS.map(r => (
                    <tr key={r.subject}>
                      <td className="name-cell">{r.subject}</td>
                      <td><strong>{r.score}</strong> / 100</td>
                      <td><Badge kind={r.score >= 85 ? 'green' : r.score >= 75 ? 'blue' : 'warn'}>{r.grade}</Badge></td>
                      <td>{r.remark}</td>
                      <td>
                        <div className="progress" style={{width:140}}>
                          <div className="progress-fill" style={{width:r.score+'%', background: r.score>=85?'#2f855a':r.score>=75?'#2b6cb0':'#b7791f'}}></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="record-summary">
              <div className="summary-box"><span className="muted">មធ្យមភាគ</span><strong className="big-num">83.6</strong></div>
              <div className="summary-box"><span className="muted">និទ្ទេសរួម</span><strong className="big-num" style={{color:'#2f855a'}}>B+</strong></div>
              <div className="summary-box"><span className="muted">ចំណាត់ថ្នាក់</span><strong className="big-num">5 / 33</strong></div>
              <div className="summary-box"><span className="muted">វត្តមាន</span><strong className="big-num">98%</strong></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Staff() {
  const [tab, setTab] = useState('profiles');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 03</p>
          <h1 className="page-title">ការគ្រប់គ្រងបុគ្គលិក និងគ្រូបង្រៀន</h1>
          <p className="page-desc">ប្រវត្តិរូប តួនាទី កាលវិភាគ វត្តមាន និងការវាយតម្លៃ</p>
        </div>
        <div className="page-header-actions"><button className="btn primary">+ បន្ថែមបុគ្គលិក</button></div>
      </div>
      <div className="stats-grid four">
        <StatCard s={{ icon:'👥', label:'បុគ្គលិកសរុប', value:'86', note:'គ្រូ 64 / រដ្ឋបាល 22', color:'#2b6cb0' }} />
        <StatCard s={{ icon:'✅', label:'វត្តមានថ្ងៃនេះ', value:'85/86', note:'98.8%', color:'#2f855a' }} />
        <StatCard s={{ icon:'📅', label:'សំណើច្បាប់', value:'3', note:'រង់ចាំអនុម័ត', color:'#b7791f' }} />
        <StatCard s={{ icon:'⭐', label:'វាយតម្លៃបានបញ្ចប់', value:'92%', note:'ឆមាសនេះ', color:'#6b46c1' }} />
      </div>
      <div className="panel">
        <div className="tabs">
          {[['profiles','ប្រវត្តិរូបបុគ្គលិក'],['roles','តួនាទី & សិទ្ធិ'],['timetable','កាលវិភាគបង្រៀន'],['attendance','វត្តមាន/ម៉ោងធ្វើការ'],['leave','សំណើច្បាប់'],['evaluation','ការវាយតម្លៃ']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='profiles' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>អត្តលេខ</th><th>ឈ្មោះ</th><th>តួនាទី</th><th>មុខវិជ្ជា/ផ្នែក</th><th>ទូរស័ព្ទ</th><th>បន្ទុក</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {STAFF.map(s=>(
                  <tr key={s.id}>
                    <td className="muted">{s.id}</td>
                    <td className="name-cell">{s.name}</td>
                    <td>{s.role}</td>
                    <td>{s.subject}</td>
                    <td className="muted">{s.phone}</td>
                    <td className="muted">{s.workload}</td>
                    <td><Badge kind={s.status==='វត្តមាន'?'green':'warn'}>{s.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='roles' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>តួនាទី</th><th>អ្នកប្រើប្រាស់</th><th>សិទ្ធិសំខាន់ៗ</th><th>កម្រិត</th></tr></thead>
              <tbody>
                {[
                  ['អ្នកគ្រប់គ្រងប្រព័ន្ធ (Admin)', '2', 'គ្រប់គ្រងទាំងអស់, កំណត់ប្រព័ន្ធ, អ្នកប្រើប្រាស់', 'ពេញលេញ'],
                  ['នាយកសាលា', '1', 'មើលរបាយការណ៍, អនុម័តច្បាប់, គ្រប់គ្រងសិក្សា', 'ខ្ពស់'],
                  ['គ្រូបង្រៀន', '64', 'វត្តមាន, ពិន្ទុ, កិច្ចការផ្ទះ, សារ', 'មធ្យម'],
                  ['គណនេយ្យ', '2', 'ថ្លៃសិក្សា, ប្រាក់ខែ, ចំណាយ, របាយការណ៍ហិរញ្ញវត្ថុ', 'មធ្យម'],
                  ['មាតាបិតា', '980', 'មើលវត្តមាន, ពិន្ទុ, បង់ថ្លៃ, ទទួលសារ', 'កម្រិតទាប'],
                ].map(([role, count, perms, level])=>(
                  <tr key={role}>
                    <td className="name-cell">{role}</td>
                    <td>{count}</td>
                    <td className="muted">{perms}</td>
                    <td><Badge kind={level==='ពេញលេញ'?'purple':level==='ខ្ពស់'?'blue':'gray'}>{level}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='timetable' && (
          <div>
            <p className="muted" style={{marginBottom:12}}>កាលវិភាគបង្រៀនប្រចាំសប្តាហ៍ — គំរូ ថ្នាក់ទី 6A</p>
            <div className="table-wrap">
              <table className="table timetable">
                <thead><tr><th>ម៉ោង</th><th>ច័ន្ទ</th><th>អង្គារ</th><th>ពុធ</th><th>ព្រហស្បតិ៍</th><th>សុក្រ</th></tr></thead>
                <tbody>
                  {[
                    ['07:00 - 08:00','ភាសាខ្មែរ','គណិតវិទ្យា','ភាសាខ្មែរ','គណិតវិទ្យា','ភាសាខ្មែរ'],
                    ['08:00 - 09:00','គណិតវិទ្យា','ភាសាខ្មែរ','វិទ្យាសាស្ត្រ','សិក្សាសង្គម','គណិតវិទ្យា'],
                    ['09:00 - 09:15','សម្រាក','សម្រាក','សម្រាក','សម្រាក','សម្រាក'],
                    ['09:15 - 10:15','វិទ្យាសាស្ត្រ','ភាសាអង់គ្លេស','គណិតវិទ្យា','ភាសាអង់គ្លេស','វិទ្យាសាស្ត្រ'],
                    ['10:15 - 11:15','សិក្សាសង្គម','វិទ្យាសាស្ត្រ','ភាសាអង់គ្លេស','កីឡា','សិល្បៈ'],
                  ].map((row,i)=>(
                    <tr key={i}>
                      <td className="muted" style={{whiteSpace:'nowrap'}}>{row[0]}</td>
                      {row.slice(1).map((cell,j)=><td key={j} className={cell==='សម្រាក'?'break-cell':'name-cell'}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab==='attendance' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>បុគ្គលិក</th><th>ថ្ងៃ</th><th>ម៉ោងចូល</th><th>ម៉ោងចេញ</th><th>សរុបម៉ោង</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['លោក គឹម សុវណ្ណ','2026-06-08','06:45','16:30','9h 45m','វត្តមាន'],
                  ['លោកស្រី មាស ចន្ទនី','2026-06-08','06:55','16:10','9h 15m','វត្តមាន'],
                  ['លោក រិទ្ធី សុភ័ក្រ','2026-06-08','07:00','16:00','9h 00m','វត្តមាន'],
                  ['លោកស្រី ស្រីមុំ វណ្ណា','2026-06-08','—','—','—','ច្បាប់'],
                  ['លោក ជា ប៊ុនថុង','2026-06-08','06:50','16:20','9h 30m','វត្តមាន'],
                ].map((r,i)=>(
                  <tr key={i}>
                    <td className="name-cell">{r[0]}</td><td className="muted">{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td className="muted">{r[4]}</td>
                    <td><Badge kind={r[5]==='វត្តមាន'?'green':'warn'}>{r[5]}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='leave' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>បុគ្គលិក</th><th>ប្រភេទច្បាប់</th><th>ពីថ្ងៃ</th><th>ដល់ថ្ងៃ</th><th>មូលហេតុ</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['លោកស្រី ស្រីមុំ វណ្ណា','ច្បាប់ឈប់សម្រាកប្រចាំឆ្នាំ','2026-06-08','2026-06-10','ទៅស្រុកកំណើត','រង់ចាំ'],
                  ['លោក ពៅ ម៉េង','ច្បាប់ជំងឺ','2026-06-05','2026-06-05','ឈឺ','អនុម័ត'],
                  ['លោកស្រី ណារី បុប្ផា','ច្បាប់ផ្ទាល់ខ្លួន','2026-06-12','2026-06-12','កិច្ចការគ្រួសារ','រង់ចាំ'],
                ].map((r,i)=>(
                  <tr key={i}>
                    <td className="name-cell">{r[0]}</td><td>{r[1]}</td><td className="muted">{r[2]}</td><td className="muted">{r[3]}</td><td className="muted">{r[4]}</td>
                    <td><Badge kind={r[5]==='អនុម័ត'?'green':r[5]==='រង់ចាំ'?'warn':'gray'}>{r[5]}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='evaluation' && (
          <div className="cards-grid">
            {[
              { name:'លោកស្រី មាស ចន្ទនី', role:'គ្រូគណិតវិទ្យា', score:4.8, note:'ការបង្រៀនល្អណាស់ សិស្សយល់បានច្បាស់' },
              { name:'លោក រិទ្ធី សុភ័ក្រ', role:'គ្រូភាសាខ្មែរ', score:4.6, note:'ទំនួលខុសត្រូវខ្ពស់ មានវិន័យល្អ' },
              { name:'លោកស្រី ស្រីមុំ វណ្ណា', role:'គ្រូភាសាអង់គ្លេស', score:4.5, note:'វិធីសាស្ត្រទំនើប ត្រូវបង្កើនសកម្មភាពក្រុម' },
            ].map((e)=>(
              <div className="person-card" key={e.name}>
                <div className="person-card-top">
                  <div className="avatar">{e.name.replace('លោកស្រី ','').replace('លោក ','').charAt(0)}</div>
                  <div>
                    <div className="name-cell">{e.name}</div>
                    <div className="muted">{e.role}</div>
                  </div>
                  <div className="score-pill">{e.score} / 5</div>
                </div>
                <div className="progress" style={{margin:'12px 0 8px'}}><div className="progress-fill" style={{width:(e.score/5*100)+'%', background:'#6b46c1'}}></div></div>
                <p className="muted" style={{fontSize:13}}>{e.note}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Academics() {
  const [tab, setTab] = useState('classes');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 04</p>
          <h1 className="page-title">ការគ្រប់គ្រងការសិក្សា</h1>
          <p className="page-desc">ឆ្នាំសិក្សា ថ្នាក់ មុខវិជ្ជា កម្មវិធីសិក្សា កាលវិភាគ និងប្រឡង</p>
        </div>
      </div>

      <div className="panel">
        <div className="tabs">
          {[['classes','ថ្នាក់/ក្រុម/មុខវិជ្ជា'],['curriculum','កម្មវិធីសិក្សា'],['timetable','កាលវិភាគសិក្សា'],['exams','ប្រឡង & ដាក់ពិន្ទុ'],['reportcards','របាយការណ៍លទ្ធផល'],['assignments','កិច្ចការផ្ទះ']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='classes' && (
          <div className="two-col">
            <div>
              <h3 className="card-title">ថ្នាក់ និងក្រុមសិក្សា</h3>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>ថ្នាក់</th><th>ក្រុម</th><th>សិស្ស</th><th>គ្រូទទួលបន្ទុក</th></tr></thead>
                  <tbody>
                    {CLASSES.map(c=>(<tr key={c.name}><td className="name-cell">{c.name}</td><td>{c.sections}</td><td>{c.students}</td><td className="muted">{c.homeroom}</td></tr>))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="card-title">មុខវិជ្ជា</h3>
              <div className="subject-list">
                {SUBJECTS.map((s,i)=>(
                  <div className="subject-item" key={s}>
                    <span className="subject-num">{i+1}</span>
                    <span className="name-cell">{s}</span>
                    <Badge kind="gray">ថ្នាក់ទី 1-6</Badge>
                  </div>
                ))}
              </div>
              <div className="info-card" style={{marginTop:16}}>
                <div className="name-cell" style={{marginBottom:6}}>ឆ្នាំសិក្សា / វគ្គសិក្សា</div>
                <p className="muted" style={{fontSize:14}}>ឆ្នាំសិក្សា 2025-2026 (សកម្ម) · វគ្គទី 2: មេសា - កក្កដា 2026</p>
              </div>
            </div>
          </div>
        )}

        {tab==='curriculum' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>កម្មវិធីសិក្សា</th><th>កម្រិត</th><th>ស្តង់ដារ</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['កម្មវិធីបឋមសិក្សាជាតិ','ថ្នាក់ទី 1-6','MoEYS Cambodia','សកម្ម'],
                  ['កម្មវិធីភាសាខ្មែរ','ថ្នាក់ទី 1-6','MoEYS Cambodia','សកម្ម'],
                  ['កម្មវិធីគណិតវិទ្យា','ថ្នាក់ទី 1-6','MoEYS Cambodia','សកម្ម'],
                  ['កម្មវិធីភាសាអង់គ្លេសបន្ថែម','ថ្នាក់ទី 4-6','កម្មវិធីសាលា','សកម្ម'],
                  ['កម្មវិធីព័ត៌មានវិទ្យាមូលដ្ឋាន','ថ្នាក់ទី 5-6','កម្មវិធីសាលា','សាកល្បង'],
                ].map((r,i)=>(
                  <tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td className="muted">{r[2]}</td><td><Badge kind={r[3]==='សកម្ម'?'green':'warn'}>{r[3]}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='timetable' && (
          <div>
            <div className="toolbar">
              <select className="input" style={{width:'auto'}}><option>ថ្នាក់ទី 6A</option><option>ថ្នាក់ទី 6B</option><option>ថ្នាក់ទី 5A</option></select>
              <span className="muted">សប្តាហ៍ទី 2 — មិថុនា 2026</span>
            </div>
            <div className="table-wrap">
              <table className="table timetable">
                <thead><tr><th>ម៉ោង</th><th>ច័ន្ទ</th><th>អង្គារ</th><th>ពុធ</th><th>ព្រហស្បតិ៍</th><th>សុក្រ</th></tr></thead>
                <tbody>
                  {[
                    ['07:00 - 08:00','ភាសាខ្មែរ','គណិតវិទ្យា','ភាសាខ្មែរ','គណិតវិទ្យា','ភាសាខ្មែរ'],
                    ['08:00 - 09:00','គណិតវិទ្យា','ភាសាខ្មែរ','វិទ្យាសាស្ត្រ','សិក្សាសង្គម','គណិតវិទ្យា'],
                    ['09:00 - 09:15','សម្រាក','សម្រាក','សម្រាក','សម្រាក','សម្រាក'],
                    ['09:15 - 10:15','វិទ្យាសាស្ត្រ','ភាសាអង់គ្លេស','គណិតវិទ្យា','ភាសាអង់គ្លេស','វិទ្យាសាស្ត្រ'],
                    ['10:15 - 11:15','សិក្សាសង្គម','វិទ្យាសាស្ត្រ','ភាសាអង់គ្លេស','កីឡា','សិល្បៈ'],
                  ].map((row,i)=>(
                    <tr key={i}><td className="muted" style={{whiteSpace:'nowrap'}}>{row[0]}</td>{row.slice(1).map((cell,j)=><td key={j} className={cell==='សម្រាក'?'break-cell':'name-cell'}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab==='exams' && (
          <div className="two-col">
            <div>
              <h3 className="card-title">កាលវិភាគប្រឡង</h3>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>ការប្រឡង</th><th>កាលបរិច្ឆេទ</th><th>ថ្នាក់</th><th>ស្ថានភាព</th></tr></thead>
                  <tbody>
                    {EXAMS.map(e=>(
                      <tr key={e.name}><td className="name-cell">{e.name}</td><td className="muted">{e.date}</td><td>{e.class}</td><td><Badge kind={e.status==='ជិតមកដល់'?'warn':e.status==='បានកំណត់'?'blue':'gray'}>{e.status}</Badge></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="card-title">ការដាក់ពិន្ទុ (តាម MoEYS)</h3>
              <div className="info-card">
                <ul className="check-list">
                  <li><strong>A (ល្អណាស់):</strong> 85 - 100</li>
                  <li><strong>B (ល្អ):</strong> 70 - 84</li>
                  <li><strong>C (មធ្យម):</strong> 50 - 69</li>
                  <li><strong>D (ខ្សោយ):</strong> 35 - 49</li>
                  <li><strong>E (ខ្សោយណាស់):</strong> 0 - 34</li>
                </ul>
                <p className="muted" style={{marginTop:12,fontSize:13}}>* គំរូនេះត្រូវបានរៀបចំតាមគោលការណ៍វាយតម្លៃទូទៅ។ សូមកែសម្រួលតាមស្តង់ដារ MoEYS ជាក់ស្តែងរបស់សាលា។</p>
              </div>
            </div>
          </div>
        )}

        {tab==='reportcards' && (
          <div>
            <p className="muted" style={{marginBottom:12}}>គំរូរបាយការណ៍លទ្ធផលសិក្សា (សន្លឹកពិន្ទុ) — សុខ សុភា / ឆមាសទី 1</p>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>មុខវិជ្ជា</th><th>ពិន្ទុ</th><th>និទ្ទេស</th><th>ចំណាំ</th></tr></thead>
                <tbody>
                  {REPORT_CARDS.map(r=>(<tr key={r.subject}><td className="name-cell">{r.subject}</td><td>{r.score}</td><td><Badge kind={r.score>=85?'green':r.score>=75?'blue':'warn'}>{r.grade}</Badge></td><td className="muted">{r.remark}</td></tr>))}
                </tbody>
              </table>
            </div>
            <div className="form-actions" style={{marginTop:14}}>
              <button className="btn primary" onClick={()=>window.print()}>🖨️ បោះពុម្ព / Export PDF</button>
              <button className="btn ghost">នាំចេញ CSV</button>
            </div>
          </div>
        )}

        {tab==='assignments' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>កិច្ចការ</th><th>មុខវិជ្ជា</th><th>ថ្នាក់</th><th>ផ្តល់ថ្ងៃ</th><th>កំណត់ส่ง</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['លំហាត់គណិតវិទ្យា បទ 5','គណិតវិទ្យា','ថ្នាក់ទី 6A','2026-06-06','2026-06-10','កំពុងដំណើរការ'],
                  ['សំណេរអត្ថបទ អំពីបរិស្ថាន','ភាសាខ្មែរ','ថ្នាក់ទី 5B','2026-06-04','2026-06-09','ជិតដល់កំណត់'],
                  ['ពិសោធន៍វិទ្យាសាស្ត្រ','វិទ្យាសាស្ត្រ','ថ្នាក់ទី 6A','2026-06-01','2026-06-08','បានប្រមូល'],
                  ['អានអង់គ្លេស Unit 7','ភាសាអង់គ្លេស','ថ្នាក់ទី 4A','2026-06-07','2026-06-12','កំពុងដំណើរការ'],
                ].map((r,i)=>(
                  <tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="muted">{r[3]}</td><td className="muted">{r[4]}</td>
                    <td><Badge kind={r[5]==='បានប្រមូល'?'green':r[5]==='ជិតដល់កំណត់'?'warn':'blue'}>{r[5]}</Badge></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function Finance() {
  const [tab, setTab] = useState('fees');
  const totalDue = FEE_ROWS.reduce((a,r)=>a+r.due,0);
  const totalPaid = FEE_ROWS.reduce((a,r)=>a+r.paid,0);
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 05</p>
          <h1 className="page-title">ការគ្រប់គ្រងហិរញ្ញវត្ថុ និងថ្លៃសិក្សា</h1>
          <p className="page-desc">ថ្លៃសិក្សា ការបង់ប្រាក់ ប្រាក់បៀវត្ស ចំណាយ និងរបាយការណ៍ហិរញ្ញវត្ថុ</p>
        </div>
        <div className="page-header-actions"><button className="btn primary">+ កត់ត្រាការបង់ប្រាក់</button></div>
      </div>
      <div className="stats-grid four">
        <StatCard s={{icon:'💵',label:'បានទទួលខែនេះ',value:'$'+totalPaid, note:'ពីសិស្ស 5 នាក់ (គំរូ)', color:'#2f855a'}} />
        <StatCard s={{icon:'⏳',label:'នៅជំពាក់',value:'$'+totalDue, note:'ត្រូវតាមដាន', color:'#c53030'}} />
        <StatCard s={{icon:'👩‍🏫',label:'ប្រាក់បៀវត្សខែនេះ',value:'$18,500', note:'បានដាក់ពេល', color:'#2b6cb0'}} />
        <StatCard s={{icon:'📉',label:'ចំណាយផ្សេងៗ',value:'$2,480', note:'ខែមិថុនា', color:'#b7791f'}} />
      </div>
      <div className="panel">
        <div className="tabs">
          {[['fees','ថ្លៃសិក្សាសិស្ស'],['structure','ប្រភេទ/រចនាសម្ព័ន្ធថ្លៃ'],['salary','ប្រាក់បៀវត្ស'],['expenses','ចំណាយ'],['report','របាយការណ៍ហិរញ្ញវត្ថុ']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='fees' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>សិស្ស</th><th>ថ្នាក់</th><th>សរុប</th><th>បានបង់</th><th>នៅជំពាក់</th><th>ស្ថានភាព</th><th>សកម្មភាព</th></tr></thead>
              <tbody>
                {FEE_ROWS.map(r=>(
                  <tr key={r.student}>
                    <td className="name-cell">{r.student}</td><td>{r.grade}</td>
                    <td>${r.total}</td><td style={{color:'#2f855a'}}>${r.paid}</td>
                    <td style={{color:r.due? '#c53030':'#718096'}}>${r.due}</td>
                    <td><Badge kind={r.status==='បានបង់រួច'?'green':r.status==='បង់មួយផ្នែក'?'warn':'red'}>{r.status}</Badge></td>
                    <td><button className="btn ghost small" onClick={()=>alert('បង្កាន់ដៃ (Demo): '+r.student+' — បានបង់ $'+r.paid)}>បង្កាន់ដៃ</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='structure' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ប្រភេទថ្លៃ</th><th>ថ្នាក់ទី 1-3</th><th>ថ្នាក់ទី 4-6</th><th>កំណត់</th><th>ចំណាំ</th></tr></thead>
              <tbody>
                {[
                  ['ថ្លៃសិក្សាប្រចាំខែ','$30','$40','រាល់ខែ','បង់មុនថ្ងៃទី 10'],
                  ['ថ្លៃចុះឈ្មោះ','$20','$20','ដើមឆ្នាំ','ម្តង/ឆ្នាំ'],
                  ['ថ្លៃសម្ភារៈសិក្សា','$15','$20','ដើមឆ្នាំ','សៀវភៅ/ឯកសារ'],
                  ['ថ្លៃប្រឡង','$5','$5','មុនប្រឡង','តាមឆមាស'],
                  ['ថ្លៃឯកសណ្ឋាន','$25','$25','ដើមឆ្នាំ','ស្រេចចិត្ត'],
                ].map((r,i)=>(<tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td className="muted">{r[4]}</td></tr>))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='salary' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>បុគ្គលិក</th><th>តួនាទី</th><th>ប្រាក់ខែគោល</th><th>បន្ថែម</th><th>សរុប</th><th>ខែ</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['លោក គឹម សុវណ្ណ','នាយក','$450','$50','$500','មិថុនា 2026','បានបង់'],
                  ['លោកស្រី មាស ចន្ទនី','គ្រូបង្រៀន','$320','$30','$350','មិថុនា 2026','បានបង់'],
                  ['លោក រិទ្ធី សុភ័ក្រ','គ្រូបង្រៀន','$320','$20','$340','មិថុនា 2026','បានបង់'],
                  ['លោកស្រី ស្រីមុំ វណ្ណា','គ្រូបង្រៀន','$300','$0','$300','មិថុនា 2026','រង់ចាំ'],
                  ['លោក ជា ប៊ុនថុង','គណនេយ្យ','$280','$20','$300','មិថុនា 2026','បានបង់'],
                ].map((r,i)=>(<tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td className="name-cell">{r[4]}</td><td className="muted">{r[5]}</td><td><Badge kind={r[6]==='បានបង់'?'green':'warn'}>{r[6]}</Badge></td></tr>))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='expenses' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>កាលបរិច្ឆេទ</th><th>ចំណាយ</th><th>ប្រភេទ</th><th>ចំនួនទឹកប្រាក់</th></tr></thead>
              <tbody>
                {EXPENSES.map((e,i)=>(<tr key={i}><td className="muted">{e.date}</td><td className="name-cell">{e.item}</td><td><Badge kind="gray">{e.cat}</Badge></td><td style={{color:'#c53030',fontWeight:600}}>${e.amount.toLocaleString()}</td></tr>))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='report' && (
          <div>
            <div className="stats-grid" style={{marginBottom:16}}>
              <div className="summary-box accent"><span className="muted">ចំណូល (គំរូ)</span><strong className="big-num" style={{color:'#2f855a'}}>$5,240</strong><span className="muted">ខែមិថុនា</span></div>
              <div className="summary-box accent"><span className="muted">ចំណាយសរុប</span><strong className="big-num" style={{color:'#c53030'}}>$20,980</strong><span className="muted">ខែមិថុនា</span></div>
              <div className="summary-box accent"><span className="muted">ប្រាក់បៀវត្ស</span><strong className="big-num">$18,500</strong><span className="muted">ចំណាយធំបំផុត</span></div>
              <div className="summary-box accent"><span className="muted">អត្រាប្រមូលថ្លៃ</span><strong className="big-num" style={{color:'#2b6cb0'}}>62%</strong><span className="muted">នៃថ្លៃដែលត្រូវបង់</span></div>
            </div>
            <div className="info-card">
              <h3 className="card-title">សង្ខេបហិរញ្ញវត្ថុ</h3>
              <p className="muted">របាយការណ៍នេះជាគំរូសម្រាប់បង្ហាញ។ ក្នុងប្រព័ន្ធពិត ទិន្នន័យនឹងទាញមកពីមូលដ្ឋានទិន្នន័យ ហើយអាចនាំចេញជា PDF/CSV និងភ្ជាប់ជាមួយ FMIS (តាមសិទ្ធិ/ការអនុញ្ញាតរបស់ MoEYS)។</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Communication() {
  const [tab, setTab] = useState('announcements');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 06</p>
          <h1 className="page-title">ការទំនាក់ទំនង</h1>
          <p className="page-desc">ប្រកាស សារ មាតាបិតា-គ្រូ ការជូនដំណឹង និងព្រឹត្តិការណ៍</p>
        </div>
        <div className="page-header-actions"><button className="btn primary">+ បង្កើតសេចក្តីជូនដំណឹង</button></div>
      </div>

      <div className="panel">
        <div className="tabs">
          {[['announcements','ប្រកាស / ជូនដំណឹង'],['messages','សារ មាតាបិតា-គ្រូ'],['notifications','SMS / Push'],['events','ប្រតិទិនព្រឹត្តិការណ៍']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='announcements' && (
          <div className="announce-list">
            {ANNOUNCEMENTS.map((a,i)=>(
              <div className="announce-card" key={i}>
                <div className="announce-top">
                  <h3 className="announce-title">{a.title}</h3>
                  <Badge kind="blue">{a.audience}</Badge>
                </div>
                <p className="announce-body">{a.body}</p>
                <div className="announce-meta muted">📅 {a.date} · ផ្សព្វផ្សាយដោយ អ្នកគ្រប់គ្រង</div>
              </div>
            ))}
          </div>
        )}

        {tab==='messages' && (
          <div className="message-layout">
            <div className="message-list">
              {[
                { from:'លោកស្រី សុខ វិច្ឆិកា', who:'មាតាបិតា សុខ សុភា', msg:'សូមសួរអំពីលទ្ធផលប្រឡងរបស់កូនខ្ញុំ។', time:'08:30', unread:true },
                { from:'លោក ចាន់ សុផល', who:'មាតាបិតា ចាន់ ដារ៉ា', msg:'ស្អែកកូនខ្ញុំសុំច្បាប់មួយថ្ងៃ។', time:'ម្សិលមិញ', unread:false },
                { from:'លោកស្រី លី សុវណ្ណ', who:'មាតាបិតា លី ម៉ាលី', msg:'អរគុណលោកគ្រូសម្រាប់ព័ត៌មាន។', time:'07 មិថុនា', unread:false },
              ].map((m,i)=>(
                <div className={`message-item ${m.unread?'unread':''}`} key={i}>
                  <div className="avatar small">{m.from.replace('លោកស្រី ','').replace('លោក ','').charAt(0)}</div>
                  <div className="message-body">
                    <div className="message-top"><span className="name-cell">{m.from}</span><span className="muted" style={{fontSize:12}}>{m.time}</span></div>
                    <div className="muted" style={{fontSize:12}}>{m.who}</div>
                    <div className="message-preview">{m.msg}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="message-compose">
              <h3 className="card-title">ផ្ញើសារថ្មី</h3>
              <label className="field"><span>ទៅកាន់</span><select className="input"><option>មាតាបិតា សុខ សុភា</option><option>មាតាបិតា ចាន់ ដារ៉ា</option><option>គ្រូទាំងអស់</option></select></label>
              <label className="field"><span>សារ</span><textarea className="input" rows="6" placeholder="សរសេរសាររបស់អ្នក..." /></label>
              <button className="btn primary" onClick={()=>alert('សារត្រូវបានផ្ញើ (Demo)')}>ផ្ញើសារ</button>
            </div>
          </div>
        )}

        {tab==='notifications' && (
          <div className="two-col">
            <div className="form-card">
              <h3 className="card-title">ផ្ញើការជូនដំណឹង SMS / Push</h3>
              <label className="field"><span>អ្នកទទួល</span><select className="input"><option>មាតាបិតាទាំងអស់</option><option>មាតាបិតាថ្នាក់ទី 6</option><option>គ្រូទាំងអស់</option><option>ក្រុមផ្ទាល់ខ្លួន</option></select></label>
              <label className="field"><span>ឆានែល</span><select className="input"><option>Push Notification</option><option>SMS</option><option>Push + SMS</option></select></label>
              <label className="field"><span>មាតិកា</span><textarea className="input" rows="5" placeholder="សរសេរសារជូនដំណឹង..." /></label>
              <button className="btn primary" onClick={()=>alert('ការជូនដំណឹងត្រូវបានផ្ញើ (Demo)')}>ផ្ញើការជូនដំណឹង</button>
            </div>
            <div className="info-card">
              <h3 className="card-title">ប្រវត្តិជូនដំណឹងថ្មីៗ</h3>
              <ul className="simple-list">
                <li><span>រំលឹកថ្លៃសិក្សាខែមិថុនា</span><Badge kind="green">បានផ្ញើ</Badge></li>
                <li><span>ប្រកាសប្រឡងឆមាសទី 2</span><Badge kind="green">បានផ្ញើ</Badge></li>
                <li><span>កិច្ចប្រជុំមាតាបិតា</span><Badge kind="green">បានផ្ញើ</Badge></li>
                <li><span>ការឈប់សម្រាកវិសាខបូជា</span><Badge kind="blue">បានកំណត់ពេល</Badge></li>
              </ul>
            </div>
          </div>
        )}

        {tab==='events' && (
          <div className="two-col">
            <div>
              <h3 className="card-title">ព្រឹត្តិការណ៍ខាងមុខ</h3>
              <div className="announce-list">
                {[
                  { date:'08 មិថុនា 2026', title:'កិច្ចប្រជុំមាតាបិតាថ្នាក់ទី 6', place:'សាលប្រជុំ' },
                  { date:'15 មិថុនា 2026', title:'ចាប់ផ្តើមប្រឡងឆមាសទី 2', place:'បន្ទប់ប្រឡង' },
                  { date:'20 មិថុនា 2026', title:'បុណ្យវិសាខបូជា (ឈប់សម្រាក)', place:'—' },
                  { date:'28 មិថុនា 2026', title:'ប្រគល់របាយការណ៍លទ្ធផលសិក្សា', place:'ការិយាល័យសាលា' },
                ].map((e,i)=>(
                  <div className="event-row" key={i}>
                    <div className="event-date">{e.date}</div>
                    <div>
                      <div className="name-cell">{e.title}</div>
                      <div className="muted" style={{fontSize:13}}>📍 {e.place}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel-sub">
              <h3 className="card-title">ប្រតិទិន</h3>
              <MiniCalendar />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Reports() {
  const [tab, setTab] = useState('attendance');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 07</p>
          <h1 className="page-title">របាយការណ៍ និងការវិភាគទិន្នន័យ</h1>
          <p className="page-desc">របាយការណ៍វត្តមាន លទ្ធផលសិក្សា ហិរញ្ញវត្ថុ និងស្ថិតិចុះឈ្មោះ</p>
        </div>
        <div className="page-header-actions">
          <button className="btn ghost" onClick={()=>alert('នាំចេញ CSV (Demo)')}>⬇ CSV</button>
          <button className="btn ghost" onClick={()=>window.print()}>🖨 PDF / Print</button>
        </div>
      </div>

      <div className="panel">
        <div className="tabs">
          {[['attendance','វត្តមាន'],['academic','លទ្ធផលសិក្សា'],['finance','ហិរញ្ញវត្ថុ'],['enrollment','ចុះឈ្មោះ'],['custom','របាយការណ៍តាមតម្រូវការ']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='attendance' && (
          <div>
            <div className="two-col" style={{marginBottom:16}}>
              <div>
                <h3 className="card-title">វត្តមានសិស្សប្រចាំសប្តាហ៍</h3>
                <AttendanceChart />
              </div>
              <div>
                <h3 className="card-title">សង្ខេបវត្តមាន</h3>
                <div className="summary-stack">
                  <div className="summary-row"><span>វត្តមានសិស្សមធ្យម</span><strong style={{color:'#2f855a'}}>96.4%</strong></div>
                  <div className="summary-row"><span>វត្តមានបុគ្គលិកមធ្យម</span><strong style={{color:'#2f855a'}}>98.8%</strong></div>
                  <div className="summary-row"><span>អវត្តមានសិស្ស (ថ្ងៃនេះ)</span><strong style={{color:'#c53030'}}>45 នាក់</strong></div>
                  <div className="summary-row"><span>សុំច្បាប់</span><strong style={{color:'#b7791f'}}>12 នាក់</strong></div>
                  <div className="summary-row"><span>មកយឺត</span><strong style={{color:'#b7791f'}}>8 នាក់</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab==='academic' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ថ្នាក់</th><th>សិស្ស</th><th>មធ្យមភាគថ្នាក់</th><th>អត្រាជាប់</th><th>ល្អណាស់ (A)</th><th>ត្រូវកែលម្អ</th></tr></thead>
              <tbody>
                {[
                  ['ថ្នាក់ទី 6A',33,82.4,'100%','24%','0%'],
                  ['ថ្នាក់ទី 6B',32,79.1,'97%','18%','3%'],
                  ['ថ្នាក់ទី 5A',34,77.8,'94%','15%','6%'],
                  ['ថ្នាក់ទី 4A',35,75.2,'91%','12%','9%'],
                ].map((r,i)=>(<tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td style={{color:'#2f855a'}}>{r[3]}</td><td>{r[4]}</td><td style={{color:'#c53030'}}>{r[5]}</td></tr>))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='finance' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ខែ</th><th>ចំណូលថ្លៃសិក្សា</th><th>ប្រាក់បៀវត្ស</th><th>ចំណាយផ្សេងៗ</th><th>សមតុល្យ</th></tr></thead>
              <tbody>
                {[
                  ['មករា 2026','$14,200','$18,200','$1,800','-$5,800'],
                  ['កុម្ភៈ 2026','$15,100','$18,200','$1,200','-$4,300'],
                  ['មីនា 2026','$15,800','$18,200','$2,100','-$4,500'],
                  ['មេសា 2026','$14,900','$18,500','$1,900','-$5,500'],
                  ['ឧសភា 2026','$16,200','$18,500','$1,600','-$3,900'],
                  ['មិថុនា 2026','$5,240','$18,500','$2,480','-$15,740'],
                ].map((r,i)=>(
                  <tr key={i}><td className="name-cell">{r[0]}</td><td style={{color:'#2f855a'}}>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                    <td style={{color:r[4].startsWith('-')?'#c53030':'#2f855a',fontWeight:600}}>{r[4]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='enrollment' && (
          <div className="two-col">
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>ថ្នាក់</th><th>ស្រី</th><th>ប្រុស</th><th>សរុប</th></tr></thead>
                <tbody>
                  {[
                    ['ថ្នាក់ទី 1',62,58,120],['ថ្នាក់ទី 2',60,55,115],['ថ្នាក់ទី 3',59,59,118],
                    ['ថ្នាក់ទី 4',50,46,96],['ថ្នាក់ទី 5',48,46,94],['ថ្នាក់ទី 6',47,45,92],
                  ].map((r,i)=>(<tr key={i}><td className="name-cell">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><strong>{r[3]}</strong></td></tr>))}
                  <tr className="total-row"><td className="name-cell">សរុប</td><td>326</td><td>309</td><td><strong>635</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div className="info-card">
              <h3 className="card-title">ស្ថិតិចុះឈ្មោះ</h3>
              <div className="summary-stack">
                <div className="summary-row"><span>សិស្សសរុបទាំងអស់</span><strong>1,248</strong></div>
                <div className="summary-row"><span>សិស្សស្រី</span><strong>642 (51.4%)</strong></div>
                <div className="summary-row"><span>សិស្សប្រុស</span><strong>606 (48.6%)</strong></div>
                <div className="summary-row"><span>ចុះឈ្មោះថ្មីឆ្នាំនេះ</span><strong style={{color:'#2f855a'}}>+124</strong></div>
                <div className="summary-row"><span>ឈប់រៀន/ផ្លាស់ចេញ</span><strong style={{color:'#c53030'}}>18</strong></div>
              </div>
              <p className="muted" style={{marginTop:14,fontSize:13}}>* ទិន្នន័យគំរូសម្រាប់បង្ហាញ។ អាចនាំចេញជាទម្រង់ CSV/PDF។</p>
            </div>
          </div>
        )}

        {tab==='custom' && (
          <div className="form-card" style={{maxWidth:720}}>
            <h3 className="card-title">បង្កើតរបាយការណ៍តាមតម្រូវការ</h3>
            <div className="form-grid">
              <label className="field"><span>ប្រភេទរបាយការណ៍</span><select className="input"><option>វត្តមានសិស្ស</option><option>លទ្ធផលសិក្សា</option><option>ហិរញ្ញវត្ថុ</option><option>ចុះឈ្មោះ</option><option>បុគ្គលិក</option></select></label>
              <label className="field"><span>ថ្នាក់/ផ្នែក</span><select className="input"><option>ទាំងអស់</option><option>ថ្នាក់ទី 6</option><option>ថ្នាក់ទី 5</option><option>ថ្នាក់ទី 4</option></select></label>
              <label className="field"><span>ចាប់ពីថ្ងៃ</span><input className="input" type="date" defaultValue="2026-06-01" /></label>
              <label className="field"><span>ដល់ថ្ងៃ</span><input className="input" type="date" defaultValue="2026-06-08" /></label>
              <label className="field"><span>ទម្រង់នាំចេញ</span><select className="input"><option>PDF</option><option>CSV</option><option>បង្ហាញលើអេក្រង់</option></select></label>
              <label className="field"><span>ភាសា</span><select className="input"><option>ខ្មែរ</option><option>English</option><option>ខ្មែរ + English</option></select></label>
            </div>
            <div className="form-actions">
              <button className="btn primary" onClick={()=>alert('របាយការណ៍កំពុងបង្កើត (Demo)')}>បង្កើតរបាយការណ៍</button>
              <button className="btn ghost">កំណត់ឡើងវិញ</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Administration() {
  const [tab, setTab] = useState('school');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 08</p>
          <h1 className="page-title">ការគ្រប់គ្រងប្រព័ន្ធ</h1>
          <p className="page-desc">ព័ត៌មានសាលា អ្នកប្រើប្រាស់ ការកំណត់ ការភ្ជាប់ប្រព័ន្ធ និងកំណត់ត្រាសកម្មភាព</p>
        </div>
      </div>

      <div className="panel">
        <div className="tabs">
          {[['school','ព័ត៌មានសាលា'],['users','អ្នកប្រើប្រាស់ & តួនាទី'],['session','ឆ្នាំសិក្សា'],['data','នាំចូល/នាំចេញ'],['integrations','ការភ្ជាប់ប្រព័ន្ធ'],['audit','Audit Logs']].map(([id,l])=>(
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {tab==='school' && (
          <div className="form-card" style={{maxWidth:820}}>
            <h3 className="card-title">ព័ត៌មាន និងការកំណត់របស់សាលា</h3>
            <div className="form-grid">
              <label className="field full"><span>ឈ្មោះសាលា (ខ្មែរ)</span><input className="input" defaultValue="សាលាបឋមសិក្សា គំរូកម្ពុជា" /></label>
              <label className="field full"><span>School Name (English)</span><input className="input" defaultValue="Cambodia Model Primary School" /></label>
              <label className="field"><span>លេខកូដសាលា (MoEYS)</span><input className="input" placeholder="បញ្ចូលលេខកូដសាលា" /></label>
              <label className="field"><span>ប្រភេទសាលា</span><select className="input"><option>សាលារដ្ឋ</option><option>សាលាឯកជន</option><option>អង្គការ</option></select></label>
              <label className="field"><span>ខេត្ត/រាជធានី</span><input className="input" placeholder="ភ្នំពេញ" /></label>
              <label className="field"><span>ស្រុក/ខណ្ឌ</span><input className="input" placeholder="ខណ្ឌ..." /></label>
              <label className="field"><span>ទូរស័ព្ទ</span><input className="input" placeholder="023 xxx xxx" /></label>
              <label className="field"><span>អ៊ីមែល</span><input className="input" placeholder="school@example.edu.kh" /></label>
              <label className="field full"><span>អាសយដ្ឋាន</span><input className="input" placeholder="ភូមិ ឃុំ/សង្កាត់ ស្រុក/ខណ្ឌ ខេត្ត/រាជធានី" /></label>
            </div>
            <div className="form-actions">
              <button className="btn primary" onClick={()=>alert('ការកំណត់ត្រូវបានរក្សាទុក (Demo)')}>រក្សាទុក</button>
            </div>
          </div>
        )}

        {tab==='users' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ឈ្មោះអ្នកប្រើ</th><th>ឈ្មោះពេញ</th><th>តួនាទី</th><th>អ៊ីមែល/ទូរស័ព្ទ</th><th>ស្ថានភាព</th></tr></thead>
              <tbody>
                {[
                  ['admin','អ្នកគ្រប់គ្រងប្រព័ន្ធ','Admin','admin@school.edu.kh','សកម្ម'],
                  ['principal','លោក គឹម សុវណ្ណ','នាយកសាលា','012 900 001','សកម្ម'],
                  ['teacher.chandany','លោកស្រី មាស ចន្ទនី','គ្រូបង្រៀន','012 900 002','សកម្ម'],
                  ['accountant','លោក ជា ប៊ុនថុង','គណនេយ្យ','012 900 005','សកម្ម'],
                  ['parent.sopha','លោកស្រី សុខ វិច្ឆិកា','មាតាបិតា','012 345 678','សកម្ម'],
                ].map((r,i)=>(<tr key={i}><td className="muted">{r[0]}</td><td className="name-cell">{r[1]}</td><td><Badge kind={r[2]==='Admin'?'purple':r[2]==='នាយកសាលា'?'blue':'gray'}>{r[2]}</Badge></td><td className="muted">{r[3]}</td><td><Badge kind="green">{r[4]}</Badge></td></tr>))}
              </tbody>
            </table>
          </div>
        )}

        {tab==='session' && (
          <div className="two-col">
            <div className="form-card">
              <h3 className="card-title">ការកំណត់ឆ្នាំសិក្សា និងវគ្គសិក្សា</h3>
              <label className="field"><span>ឆ្នាំសិក្សាបច្ចុប្បន្ន</span><select className="input"><option>2025-2026 (សកម្ម)</option><option>2024-2025</option><option>2026-2027</option></select></label>
              <label className="field"><span>វគ្គសិក្សា</span><select className="input"><option>វគ្គទី 2 (មេសា - កក្កដា)</option><option>វគ្គទី 1 (វិច្ឆិកា - មីនា)</option></select></label>
              <label className="field"><span>ថ្ងៃចាប់ផ្តើម</span><input className="input" type="date" defaultValue="2026-04-01" /></label>
              <label className="field"><span>ថ្ងៃបញ្ចប់</span><input className="input" type="date" defaultValue="2026-07-31" /></label>
              <button className="btn primary" onClick={()=>alert('បានរក្សាទុក (Demo)')}>រក្សាទុក</button>
            </div>
            <div className="info-card">
              <h3 className="card-title">ឆ្នាំសិក្សាទាំងអស់</h3>
              <ul className="simple-list">
                <li><span>2025-2026</span><Badge kind="green">សកម្ម</Badge></li>
                <li><span>2024-2025</span><Badge kind="gray">បិទ</Badge></li>
                <li><span>2023-2024</span><Badge kind="gray">បិទ</Badge></li>
              </ul>
            </div>
          </div>
        )}

        {tab==='data' && (
          <div className="two-col">
            <div className="form-card">
              <h3 className="card-title">នាំចូលទិន្នន័យ (Import)</h3>
              <p className="muted" style={{marginBottom:12}}>គាំទ្រទម្រង់ CSV សម្រាប់សិស្ស បុគ្គលិក និងពិន្ទុ។</p>
              <div className="upload-box">
                <div style={{fontSize:28, marginBottom:8}}>📄</div>
                <div className="name-cell">ទម្លាក់ឯកសារ CSV នៅទីនេះ</div>
                <div className="muted" style={{fontSize:13}}>ឬចុចដើម្បីជ្រើសរើសឯកសារ</div>
              </div>
              <button className="btn primary" style={{marginTop:12}} onClick={()=>alert('Import (Demo) — សូមភ្ជាប់ backend ដើម្បីដំណើរការ។')}>នាំចូល</button>
            </div>
            <div className="form-card">
              <h3 className="card-title">នាំចេញទិន្នន័យ (Export)</h3>
              <p className="muted" style={{marginBottom:12}}>នាំចេញទិន្នន័យសម្រាប់បម្រុងទុក ឬរាយការណ៍។</p>
              <div className="export-options">
                {['បញ្ជីសិស្ស (CSV)', 'បញ្ជីបុគ្គលិក (CSV)', 'លទ្ធផលសិក្សា (CSV)', 'របាយការណ៍វត្តមាន (PDF)', 'ទិន្នន័យហិរញ្ញវត្ថុ (CSV)'].map(x=>(
                  <label key={x} className="check-row"><input type="checkbox" defaultChecked /> <span>{x}</span></label>
                ))}
              </div>
              <button className="btn primary" style={{marginTop:12}} onClick={()=>alert('Export (Demo)')}>នាំចេញ</button>
            </div>
          </div>
        )}

        {tab==='integrations' && (
          <div className="cards-grid">
            {[
              { name:'EMIS', full:'Education Management Information System', desc:'ប្រព័ន្ធព័ត៌មានគ្រប់គ្រងវិស័យអប់រំ — សម្រាប់ផ្ញើទិន្នន័យសិស្ស និងសាលាទៅ MoEYS។', status:'ត្រៀមភ្ជាប់', tone:'warn' },
              { name:'HRMIS', full:'Human Resource Management Information System', desc:'ប្រព័ន្ធព័ត៌មានគ្រប់គ្រងធនធានមនុស្ស — សម្រាប់ទិន្នន័យបុគ្គលិក/គ្រូបង្រៀន។', status:'ត្រៀមភ្ជាប់', tone:'warn' },
              { name:'FMIS', full:'Financial Management Information System', desc:'ប្រព័ន្ធព័ត៌មានគ្រប់គ្រងហិរញ្ញវត្ថុ — សម្រាប់របាយការណ៍ហិរញ្ញវត្ថុ និងថវិកា។', status:'ត្រៀមភ្ជាប់', tone:'warn' },
              { name:'SIS MoEYS', full:'Student Information System (MoEYS)', desc:'ប្រព័ន្ធព័ត៌មានសិស្សរបស់ MoEYS សម្រាប់សាលារដ្ឋ។', status:'ត្រៀមភ្ជាប់', tone:'warn' },
            ].map(s=>(
              <div className="person-card" key={s.name}>
                <div className="person-card-top">
                  <div className="avatar sq">{s.name.charAt(0)}</div>
                  <div style={{flex:1}}>
                    <div className="name-cell">{s.name}</div>
                    <div className="muted" style={{fontSize:12}}>{s.full}</div>
                  </div>
                  <Badge kind={s.tone}>{s.status}</Badge>
                </div>
                <p className="muted" style={{fontSize:13, marginTop:10}}>{s.desc}</p>
                <p className="muted" style={{fontSize:12, marginTop:10, fontStyle:'italic'}}>* ត្រូវការសិទ្ធិ/លក្ខខណ្ឌបច្ចេកទេសជាក់ស្តែងពី MoEYS។</p>
              </div>
            ))}
          </div>
        )}

        {tab==='audit' && (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>ពេលវេលា</th><th>អ្នកប្រើ</th><th>សកម្មភាព</th><th>លម្អិត</th></tr></thead>
              <tbody>
                {AUDIT_LOGS.map((l,i)=>(
                  <tr key={i}><td className="muted" style={{whiteSpace:'nowrap'}}>{l.time}</td><td className="name-cell">{l.user}</td><td>{l.action}</td><td className="muted">{l.detail}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function MobileApp() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 09</p>
          <h1 className="page-title">ការប្រើប្រាស់តាមកម្មវិធីទូរស័ព្ទ</h1>
          <p className="page-desc">សម្រាប់មាតាបិតា សិស្ស និងគ្រូបង្រៀន — ចូលប្រើបានគ្រប់ទីកន្លែង</p>
        </div>
      </div>

      <div className="mobile-showcase">
        <div className="mobile-features">
          <h3 className="card-title" style={{marginBottom:16}}>មុខងារសំខាន់ៗសម្រាប់ទូរស័ព្ទ</h3>
          <div className="feature-list">
            {[
              { icon:'✅', title:'ពិនិត្យវត្តមានសិស្ស', desc:'មាតាបិតាអាចមើលវត្តមានប្រចាំថ្ងៃ និងប្រវត្តិរបស់កូន។' },
              { icon:'📊', title:'ពិនិត្យពិន្ទុ និងលទ្ធផលសិក្សា', desc:'មើលពិន្ទុប្រឡង សន្លឹកពិន្ទុ និងរបាយការណ៍សិក្សា។' },
              { icon:'💳', title:'ពិនិត្យស្ថានភាពបង់ថ្លៃសិក្សា', desc:'មើលថ្លៃដែលបានបង់ នៅជំពាក់ និងប្រវត្តិបង្កាន់ដៃ។' },
              { icon:'🔔', title:'ទទួលព័ត៌មានជូនដំណឹង និងសារ', desc:'ទទួលការជូនដំណឹងពីសាលា និងសារពីគ្រូបង្រៀនភ្លាមៗ។' },
              { icon:'📝', title:'ស្នើសុំច្បាប់ / ជូនដំណឹងអវត្តមាន', desc:'មាតាបិតាអាចស្នើសុំច្បាប់ឈប់សម្រាក ឬជូនអវត្តមានកូន។' },
              { icon:'📅', title:'មើលកាលវិភាគ និងព្រឹត្តិការណ៍', desc:'មើលកាលវិភាគសិក្សា ប្រឡង និងព្រឹត្តិការណ៍សាលា។' },
            ].map((f)=>(
              <div className="feature-item" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <div className="name-cell">{f.title}</div>
                  <div className="muted" style={{fontSize:13}}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="phone-mockup">
          <div className="phone-frame">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="phone-status">9:41  &nbsp;&nbsp; LTE  🔋</div>
              <div className="phone-app-header">
                <div className="phone-app-title">សាលាគំរូកម្ពុជា</div>
                <div className="phone-app-sub">ស្វាគមន៍, លោកស្រី វិច្ឆិកា</div>
              </div>
              <div className="phone-card">
                <div className="phone-card-label">កូនរបស់អ្នក</div>
                <div className="phone-student">
                  <div className="avatar small">ស</div>
                  <div>
                    <div className="name-cell" style={{fontSize:13}}>សុខ សុភា</div>
                    <div className="muted" style={{fontSize:11}}>ថ្នាក់ទី 6A</div>
                  </div>
                  <Badge kind="green">វត្តមាន</Badge>
                </div>
              </div>
              <div className="phone-grid">
                <div className="phone-tile"><span>✅</span><small>វត្តមាន</small><strong>98%</strong></div>
                <div className="phone-tile"><span>📊</span><small>មធ្យមភាគ</small><strong>83.6</strong></div>
                <div className="phone-tile"><span>💳</span><small>ថ្លៃសិក្សា</small><strong style={{color:'#2f855a'}}>បានបង់</strong></div>
                <div className="phone-tile"><span>🔔</span><small>ជូនដំណឹង</small><strong>3</strong></div>
              </div>
              <div className="phone-card">
                <div className="phone-card-label">ការជូនដំណឹងថ្មី</div>
                <div className="phone-notice">📣 ប្រឡងឆមាសទី 2 ចាប់ផ្តើមថ្ងៃទី 15 មិថុនា</div>
                <div className="phone-notice">📅 កិច្ចប្រជុំមាតាបិតា ថ្ងៃទី 8 មិថុនា</div>
              </div>
              <div className="phone-nav">
                <span className="active">🏠</span><span>📊</span><span>💳</span><span>🔔</span><span>👤</span>
              </div>
            </div>
          </div>
          <p className="muted" style={{textAlign:'center', marginTop:12, fontSize:13}}>គំរូផ្ទាំងកម្មវិធីទូរស័ព្ទ (Mobile App Preview)</p>
        </div>
      </div>

      <div className="panel" style={{marginTop:20}}>
        <SectionHead title="ចំណុចសំខាន់ៗសម្រាប់បរិបទកម្ពុជា" sub="Cambodia-Specific Notes" />
        <div className="cards-grid">
          <div className="info-card">
            <h3 className="card-title">🏫 WikiSchool / EduCheck</h3>
            <p className="muted">ជាប្រព័ន្ធដែលត្រូវបានរៀបចំឡើងសម្រាប់គាំទ្រដំណើរការគ្រប់គ្រងសាលារៀន។ ប្រព័ន្ធនេះអាចរចនាឱ្យបំពេញបន្ថែមលើលំហូរការងារទាំងនេះ។</p>
          </div>
          <div className="info-card">
            <h3 className="card-title">🗂️ SIS MoEYS</h3>
            <p className="muted">ប្រព័ន្ធព័ត៌មានសិស្សរបស់ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) ដែលគាំទ្រការគ្រប់គ្រងសាលារៀនរដ្ឋ។ ការភ្ជាប់គួរអនុវត្តតាមលក្ខខណ្ឌផ្លូវការ។</p>
          </div>
          <div className="info-card">
            <h3 className="card-title">🔗 EMIS Master Plan</h3>
            <p className="muted">ផ្តោតលើការធ្វើសមាហរណកម្មទិន្នន័យជាមួយប្រព័ន្ធ HRMIS និង FMIS ដើម្បីបង្កើនប្រសិទ្ធភាពគ្រប់គ្រងទិន្នន័យអប់រំថ្នាក់ជាតិ។</p>
          </div>
        </div>
        <div className="note-box">
          <strong>ចំណាំ៖</strong> ការគាំទ្រស្តង់ដារ MoEYS និងការភ្ជាប់ជាមួយប្រព័ន្ធ EMIS, HRMIS និង FMIS គួរតែត្រូវបានបញ្ជាក់តាមលក្ខខណ្ឌបច្ចេកទេស និងសិទ្ធិភ្ជាប់ប្រព័ន្ធជាក់ស្តែង។
        </div>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (active) {
      case 'dashboard': return <Dashboard onNavigate={setActive} />;
      case 'students': return <Students />;
      case 'staff': return <Staff />;
      case 'academics': return <Academics />;
      case 'finance': return <Finance />;
      case 'communication': return <Communication />;
      case 'reports': return <Reports />;
      case 'admin': return <Administration />;
      case 'mobile': return <MobileApp />;
      default: return <Dashboard onNavigate={setActive} />;
    }
  };

  const activeNav = NAV.find(n => n.id === active);

  return (
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">🏫</div>
          <div className="brand-text">
            <div className="brand-name">SMS Cambodia</div>
            <div className="brand-sub">ប្រព័ន្ធគ្រប់គ្រងសាលារៀន</div>
          </div>
        </div>

        <nav className="nav">
          <div className="nav-section">ម៉ឺនុយមេ</div>
          {NAV.map(item => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => { setActive(item.id); setSidebarOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-labels">
                <span className="nav-label">{item.label}</span>
                <span className="nav-sub">{item.sub}</span>
              </span>
            </button>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="sidebar-foot-card">
            <div className="sf-title">ស្តង់ដារ MoEYS</div>
            <div className="sf-desc">គាំទ្រតាមគោលការណ៍ក្រសួងអប់រំ យុវជន និងកីឡា</div>
          </div>
          <div className="sidebar-version">v1.0.0 · Demo</div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setSidebarOpen(v => !v)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
          <div className="topbar-left">
            <div className="breadcrumb">
              <span className="muted">ទំព័រដើម</span>
              <span className="muted">/</span>
              <span className="breadcrumb-current">{activeNav?.label}</span>
            </div>
          </div>
          <div className="topbar-right">
            <div className="topbar-lang">ខ្មែរ | EN</div>
            <button className="icon-btn" title="Notifications" onClick={() => setActive('communication')}>🔔<span className="notif-dot"></span></button>
            <div className="user-chip">
              <div className="avatar small">A</div>
              <div className="user-chip-text">
                <span className="user-name">Admin</span>
                <span className="user-role">អ្នកគ្រប់គ្រង</span>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          {renderPage()}
        </main>

        <footer className="footer">
          <span>© 2026 ប្រព័ន្ធគ្រប់គ្រងសាលារៀនកម្ពុជា (School Management System – Cambodia)</span>
          <span className="muted">គំរូ Front-End Demo · សម្រាប់បរិបទអប់រំនៅកម្ពុជា</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
