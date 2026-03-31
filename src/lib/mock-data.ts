export type VisitorStatus = "Pending" | "Approved" | "Checked-in" | "Checked-out";
export type VisitorType = "Client" | "Vendor" | "Interviewee" | "Contractor" | "Delivery";

export interface Visitor {
  id: string;
  name: string;
  company: string;
  purpose: string;
  phone: string;
  host: string;
  hostDepartment: string;
  status: VisitorStatus;
  type: VisitorType;
  checkIn?: string;
  checkOut?: string;
  date: string;
  isFrequent?: boolean;
  visitCount?: number;
  isBlacklisted?: boolean;
  idVerified?: boolean;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  designation: string;
  employeeId: string;
  phone: string;
  attendance: "Present" | "Absent" | "Late";
  status: "Active" | "Inactive";
  checkInTime?: string;
  reportingManager?: string;
}

export interface Guard {
  id: string;
  name: string;
  mobile: string;
  employmentType: "Outsourced" | "Direct";
  companyName?: string;
  shift: "Morning" | "Evening" | "Night";
  status: "Active" | "Inactive" | "Pending Verification";
  assignedLocation: string;
  joiningDate: string;
  idProof: string;
  checkInsToday: number;
}

export interface ActivityLog {
  id: string;
  type: "entry" | "exit" | "alert" | "approval";
  message: string;
  time: string;
  severity?: "info" | "warning" | "error";
}

export const mockVisitors: Visitor[] = [
  { id: "v1", name: "Sarah Chen", company: "Acme Corp", purpose: "Business Meeting", phone: "+1 555-0101", host: "James Wilson", hostDepartment: "Engineering", status: "Checked-in", type: "Client", checkIn: "09:15", date: "2026-03-28", isFrequent: true, visitCount: 8, idVerified: true },
  { id: "v2", name: "Marcus Rivera", company: "TechFlow", purpose: "Interview", phone: "+1 555-0102", host: "Emily Park", hostDepartment: "HR", status: "Approved", type: "Interviewee", date: "2026-03-28", visitCount: 1, idVerified: true },
  { id: "v3", name: "Aisha Patel", company: "DataSync", purpose: "Client Demo", phone: "+1 555-0103", host: "James Wilson", hostDepartment: "Engineering", status: "Pending", type: "Client", date: "2026-03-28", visitCount: 3, idVerified: false },
  { id: "v4", name: "Tom Anderson", company: "CloudBase", purpose: "Maintenance", phone: "+1 555-0104", host: "Sarah Kim", hostDepartment: "Operations", status: "Checked-out", type: "Contractor", checkIn: "08:00", checkOut: "11:30", date: "2026-03-28", visitCount: 15, isFrequent: true, idVerified: true },
  { id: "v5", name: "Lisa Wong", company: "FinServ", purpose: "Audit", phone: "+1 555-0105", host: "David Lee", hostDepartment: "Finance", status: "Checked-in", type: "Client", checkIn: "10:00", date: "2026-03-28", visitCount: 2, idVerified: true },
  { id: "v6", name: "Alex Petrov", company: "BuildRight", purpose: "Delivery", phone: "+1 555-0106", host: "Emily Park", hostDepartment: "HR", status: "Pending", type: "Delivery", date: "2026-03-28", visitCount: 1, idVerified: false },
  { id: "v7", name: "Jenna Brooks", company: "MediaPro", purpose: "Workshop", phone: "+1 555-0107", host: "Sarah Kim", hostDepartment: "Operations", status: "Approved", type: "Vendor", date: "2026-03-28", isFrequent: true, visitCount: 12, idVerified: true },
  { id: "v8", name: "Carlos Mendez", company: "SafeNet", purpose: "Security Audit", phone: "+1 555-0108", host: "David Lee", hostDepartment: "Finance", status: "Checked-out", type: "Vendor", checkIn: "07:30", checkOut: "09:45", date: "2026-03-28", visitCount: 5, idVerified: true },
  { id: "v9", name: "Raj Sharma", company: "InfoTech", purpose: "Server Maintenance", phone: "+1 555-0109", host: "James Wilson", hostDepartment: "Engineering", status: "Checked-in", type: "Contractor", checkIn: "08:45", date: "2026-03-28", visitCount: 22, isFrequent: true, idVerified: true },
  { id: "v10", name: "Emma Thompson", company: "LegalCorp", purpose: "Contract Review", phone: "+1 555-0110", host: "David Lee", hostDepartment: "Finance", status: "Pending", type: "Client", date: "2026-03-28", visitCount: 1, idVerified: false },
];

