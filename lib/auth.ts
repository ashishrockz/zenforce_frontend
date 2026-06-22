// ── Demo accounts for testing ──────────────────────────────────────────────
// Each account represents a different role in the system.
// Credentials are intentionally simple for demo purposes.

export interface DemoAccount {
  email: string;
  password: string;
  name: string;
  role: string;
  roleLabel: string;
  department: string;
  branch: string;
  color: string; // for the avatar badge on the login screen
  tenantSlug?: string; // which tenant this user belongs to (undefined for SaaS Admin)
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email:       "saas@zenforce.io",
    password:    "saas1234",
    name:        "Zenforce Admin",
    role:        "SaaS Admin",
    roleLabel:   "SaaS Admin",
    department:  "Platform",
    branch:      "Zenforce HQ",
    color:       "bg-primary",
  },
  {
    email:       "admin@acmecorp.com",
    password:    "admin123",
    name:        "Super Admin",
    role:        "Super Admin",
    roleLabel:   "Super Admin",
    department:  "IT",
    branch:      "Mumbai HQ",
    color:       "bg-danger",
    tenantSlug:  "acmecorp",
  },
  {
    email:       "ananya@acmecorp.com",
    password:    "hr1234",
    name:        "Ananya Iyer",
    role:        "HR Admin",
    roleLabel:   "HR Admin",
    department:  "HR",
    branch:      "Mumbai HQ",
    color:       "bg-accent",
    tenantSlug:  "acmecorp",
  },
  {
    email:       "rahul@acmecorp.com",
    password:    "mgr1234",
    name:        "Rahul Verma",
    role:        "Engineering Manager",
    roleLabel:   "Manager",
    department:  "Engineering",
    branch:      "Mumbai HQ",
    color:       "bg-warning",
    tenantSlug:  "acmecorp",
  },
  {
    email:       "priya@acmecorp.com",
    password:    "emp1234",
    name:        "Priya Sharma",
    role:        "Senior Engineer",
    roleLabel:   "Employee",
    department:  "Engineering",
    branch:      "Mumbai HQ",
    color:       "bg-success",
    tenantSlug:  "acmecorp",
  },
];

const SESSION_KEY = "zenforce_session";

export function login(email: string, password: string): DemoAccount | null {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
  );
  if (!account) return null;
  if (typeof window !== "undefined") {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(account));
  }
  return account;
}

export function logout(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export function getSession(): DemoAccount | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoAccount) : null;
  } catch {
    return null;
  }
}
