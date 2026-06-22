// ─── Employees ───────────────────────────────────────────────────────────────

export const MOCK_EMPLOYEES = [
  { id: "e1",  name: "Priya Sharma",    email: "priya@acmecorp.com",    department: "Engineering",  designation: "Senior Engineer",    branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43210", joinDate: "2021-03-15", reportsTo: "Rahul Verma",  avatarSrc: undefined as undefined | string, salary: 120000, riskLevel: "low"    as const },
  { id: "e2",  name: "Rahul Verma",     email: "rahul@acmecorp.com",    department: "Engineering",  designation: "Engineering Manager", branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43211", joinDate: "2019-07-01", reportsTo: "CEO",          avatarSrc: undefined, salary: 200000, riskLevel: "low"    as const },
  { id: "e3",  name: "Ananya Iyer",     email: "ananya@acmecorp.com",   department: "HR",           designation: "HR Manager",          branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43212", joinDate: "2020-01-10", reportsTo: "CEO",          avatarSrc: undefined, salary: 140000, riskLevel: "low"    as const },
  { id: "e4",  name: "Karan Mehta",     email: "karan@acmecorp.com",    department: "Sales",        designation: "Sales Executive",     branch: "Delhi Office", status: "active",    phone: "+91 98765 43213", joinDate: "2022-06-20", reportsTo: "Neha Singh",   avatarSrc: undefined, salary:  80000, riskLevel: "high"   as const },
  { id: "e5",  name: "Neha Singh",      email: "neha@acmecorp.com",     department: "Sales",        designation: "Sales Manager",       branch: "Delhi Office", status: "active",    phone: "+91 98765 43214", joinDate: "2020-09-05", reportsTo: "CEO",          avatarSrc: undefined, salary: 160000, riskLevel: "medium" as const },
  { id: "e6",  name: "Vikram Joshi",    email: "vikram@acmecorp.com",   department: "Engineering",  designation: "Software Engineer",   branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43215", joinDate: "2023-01-03", reportsTo: "Rahul Verma",  avatarSrc: undefined, salary:  95000, riskLevel: "low"    as const },
  { id: "e7",  name: "Divya Nair",      email: "divya@acmecorp.com",    department: "Design",       designation: "UX Designer",         branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43216", joinDate: "2022-03-14", reportsTo: "Rahul Verma",  avatarSrc: undefined, salary: 110000, riskLevel: "low"    as const },
  { id: "e8",  name: "Arjun Patel",     email: "arjun@acmecorp.com",    department: "Finance",      designation: "Finance Analyst",     branch: "Mumbai HQ",    status: "active",    phone: "+91 98765 43217", joinDate: "2021-11-20", reportsTo: "CFO",          avatarSrc: undefined, salary:  90000, riskLevel: "critical" as const },
  { id: "e9",  name: "Sunita Rao",      email: "sunita@acmecorp.com",   department: "Operations",   designation: "Operations Lead",     branch: "Bangalore",    status: "on_leave",  phone: "+91 98765 43218", joinDate: "2020-05-08", reportsTo: "COO",          avatarSrc: undefined, salary: 130000, riskLevel: "medium" as const },
  { id: "e10", name: "Deepak Kumar",    email: "deepak@acmecorp.com",   department: "Engineering",  designation: "DevOps Engineer",     branch: "Bangalore",    status: "active",    phone: "+91 98765 43219", joinDate: "2022-08-15", reportsTo: "Rahul Verma",  avatarSrc: undefined, salary: 115000, riskLevel: "low"    as const },
  { id: "e11", name: "Pooja Agarwal",   email: "pooja@acmecorp.com",    department: "HR",           designation: "HR Executive",        branch: "Delhi Office", status: "active",    phone: "+91 98765 43220", joinDate: "2023-04-01", reportsTo: "Ananya Iyer",  avatarSrc: undefined, salary:  60000, riskLevel: "low"    as const },
  { id: "e12", name: "Rohan Gupta",     email: "rohan@acmecorp.com",    department: "Sales",        designation: "Sales Executive",     branch: "Delhi Office", status: "inactive",  phone: "+91 98765 43221", joinDate: "2021-07-11", reportsTo: "Neha Singh",   avatarSrc: undefined, salary:  75000, riskLevel: "high"   as const },
];

// ─── Leave Balances ───────────────────────────────────────────────────────────

export const MOCK_LEAVE_BALANCES = [
  { type: "Annual Leave",   total: 21, used: 8,  pending: 2 },
  { type: "Sick Leave",     total: 12, used: 3,  pending: 0 },
  { type: "Casual Leave",   total: 6,  used: 2,  pending: 1 },
  { type: "Maternity",      total: 180, used: 0, pending: 0 },
  { type: "Comp Off",       total: 4,  used: 1,  pending: 0 },
];

export const MOCK_LEAVE_REQUESTS = [
  { id: "l1", type: "Annual Leave",   startDate: "2026-07-10", endDate: "2026-07-14", days: 5,  reason: "Family vacation",              status: "approved"  as const, appliedAt: "2026-06-20", reviewedBy: "Ananya Iyer",  rejectionNote: undefined as undefined | string },
  { id: "l2", type: "Sick Leave",     startDate: "2026-06-25", endDate: "2026-06-25", days: 1,  reason: "Feeling unwell",               status: "pending"   as const, appliedAt: "2026-06-20", reviewedBy: undefined, rejectionNote: undefined },
  { id: "l3", type: "Casual Leave",   startDate: "2026-06-18", endDate: "2026-06-18", days: 1,  reason: "Personal errand",              status: "approved"  as const, appliedAt: "2026-06-15", reviewedBy: "Ananya Iyer",  rejectionNote: undefined },
  { id: "l4", type: "Annual Leave",   startDate: "2026-05-20", endDate: "2026-05-22", days: 3,  reason: "Wedding anniversary trip",     status: "rejected"  as const, appliedAt: "2026-05-10", reviewedBy: "Ananya Iyer",  rejectionNote: "Critical project phase — please reschedule." },
  { id: "l5", type: "Comp Off",       startDate: "2026-06-30", endDate: "2026-06-30", days: 1,  reason: "Worked last weekend",          status: "pending"   as const, appliedAt: "2026-06-19", reviewedBy: undefined, rejectionNote: undefined },
];

// Pending approval items (manager view)
export const MOCK_APPROVAL_REQUESTS = [
  { id: "a1", type: "Leave",      title: "Annual Leave — 5 days",           requester: { name: "Vikram Joshi",  subtitle: "Software Engineer" },   createdAt: "2026-06-19T10:30:00Z", status: "pending"  as const, meta: { "Dates": "Jul 10–14", "Type": "Annual",  "Days":     "5"          } as Record<string,string> },
  { id: "a2", type: "Leave",      title: "Sick Leave — 1 day",              requester: { name: "Pooja Agarwal", subtitle: "HR Executive" },         createdAt: "2026-06-20T08:00:00Z", status: "pending"  as const, meta: { "Date":  "Jun 25",    "Type": "Sick",    "Days":     "1"          } as Record<string,string> },
  { id: "a3", type: "Expense",    title: "Business travel reimbursement",   requester: { name: "Karan Mehta",   subtitle: "Sales Executive" },       createdAt: "2026-06-18T14:20:00Z", status: "pending"  as const, meta: { "Amount": "₹12,500", "Category": "Travel"                         } as Record<string,string> },
  { id: "a4", type: "Leave",      title: "Comp Off — 1 day",                requester: { name: "Divya Nair",    subtitle: "UX Designer" },           createdAt: "2026-06-19T16:45:00Z", status: "pending"  as const, meta: { "Date":  "Jun 30",    "Reason":   "Worked weekend"                 } as Record<string,string> },
  { id: "a5", type: "Access",     title: "Production DB read access",       requester: { name: "Deepak Kumar",  subtitle: "DevOps Engineer" },       createdAt: "2026-06-17T09:10:00Z", status: "pending"  as const, meta: { "Resource": "prod-db", "Duration": "30 days"                      } as Record<string,string> },
  { id: "a6", type: "Leave",      title: "Annual Leave — 3 days",           requester: { name: "Arjun Patel",   subtitle: "Finance Analyst" },       createdAt: "2026-06-15T11:00:00Z", status: "approved" as const, meta: { "Dates": "May 20–22", "Type": "Annual"                             } as Record<string,string> },
];

// ─── Attendance ───────────────────────────────────────────────────────────────

export const MOCK_ATTENDANCE_THIS_WEEK = [
  { day: "Mon", checkIn: "09:05", checkOut: "18:30", hours: 9.4, status: "present" as const },
  { day: "Tue", checkIn: "09:12", checkOut: "18:15", hours: 9.1, status: "present" as const },
  { day: "Wed", checkIn: "09:00", checkOut: "17:45", hours: 8.8, status: "present" as const },
  { day: "Thu", checkIn: "09:30", checkOut: "19:00", hours: 9.5, status: "present" as const },
  { day: "Fri", checkIn: null,    checkOut: null,    hours: 0,   status: "leave"   as const },
];

export const MOCK_ATTENDANCE_TEAM = [
  { id: "t1", name: "Priya Sharma",  date: "2026-06-20", checkIn: "09:05", checkOut: "18:30", hours: 9.4, status: "present" as const },
  { id: "t2", name: "Rahul Verma",   date: "2026-06-20", checkIn: "08:55", checkOut: "18:00", hours: 9.1, status: "present" as const },
  { id: "t3", name: "Vikram Joshi",  date: "2026-06-20", checkIn: "09:40", checkOut: "18:30", hours: 8.8, status: "late"    as const },
  { id: "t4", name: "Divya Nair",    date: "2026-06-20", checkIn: null,    checkOut: null,    hours: 0,   status: "leave"   as const },
  { id: "t5", name: "Deepak Kumar",  date: "2026-06-20", checkIn: "09:00", checkOut: null,    hours: 0,   status: "present" as const },
  { id: "t6", name: "Sunita Rao",    date: "2026-06-20", checkIn: null,    checkOut: null,    hours: 0,   status: "absent"  as const },
];

// ─── Goals / OKRs ────────────────────────────────────────────────────────────

export const MOCK_GOALS = [
  {
    id: "g1", title: "Ship v2.0 of the platform", description: "Complete all milestone features and pass QA",
    progress: 68, target: 100, unit: "%", dueDate: "2026-07-31", status: "on-track" as const, ownerName: "Rahul Verma",
    keyResults: [
      { label: "Feature freeze complete", done: true },
      { label: "QA sign-off on all modules", done: false },
      { label: "Performance benchmark met (< 200ms p99)", done: false },
    ],
  },
  {
    id: "g2", title: "Achieve ₹2Cr ARR from new sales", description: "Outbound + inbound pipeline targets",
    progress: 1.4, target: 2, unit: "Cr", dueDate: "2026-09-30", status: "at-risk" as const, ownerName: "Neha Singh",
    keyResults: [
      { label: "Close 3 enterprise accounts", done: true },
      { label: "Expand 2 existing accounts by 50%", done: false },
      { label: "Sign 10 SMB deals", done: false },
    ],
  },
  {
    id: "g3", title: "Reduce employee attrition to < 5%", description: "Retention programs and 1:1 cadences",
    progress: 6.2, target: 5, unit: "%", dueDate: "2026-12-31", status: "behind" as const, ownerName: "Ananya Iyer",
    keyResults: [
      { label: "Launch stay-interview program", done: true },
      { label: "Complete 1:1s for all high-risk employees", done: false },
      { label: "Implement revised comp bands", done: false },
    ],
  },
  {
    id: "g4", title: "Expand to Bangalore office", description: "Hire 25 employees in Bangalore branch",
    progress: 18, target: 25, unit: "hires", dueDate: "2026-08-31", status: "on-track" as const, ownerName: "Ananya Iyer",
    keyResults: [
      { label: "Office lease signed", done: true },
      { label: "Offer letters sent to 12 candidates", done: true },
      { label: "Onboard first cohort (10)", done: false },
    ],
  },
];

// ─── Projects & Sprints ───────────────────────────────────────────────────────

export const MOCK_SPRINTS = [
  { id: "s1", name: "Sprint 12 — Auth & RBAC",   startDate: "2026-06-09", endDate: "2026-06-22", status: "active"    as const, totalItems: 18, completedItems: 12, blockedItems: 2, velocity: 24, teamName: "Platform team" },
  { id: "s2", name: "Sprint 11 — Leave Module",   startDate: "2026-05-26", endDate: "2026-06-08", status: "completed" as const, totalItems: 15, completedItems: 15, blockedItems: 0, velocity: 28, teamName: "Platform team" },
  { id: "s3", name: "Sprint 13 — Analytics",      startDate: "2026-06-23", endDate: "2026-07-06", status: "planned"   as const, totalItems: 20, completedItems: 0,  blockedItems: 0, velocity: undefined, teamName: "Platform team" },
];

export const MOCK_KANBAN_COLUMNS = [
  {
    id: "todo", label: "To Do", status: "todo", color: "#6b7280", limit: 10,
    items: [
      { id: "w1",  title: "Design RBAC permission matrix UI",        priority: "high"   as const, assignee: { name: "Divya Nair" },    dueDate: "2026-06-24", labels: ["Design"],          commentCount: 3 },
      { id: "w2",  title: "Add multi-tenant seed script",            priority: "medium" as const, assignee: { name: "Deepak Kumar" },  dueDate: "2026-06-25", labels: ["Backend"],         commentCount: 1 },
      { id: "w3",  title: "Write unit tests for leave module",       priority: "low"    as const, assignee: { name: "Vikram Joshi" },  dueDate: "2026-06-26", labels: ["Testing"],         commentCount: 0 },
    ],
  },
  {
    id: "inprogress", label: "In Progress", status: "in-progress", color: "#6366f1", limit: 5,
    items: [
      { id: "w4",  title: "Implement JWT tenant middleware",         priority: "critical" as const, assignee: { name: "Rahul Verma" },  dueDate: "2026-06-21", labels: ["Backend", "Auth"], commentCount: 5 },
      { id: "w5",  title: "Role assignment form — frontend",         priority: "high"   as const, assignee: { name: "Priya Sharma" },  dueDate: "2026-06-22", labels: ["Frontend"],        commentCount: 2 },
      { id: "w6",  title: "Impersonation audit log API",             priority: "high"   as const, assignee: { name: "Vikram Joshi" },  dueDate: "2026-06-22", labels: ["Backend"],         commentCount: 4 },
    ],
  },
  {
    id: "review", label: "In Review", status: "review", color: "#f59e0b", limit: 5,
    items: [
      { id: "w7",  title: "Super admin onboarding flow",             priority: "high"   as const, assignee: { name: "Priya Sharma" },  dueDate: "2026-06-20", labels: ["Frontend"],        commentCount: 7 },
      { id: "w8",  title: "Email invite service for tenants",        priority: "medium" as const, assignee: { name: "Deepak Kumar" },  dueDate: "2026-06-20", labels: ["Backend"],         commentCount: 2 },
    ],
  },
  {
    id: "done", label: "Done", status: "done", color: "#22c55e", limit: undefined,
    items: [
      { id: "w9",  title: "Database schema finalized",               priority: "high"   as const, assignee: { name: "Rahul Verma" },   dueDate: "2026-06-15", labels: ["Backend"],         commentCount: 3 },
      { id: "w10", title: "Base tenant model + manager",             priority: "medium" as const, assignee: { name: "Deepak Kumar" },  dueDate: "2026-06-14", labels: ["Backend"],         commentCount: 1 },
      { id: "w11", title: "CI/CD pipeline setup",                    priority: "medium" as const, assignee: { name: "Deepak Kumar" },  dueDate: "2026-06-12", labels: ["DevOps"],          commentCount: 0 },
    ],
  },
];

// ─── Documents ───────────────────────────────────────────────────────────────

export const MOCK_DOCUMENTS = [
  { id: "d1",  name: "Employee Handbook v3.pdf",         type: "pdf"  as const, sizeLabel: "2.4 MB",  status: "approved"  as const, uploadedAt: "2026-05-10", uploadedBy: "Ananya Iyer" },
  { id: "d2",  name: "Q1 Sales Report 2026.xlsx",        type: "xlsx" as const, sizeLabel: "1.1 MB",  status: "approved"  as const, uploadedAt: "2026-04-05", uploadedBy: "Neha Singh" },
  { id: "d3",  name: "Offer Letter Template.docx",       type: "docx" as const, sizeLabel: "48 KB",   status: "draft"     as const, uploadedAt: "2026-06-12", uploadedBy: "Ananya Iyer" },
  { id: "d4",  name: "Attendance Policy 2026.pdf",       type: "pdf"  as const, sizeLabel: "320 KB",  status: "approved"  as const, uploadedAt: "2026-01-15", uploadedBy: "Ananya Iyer" },
  { id: "d5",  name: "Platform Architecture.pdf",        type: "pdf"  as const, sizeLabel: "4.7 MB",  status: "approved"  as const, uploadedAt: "2026-03-22", uploadedBy: "Rahul Verma" },
  { id: "d6",  name: "Payroll Data May 2026.xlsx",       type: "xlsx" as const, sizeLabel: "890 KB",  status: "approved"  as const, uploadedAt: "2026-06-01", uploadedBy: "Arjun Patel" },
  { id: "d7",  name: "Leave Policy FY2026.pdf",          type: "pdf"  as const, sizeLabel: "200 KB",  status: "approved"  as const, uploadedAt: "2026-01-10", uploadedBy: "Ananya Iyer" },
  { id: "d8",  name: "Expense Report Template.xlsx",     type: "xlsx" as const, sizeLabel: "35 KB",   status: "draft"     as const, uploadedAt: "2026-06-18", uploadedBy: "Arjun Patel" },
];

// ─── Announcements ────────────────────────────────────────────────────────────

export const MOCK_ANNOUNCEMENTS = [
  {
    id: "ann1", title: "Quarterly All-Hands: July 5th at 3 PM", body: "Join us for the Q2 all-hands meeting. We will cover platform milestones, new client wins, and the roadmap for H2. Link will be shared 30 minutes before.", priority: "important" as const, publishedAt: "2026-06-18", author: { name: "CEO", role: "Chief Executive Officer" }, targetLabel: "All employees",
  },
  {
    id: "ann2", title: "Office Closure — July 4th (Independence Day)", body: "The office will be closed on July 4th, 2026 on account of Independence Day. Employees may opt to use this as a flexi holiday. Have a great long weekend!", priority: "normal" as const, publishedAt: "2026-06-17", author: { name: "Ananya Iyer", role: "HR Manager" }, targetLabel: "All employees",
  },
  {
    id: "ann3", title: "URGENT: Security patch deployment tonight 11 PM – 1 AM", body: "We will be applying a critical security patch to the production systems between 11 PM and 1 AM IST tonight. Expect brief downtime. Please save all your work before 10:45 PM.", priority: "urgent" as const, publishedAt: "2026-06-20", author: { name: "Deepak Kumar", role: "DevOps Engineer" }, targetLabel: "Engineering & IT",
  },
  {
    id: "ann4", title: "New Employee Welcome: Pooja Agarwal joins HR", body: "Please join us in welcoming Pooja Agarwal as our new HR Executive. She brings 3 years of experience and will be supporting the Delhi office team.", priority: "normal" as const, publishedAt: "2026-06-15", author: { name: "Ananya Iyer", role: "HR Manager" }, targetLabel: "All employees",
  },
];

// ─── Reports ─────────────────────────────────────────────────────────────────

export const MOCK_REPORTS = [
  { id: "r1", name: "Monthly Attendance Summary",  description: "Detailed attendance with late marks, absences, and overtime",                 type: "attendance"   as const, schedule: "monthly"    as const, format: "pdf"  as const, status: "active"  as const, lastRunAt: "2026-06-01", nextRunAt: "2026-07-01", recipients: 3 },
  { id: "r2", name: "Payroll Export",              description: "Full payroll register for finance processing",                                 type: "payroll"      as const, schedule: "monthly"    as const, format: "xlsx" as const, status: "active"  as const, lastRunAt: "2026-06-01", nextRunAt: "2026-07-01", recipients: 2 },
  { id: "r3", name: "Weekly Performance Digest",   description: "Goal progress and task completion summary per team",                           type: "performance"  as const, schedule: "weekly"     as const, format: "pdf"  as const, status: "active"  as const, lastRunAt: "2026-06-16", nextRunAt: "2026-06-23", recipients: 5 },
  { id: "r4", name: "Headcount Report",            description: "Joiners, leavers, transfers, and current headcount by department",            type: "headcount"    as const, schedule: "monthly"    as const, format: "xlsx" as const, status: "paused"  as const, lastRunAt: "2026-05-01", nextRunAt: undefined,    recipients: 2 },
  { id: "r5", name: "Leave Utilisation Report",    description: "Leave balance consumption by employee and leave type",                         type: "leave"        as const, schedule: "quarterly"  as const, format: "pdf"  as const, status: "active"  as const, lastRunAt: "2026-04-01", nextRunAt: "2026-07-01", recipients: 3 },
  { id: "r6", name: "Sales Attendance Dashboard",  description: "Sales team punctuality and attendance vs targets",                             type: "attendance"   as const, schedule: "weekly"     as const, format: "csv"  as const, status: "failed"  as const, lastRunAt: "2026-06-09", nextRunAt: "2026-06-16", recipients: 1 },
];

// ─── Connections ──────────────────────────────────────────────────────────────

export const MOCK_CONNECTIONS = [
  { provider: "slack"     as const, label: "Slack",               description: "Send leave notifications, approvals, and announcements to Slack channels.", status: "connected"    as const, connectedAs: "#hr-notifications", lastSyncAt: "2026-06-20T08:00:00Z" },
  { provider: "microsoft" as const, label: "Microsoft Teams",     description: "Post alerts and approval requests to Teams channels.",                        status: "disconnected" as const, connectedAs: undefined, lastSyncAt: undefined },
  { provider: "google"    as const, label: "Google Calendar",     description: "Sync leave, holidays, and shift schedules to Google Calendar.",               status: "connected"    as const, connectedAs: "hr@acmecorp.com", lastSyncAt: "2026-06-20T06:00:00Z" },
  { provider: "microsoft" as const, label: "Microsoft 365 / M365", description: "Sync M365 calendar, auto-provision Azure AD accounts for new hires.",        status: "pending"      as const, connectedAs: undefined, lastSyncAt: undefined },
  { provider: "whatsapp"  as const, label: "WhatsApp Business",   description: "Send OTPs and approval request alerts via WhatsApp.",                          status: "disconnected" as const, connectedAs: undefined, lastSyncAt: undefined },
  { provider: "custom"    as const, label: "HRMS API Webhook",    description: "Push employee events (join/leave/transfer) to your ERP or payroll system.",   status: "connected"    as const, connectedAs: "https://erp.acmecorp.com/webhooks/hr", lastSyncAt: "2026-06-19T22:00:00Z" },
];

// ─── Analytics Charts ─────────────────────────────────────────────────────────

export const MOCK_HEADCOUNT_TREND = [
  { month: "Jan", total: 88,  engineering: 32, sales: 20, hr: 8, other: 28 },
  { month: "Feb", total: 92,  engineering: 34, sales: 21, hr: 8, other: 29 },
  { month: "Mar", total: 97,  engineering: 36, sales: 22, hr: 9, other: 30 },
  { month: "Apr", total: 100, engineering: 38, sales: 22, hr: 9, other: 31 },
  { month: "May", total: 104, engineering: 40, sales: 23, hr: 9, other: 32 },
  { month: "Jun", total: 108, engineering: 42, sales: 24, hr: 10, other: 32 },
];

export const MOCK_ATTENDANCE_TREND = [
  { week: "W21", present: 88, late: 4, absent: 3, leave: 5 },
  { week: "W22", present: 90, late: 3, absent: 2, leave: 5 },
  { week: "W23", present: 85, late: 6, absent: 5, leave: 4 },
  { week: "W24", present: 91, late: 3, absent: 1, leave: 7 },
  { week: "W25", present: 87, late: 5, absent: 3, leave: 5 },
];

export const MOCK_LEAVE_TREND = [
  { month: "Jan", annual: 12, sick: 8,  casual: 5 },
  { month: "Feb", annual: 8,  sick: 12, casual: 4 },
  { month: "Mar", annual: 15, sick: 6,  casual: 7 },
  { month: "Apr", annual: 10, sick: 9,  casual: 3 },
  { month: "May", annual: 14, sick: 7,  casual: 6 },
  { month: "Jun", annual: 9,  sick: 5,  casual: 4 },
];

export const MOCK_TASK_VELOCITY = [
  { sprint: "S8",  completed: 18, planned: 20 },
  { sprint: "S9",  completed: 22, planned: 22 },
  { sprint: "S10", completed: 16, planned: 22 },
  { sprint: "S11", completed: 28, planned: 26 },
  { sprint: "S12", completed: 12, planned: 18 },
];

// ─── Roles & Permissions ──────────────────────────────────────────────────────

export const MOCK_ROLES = [
  { id: "role-sa",  name: "Super Admin",    isSystem: true  },
  { id: "role-hr",  name: "HR Admin",       isSystem: false },
  { id: "role-mgr", name: "Manager",        isSystem: false },
  { id: "role-emp", name: "Employee",       isSystem: false },
];

export const MOCK_PERMISSIONS = [
  { id: "emp:view",      label: "View Employees",     group: "Employees",    description: "View employee list and profiles" },
  { id: "emp:create",    label: "Create Employees",   group: "Employees",    description: "Add new employees" },
  { id: "emp:update",    label: "Edit Employees",     group: "Employees",    description: "Update employee details" },
  { id: "emp:delete",    label: "Delete Employees",   group: "Employees",    description: "Remove employees" },
  { id: "leave:view",    label: "View Leave",         group: "Leave",        description: "See all leave requests" },
  { id: "leave:create",  label: "Apply Leave",        group: "Leave",        description: "Submit own leave requests" },
  { id: "leave:approve", label: "Approve Leave",      group: "Leave",        description: "Approve or reject team leave" },
  { id: "leave:export",  label: "Export Leave Data",  group: "Leave",        description: "Export leave reports" },
  { id: "att:view",      label: "View Attendance",    group: "Attendance",   description: "See attendance records" },
  { id: "att:update",    label: "Edit Attendance",    group: "Attendance",   description: "Manually correct attendance" },
  { id: "role:view",     label: "View Roles",         group: "RBAC",         description: "See role definitions" },
  { id: "role:manage",   label: "Manage Roles",       group: "RBAC",         description: "Create and edit roles" },
  { id: "report:view",   label: "View Reports",       group: "Reports",      description: "Access and download reports" },
  { id: "report:create", label: "Schedule Reports",   group: "Reports",      description: "Create scheduled reports" },
  { id: "audit:view",    label: "View Audit Log",     group: "Audit",        description: "See who did what and when" },
];

export const MOCK_ROLE_GRANTS: Record<string, string[]> = {
  "role-sa":  ["emp:view","emp:create","emp:update","emp:delete","leave:view","leave:create","leave:approve","leave:export","att:view","att:update","role:view","role:manage","report:view","report:create","audit:view"],
  "role-hr":  ["emp:view","emp:create","emp:update","leave:view","leave:approve","leave:export","att:view","att:update","role:view","report:view","report:create"],
  "role-mgr": ["emp:view","leave:view","leave:approve","att:view","report:view"],
  "role-emp": ["leave:create","leave:view","att:view"],
};

// ─── Org Branches / Departments ───────────────────────────────────────────────

export const MOCK_BRANCHES = [
  { id: "b1", name: "Mumbai HQ",    address: "BKC, Mumbai 400051",         employeeCount: 65, isHQ: true  },
  { id: "b2", name: "Delhi Office", address: "Connaught Place, Delhi 110001", employeeCount: 30, isHQ: false },
  { id: "b3", name: "Bangalore",    address: "Indiranagar, Bangalore 560038", employeeCount: 13, isHQ: false },
];

export const MOCK_DEPARTMENTS = [
  { id: "dep1", name: "Engineering",  head: "Rahul Verma",  count: 42 },
  { id: "dep2", name: "Sales",        head: "Neha Singh",   count: 24 },
  { id: "dep3", name: "HR",           head: "Ananya Iyer",  count: 10 },
  { id: "dep4", name: "Finance",      head: "CFO",          count: 8  },
  { id: "dep5", name: "Design",       head: "Divya Nair",   count: 6  },
  { id: "dep6", name: "Operations",   head: "Sunita Rao",   count: 18 },
];

// ─── SaaS Admin — Tenants ────────────────────────────────────────────────────

export const MOCK_TENANTS = [
  { id: "t01", name: "Acme Corp",           slug: "acmecorp",       plan: "professional" as const, status: "active"    as const, userCount: 108, createdAt: "2024-03-15", trialEndsAt: undefined,    contactEmail: "admin@acmecorp.com",    mrr: 24900, industry: "SaaS / Technology",      country: "India" },
  { id: "t02", name: "TechNova India",       slug: "technova",       plan: "enterprise"   as const, status: "active"    as const, userCount: 342, createdAt: "2023-11-02", trialEndsAt: undefined,    contactEmail: "hr@technova.in",        mrr: 89000, industry: "IT Services",              country: "India" },
  { id: "t03", name: "GreenPath Logistics",  slug: "greenpath",      plan: "starter"      as const, status: "trial"     as const, userCount:  18, createdAt: "2026-06-01", trialEndsAt: "2026-06-30", contactEmail: "ops@greenpath.com",     mrr:     0, industry: "Logistics & Supply Chain", country: "India" },
  { id: "t04", name: "Buildfast Homes",      slug: "buildfast",      plan: "professional" as const, status: "active"    as const, userCount:  74, createdAt: "2024-08-20", trialEndsAt: undefined,    contactEmail: "cto@buildfast.co",      mrr: 16200, industry: "Real Estate",              country: "India" },
  { id: "t05", name: "PharmaOne Pvt Ltd",    slug: "pharmaone",      plan: "enterprise"   as const, status: "active"    as const, userCount: 510, createdAt: "2023-06-10", trialEndsAt: undefined,    contactEmail: "it@pharmaone.com",      mrr: 132000, industry: "Pharmaceuticals",          country: "India" },
  { id: "t06", name: "SwiftPay Fintech",     slug: "swiftpay",       plan: "professional" as const, status: "suspended" as const, userCount:  62, createdAt: "2024-01-18", trialEndsAt: undefined,    contactEmail: "admin@swiftpay.io",     mrr:     0, industry: "Fintech",                  country: "India" },
  { id: "t07", name: "EduSpark Academy",     slug: "eduspark",       plan: "starter"      as const, status: "active"    as const, userCount:  29, createdAt: "2025-02-14", trialEndsAt: undefined,    contactEmail: "hr@eduspark.edu",       mrr:  4900, industry: "EdTech",                   country: "India" },
  { id: "t08", name: "CloudSec Systems",     slug: "cloudsec",       plan: "enterprise"   as const, status: "active"    as const, userCount: 215, createdAt: "2024-05-08", trialEndsAt: undefined,    contactEmail: "ops@cloudsec.io",       mrr: 55800, industry: "Cybersecurity",            country: "India" },
  { id: "t09", name: "Urban Harvest Co.",    slug: "urbanharvest",   plan: "starter"      as const, status: "trial"     as const, userCount:  11, createdAt: "2026-06-10", trialEndsAt: "2026-07-10", contactEmail: "admin@urbanharvest.co", mrr:     0, industry: "Agri-tech",                country: "India" },
  { id: "t10", name: "Meridian Steel Works", slug: "meridiansteel",  plan: "professional" as const, status: "churned"   as const, userCount:  88, createdAt: "2023-09-01", trialEndsAt: undefined,    contactEmail: "it@meridiansteel.com",  mrr:     0, industry: "Manufacturing",            country: "India" },
  { id: "t11", name: "NeuraBot AI",          slug: "neurabot",       plan: "professional" as const, status: "active"    as const, userCount:  47, createdAt: "2025-10-22", trialEndsAt: undefined,    contactEmail: "hr@neurabot.ai",        mrr: 10800, industry: "Artificial Intelligence",  country: "India" },
  { id: "t12", name: "HarborHR Solutions",   slug: "harborhr",       plan: "enterprise"   as const, status: "active"    as const, userCount: 180, createdAt: "2024-07-05", trialEndsAt: undefined,    contactEmail: "admin@harborhr.com",    mrr: 46500, industry: "HR Consulting",            country: "India" },
];

// ─── SaaS Admin — Platform Metrics ───────────────────────────────────────────

export const MOCK_PLATFORM_STATS = {
  totalTenants:    12,
  activeTenants:   9,
  trialTenants:    2,
  churnedTenants:  1,
  suspendedTenants:1,
  totalUsers:      MOCK_TENANTS.reduce((s, t) => s + t.userCount, 0),
  mrr:             MOCK_TENANTS.reduce((s, t) => s + t.mrr, 0),
  arr:             MOCK_TENANTS.reduce((s, t) => s + t.mrr, 0) * 12,
  uptimePct:       99.97,
  p99LatencyMs:    142,
  openSupportTickets: 3,
};

export const MOCK_MRR_TREND = [
  { month: "Jan", mrr: 298000, newMrr: 22000, churned:  8000 },
  { month: "Feb", mrr: 312000, newMrr: 18000, churned:  4000 },
  { month: "Mar", mrr: 329000, newMrr: 24000, churned:  7000 },
  { month: "Apr", mrr: 348000, newMrr: 28000, churned:  9000 },
  { month: "May", mrr: 365000, newMrr: 31000, churned: 14000 },
  { month: "Jun", mrr: 380100, newMrr: 25000, churned:  9900 },
];

export const MOCK_TENANT_GROWTH = [
  { month: "Jan", total: 7,  newTenants: 1, churned: 0 },
  { month: "Feb", total: 8,  newTenants: 1, churned: 0 },
  { month: "Mar", total: 9,  newTenants: 2, churned: 1 },
  { month: "Apr", total: 10, newTenants: 1, churned: 0 },
  { month: "May", total: 11, newTenants: 2, churned: 1 },
  { month: "Jun", total: 12, newTenants: 2, churned: 1 },
];

export const MOCK_PLAN_BREAKDOWN = [
  { plan: "Enterprise",   count: 4, color: "#6366f1" },
  { plan: "Professional", count: 5, color: "#22c55e" },
  { plan: "Starter",      count: 3, color: "#94a3b8" },
];

// ─── SaaS Admin — Platform Audit Log ─────────────────────────────────────────

export const MOCK_PLATFORM_EVENTS = [
  { id: "pe1",  type: "tenant_created",   actor: "Zenforce Admin", target: "Urban Harvest Co.",    detail: "New trial tenant registered (starter plan)",                at: "2026-06-10T09:14:00Z" },
  { id: "pe2",  type: "tenant_suspended", actor: "Zenforce Admin", target: "SwiftPay Fintech",     detail: "Account suspended due to failed payment (3 attempts)",      at: "2026-06-09T14:22:00Z" },
  { id: "pe3",  type: "plan_upgraded",    actor: "admin@cloudsec.io", target: "CloudSec Systems",  detail: "Upgraded from Professional → Enterprise (350 seats)",       at: "2026-06-08T10:05:00Z" },
  { id: "pe4",  type: "impersonation",    actor: "Zenforce Admin", target: "Acme Corp",            detail: "Support session initiated by saas@zenforce.io",              at: "2026-06-07T16:30:00Z" },
  { id: "pe5",  type: "trial_expired",    actor: "System",         target: "GreenPath Logistics",  detail: "Trial expires in 9 days — conversion email sent",            at: "2026-06-07T08:00:00Z" },
  { id: "pe6",  type: "tenant_churned",   actor: "System",         target: "Meridian Steel Works", detail: "Subscription cancelled — data export completed",             at: "2026-06-05T12:00:00Z" },
  { id: "pe7",  type: "tenant_created",   actor: "Zenforce Admin", target: "NeuraBot AI",          detail: "Onboarded via partner referral (professional plan)",          at: "2026-05-22T11:18:00Z" },
  { id: "pe8",  type: "feature_enabled",  actor: "Zenforce Admin", target: "TechNova India",       detail: "AI Assistant module enabled for enterprise tier",             at: "2026-05-20T09:45:00Z" },
];

export const MOCK_SUPPORT_TICKETS = [
  { id: "st1", tenant: "Acme Corp",         subject: "Cannot export payroll report to XLSX",        priority: "high"   as const, status: "open"        as const, openedAt: "2026-06-20T10:30:00Z" },
  { id: "st2", tenant: "CloudSec Systems",  subject: "SSO SAML configuration not saving",           priority: "high"   as const, status: "in_progress" as const, openedAt: "2026-06-19T14:00:00Z" },
  { id: "st3", tenant: "EduSpark Academy",  subject: "Leave balance calculation wrong after import", priority: "medium" as const, status: "open"        as const, openedAt: "2026-06-18T09:20:00Z" },
];

// ─── Current logged-in user (mock) ───────────────────────────────────────────

export const MOCK_ME = {
  name: "Priya Sharma",
  email: "priya@acmecorp.com",
  role: "Senior Engineer",
  department: "Engineering",
  branch: "Mumbai HQ",
  avatarSrc: undefined as undefined | string,
};
