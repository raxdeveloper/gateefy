import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { departments } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { Plus, LogIn, Search, Upload, Users, Clock, UserCheck } from "lucide-react";
import { toast } from "sonner";

const StaffPage = () => {
  const { staff, addStaff, toggleStaffAttendance } = useVisitors();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", department: "", role: "Employee", designation: "", phone: "" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addStaff({
      name: form.name,
      email: form.email,
      department: form.department,
      role: form.role,
      designation: form.designation,
      employeeId: `EMP${String(staff.length + 1).padStart(3, '0')}`,
      phone: form.phone,
      attendance: "Absent",
      status: "Active",
    });
    setForm({ name: "", email: "", department: "", role: "Employee", designation: "", phone: "" });
    setOpen(false);
    toast.success("Employee onboarded! Data updated across all views.");
  };

  const toggleAttendance = (id: string) => toggleStaffAttendance(id);

  const filtered = staff.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "all" || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const presentCount = staff.filter(s => s.attendance === "Present").length;
  const lateCount = staff.filter(s => s.attendance === "Late").length;
  const activeCount = staff.filter(s => s.status === "Active").length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Staff Management</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Manage employees, onboarding & attendance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-9 text-sm" onClick={() => toast.info("CSV template downloaded (mock)")}>
            <Upload className="mr-2 h-4 w-4" /> Bulk Upload
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-9 text-sm"><Plus className="mr-2 h-4 w-4" /> Add Employee</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Onboard New Employee</DialogTitle></DialogHeader>
              <form onSubmit={handleAdd} className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label className="text-xs">Full Name</Label><Input required className="h-9" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
                  <div className="space-y-1.5"><Label className="text-xs">Official Email</Label><Input required type="email" className="h-9" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label className="text-xs">Phone</Label><Input required className="h-9" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
                  <div className="space-y-1.5"><Label className="text-xs">Designation</Label><Input required className="h-9" value={form.designation} onChange={e => setForm({...form, designation: e.target.value})} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Department</Label>
                    <Select value={form.department} onValueChange={v => setForm({...form, department: v})}>
                      <SelectTrigger className="h-9"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Role</Label>
                    <Select value={form.role} onValueChange={v => setForm({...form, role: v})}>
                      <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Employee">Employee</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button type="submit" className="w-full h-9 text-sm mt-2">Onboard Employee</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-success/10 flex items-center justify-center"><UserCheck className="h-4 w-4 text-success" /></div>
            <div><p className="text-xs text-muted-foreground">Present Today</p><p className="text-lg font-semibold">{presentCount}/{staff.length}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-warning/10 flex items-center justify-center"><Clock className="h-4 w-4 text-warning" /></div>
            <div><p className="text-xs text-muted-foreground">Late Today</p><p className="text-lg font-semibold">{lateCount}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center"><Users className="h-4 w-4 text-accent-foreground" /></div>
            <div><p className="text-xs text-muted-foreground">Active Employees</p><p className="text-lg font-semibold">{activeCount}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search employees..." className="pl-9 h-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={deptFilter} onValueChange={setDeptFilter}>
              <SelectTrigger className="w-[160px] h-9"><SelectValue placeholder="Department" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(s => (
                <TableRow key={s.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.email}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{s.employeeId}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{s.department}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{s.designation}</TableCell>
                  <TableCell><Badge variant="secondary" className="text-[11px] font-normal">{s.role}</Badge></TableCell>
                  <TableCell>
                    <Badge variant="outline" className={s.status === "Active" ? "bg-success/10 text-success border-success/20 text-[11px]" : "bg-muted text-muted-foreground text-[11px]"}>
                      {s.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className={
                        s.attendance === "Present" ? "bg-success/10 text-success border-success/20 text-[11px]" :
                        s.attendance === "Late" ? "bg-warning/10 text-warning border-warning/20 text-[11px]" :
                        "bg-muted text-muted-foreground text-[11px]"
                      }>
                        {s.attendance}
                      </Badge>
                      {s.checkInTime && <span className="text-[11px] text-muted-foreground">{s.checkInTime}</span>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => toggleAttendance(s.id)}>
                      <LogIn className="h-3 w-3 mr-1" /> {s.attendance === "Present" || s.attendance === "Late" ? "Check Out" : "Check In"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default StaffPage;