export const mockStaff: Staff[] = [
  { id: "s1", name: "James Wilson", email: "james@linq.com", department: "Engineering", role: "Admin", designation: "Engineering Manager", employeeId: "EMP001", phone: "+1 555-1001", attendance: "Present", status: "Active", checkInTime: "08:55", reportingManager: "VP Engineering" },
  { id: "s2", name: "Emily Park", email: "emily@linq.com", department: "HR", role: "Admin", designation: "HR Director", employeeId: "EMP002", phone: "+1 555-1002", attendance: "Present", status: "Active", checkInTime: "09:00", reportingManager: "CEO" },
  { id: "s3", name: "Sarah Kim", email: "sarah@linq.com", department: "Operations", role: "Employee", designation: "Operations Lead", employeeId: "EMP003", phone: "+1 555-1003", attendance: "Present", status: "Active", checkInTime: "08:45", reportingManager: "COO" },
  { id: "s4", name: "David Lee", email: "david@linq.com", department: "Finance", role: "Employee", designation: "Financial Analyst", employeeId: "EMP004", phone: "+1 555-1004", attendance: "Absent", status: "Active", reportingManager: "CFO" },
  { id: "s5", name: "Rachel Green", email: "rachel@linq.com", department: "Marketing", role: "Employee", designation: "Marketing Coordinator", employeeId: "EMP005", phone: "+1 555-1005", attendance: "Present", status: "Active", checkInTime: "09:10", reportingManager: "Marketing Director" },
  { id: "s6", name: "Michael Brown", email: "michael@linq.com", department: "Engineering", role: "Employee", designation: "Software Developer", employeeId: "EMP006", phone: "+1 555-1006", attendance: "Late", status: "Active", checkInTime: "10:15", reportingManager: "James Wilson" },
  { id: "s7", name: "Priya Gupta", email: "priya@linq.com", department: "Engineering", role: "Employee", designation: "QA Engineer", employeeId: "EMP007", phone: "+1 555-1007", attendance: "Present", status: "Active", checkInTime: "08:50", reportingManager: "James Wilson" },
  { id: "s8", name: "Alex Turner", email: "alex@linq.com", department: "Sales", role: "Employee", designation: "Sales Executive", employeeId: "EMP008", phone: "+1 555-1008", attendance: "Absent", status: "Inactive" },
];

export const mockGuards: Guard[] = [
  { id: "g1", name: "Ramesh Kumar", mobile: "+91 98765-43210", employmentType: "Outsourced", companyName: "SecureGuard Services", shift: "Morning", status: "Active", assignedLocation: "Main Gate", joiningDate: "2025-06-15", idProof: "Aadhaar", checkInsToday: 12 },
  { id: "g2", name: "Sunil Yadav", mobile: "+91 98765-43211", employmentType: "Direct", shift: "Evening", status: "Active", assignedLocation: "Building B", joiningDate: "2025-08-20", idProof: "Voter ID", checkInsToday: 8 },
  { id: "g3", name: "Mohan Singh", mobile: "+91 98765-43212", employmentType: "Outsourced", companyName: "SafeHands Security", shift: "Night", status: "Active", assignedLocation: "Parking Area", joiningDate: "2025-09-01", idProof: "Passport", checkInsToday: 3 },
  { id: "g4", name: "Deepak Verma", mobile: "+91 98765-43213", employmentType: "Direct", shift: "Morning", status: "Pending Verification", assignedLocation: "Warehouse", joiningDate: "2026-03-20", idProof: "Aadhaar", checkInsToday: 0 },
  { id: "g5", name: "Vikram Joshi", mobile: "+91 98765-43214", employmentType: "Outsourced", companyName: "SecureGuard Services", shift: "Evening", status: "Inactive", assignedLocation: "Main Gate", joiningDate: "2024-12-10", idProof: "License", checkInsToday: 0 },
];

export const activityLog: ActivityLog[] = [
  { id: "a1", type: "entry", message: "Sarah Chen checked in at Main Gate", time: "09:15 AM", severity: "info" },
  { id: "a2", type: "approval", message: "James Wilson approved Aisha Patel's visit", time: "09:10 AM", severity: "info" },
  { id: "a3", type: "alert", message: "Visitor Tom Anderson overstayed by 30 min", time: "12:00 PM", severity: "warning" },
  { id: "a4", type: "exit", message: "Carlos Mendez checked out at Main Gate", time: "09:45 AM", severity: "info" },
  { id: "a5", type: "entry", message: "Raj Sharma checked in at Building B", time: "08:45 AM", severity: "info" },
  { id: "a6", type: "alert", message: "Unauthorized re-entry attempt flagged", time: "11:30 AM", severity: "error" },
  { id: "a7", type: "exit", message: "Lisa Wong scheduled check-out at 4:00 PM", time: "10:00 AM", severity: "info" },
  { id: "a8", type: "approval", message: "Emily Park rejected Alex Petrov's request", time: "08:30 AM", severity: "warning" },
];

export const weeklyVisitorData = [
  { day: "Mon", visitors: 12, checkedOut: 10 },
  { day: "Tue", visitors: 19, checkedOut: 17 },
  { day: "Wed", visitors: 15, checkedOut: 14 },
  { day: "Thu", visitors: 22, checkedOut: 20 },
  { day: "Fri", visitors: 18, checkedOut: 16 },
  { day: "Sat", visitors: 4, checkedOut: 4 },
  { day: "Sun", visitors: 2, checkedOut: 2 },
];

export const hourlyData = [
  { hour: "8am", visitors: 3 },
  { hour: "9am", visitors: 8 },
  { hour: "10am", visitors: 12 },
  { hour: "11am", visitors: 9 },
  { hour: "12pm", visitors: 5 },
  { hour: "1pm", visitors: 7 },
  { hour: "2pm", visitors: 11 },
  { hour: "3pm", visitors: 8 },
  { hour: "4pm", visitors: 6 },
  { hour: "5pm", visitors: 3 },
];

export const visitorTypeBreakdown = [
  { type: "Client", count: 35 },
  { type: "Vendor", count: 22 },
  { type: "Interviewee", count: 18 },
  { type: "Contractor", count: 12 },
  { type: "Delivery", count: 8 },
];

export const monthlyVisitorData = [
  { month: "Jan", visitors: 245 },
  { month: "Feb", visitors: 312 },
  { month: "Mar", visitors: 289 },
  { month: "Apr", visitors: 341 },
  { month: "May", visitors: 298 },
  { month: "Jun", visitors: 267 },
];

export const departmentVisitorData = [
  { dept: "Engineering", visitors: 45 },
  { dept: "HR", visitors: 32 },
  { dept: "Finance", visitors: 28 },
  { dept: "Operations", visitors: 22 },
  { dept: "Marketing", visitors: 15 },
  { dept: "Sales", visitors: 18 },
];

export const hosts = mockStaff.filter(s => s.status === "Active").map(s => s.name);
export const departments = [...new Set(mockStaff.map(s => s.department))];
