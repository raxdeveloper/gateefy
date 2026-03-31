import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Guard } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { Plus, Search, ShieldCheck, Clock, MapPin, Upload, ToggleLeft, ToggleRight } from "lucide-react";
import { toast } from "sonner";

const GuardsPage = () => {
  const { guards, addGuard, toggleGuardStatus } = useVisitors();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [form, setForm] = useState({ name: "", mobile: "", employmentType: "Direct" as "Direct" | "Outsourced", companyName: "", shift: "Morning" as Guard["shift"], assignedLocation: "", idProof: "Aadhaar" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addGuard({
      ...form,
      status: "Pending Verification",
      joiningDate: new Date().toISOString().split('T')[0],
    });
    setForm({ name: "", mobile: "", employmentType: "Direct", companyName: "", shift: "Morning", assignedLocation: "", idProof: "Aadhaar" });
    setOpen(false);
    toast.success("Guard added. Pending verification.");
  };

  const filtered = guards.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || g.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeGuards = guards.filter(g => g.status === "Active").length;
  const pendingGuards = guards.filter(g => g.status === "Pending Verification").length;

  const shiftColors = { Morning: "bg-warning/10 text-warning", Evening: "bg-primary/10 text-primary", Night: "bg-muted text-muted-foreground" };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Guard Management</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Onboard, assign shifts, and manage guards</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-9 text-sm" onClick={() => toast.info("CSV import started (mock)")}>
            <Upload className="mr-2 h-4 w-4" /> Bulk Import
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-9 text-sm"><Plus className="mr-2 h-4 w-4" /> Add Guard</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Onboard New Guard</DialogTitle></DialogHeader>
              <form onSubmit={handleAdd} className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label className="text-xs">Full Name</Label><Input required className="h-9" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
                  <div className="space-y-1.5"><Label className="text-xs">Mobile Number</Label><Input required className="h-9" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Employment Type</Label>
                    <Select value={form.employmentType} onValueChange={(v: "Direct" | "Outsourced") => setForm({...form, employmentType: v})}>
                      <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Direct">Direct Employee</SelectItem>
                        <SelectItem value="Outsourced">Outsourced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {form.employmentType === "Outsourced" && (
                    <div className="space-y-1.5"><Label className="text-xs">Company Name</Label><Input required className="h-9" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} /></div>
                  )}
                  {form.employmentType === "Direct" && (
                    <div className="space-y-1.5">
                      <Label className="text-xs">ID Proof</Label>
                      <Select value={form.idProof} onValueChange={v => setForm({...form, idProof: v})}>
                        <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Aadhaar">Aadhaar</SelectItem>
                          <SelectItem value="Passport">Passport</SelectItem>
                          <SelectItem value="Voter ID">Voter ID</SelectItem>
                          <SelectItem value="License">Driver's License</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Shift</Label>
                    <Select value={form.shift} onValueChange={(v: Guard["shift"]) => setForm({...form, shift: v})}>
                      <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Morning">Morning</SelectItem>
                        <SelectItem value="Evening">Evening</SelectItem>
                        <SelectItem value="Night">Night</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5"><Label className="text-xs">Assigned Location</Label><Input required className="h-9" value={form.assignedLocation} onChange={e => setForm({...form, assignedLocation: e.target.value})} /></div>
                </div>
                <Button type="submit" className="w-full h-9 text-sm mt-2">Add Guard</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-success/10 flex items-center justify-center"><ShieldCheck className="h-4 w-4 text-success" /></div>
            <div><p className="text-xs text-muted-foreground">Active Guards</p><p className="text-lg font-semibold">{activeGuards}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-warning/10 flex items-center justify-center"><Clock className="h-4 w-4 text-warning" /></div>
            <div><p className="text-xs text-muted-foreground">Pending Verification</p><p className="text-lg font-semibold">{pendingGuards}</p></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center"><MapPin className="h-4 w-4 text-accent-foreground" /></div>
            <div><p className="text-xs text-muted-foreground">Locations Covered</p><p className="text-lg font-semibold">{new Set(guards.filter(g => g.status === "Active").map(g => g.assignedLocation)).size}</p></div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search guards..." className="pl-9 h-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] h-9"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Pending Verification">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Shift</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Check-ins Today</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(g => (
                <TableRow key={g.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{g.name}</p>
                      {g.companyName && <p className="text-[11px] text-muted-foreground">{g.companyName}</p>}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{g.mobile}</TableCell>
                  <TableCell><Badge variant="secondary" className="text-[11px] font-normal">{g.employmentType}</Badge></TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${shiftColors[g.shift]} border-0 text-[11px]`}>{g.shift}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{g.assignedLocation}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      g.status === "Active" ? "bg-success/10 text-success border-success/20 text-[11px]" :
                      g.status === "Pending Verification" ? "bg-warning/10 text-warning border-warning/20 text-[11px]" :
                      "bg-muted text-muted-foreground text-[11px]"
                    }>
                      {g.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-medium">{g.checkInsToday}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs"
                      onClick={() => { toggleGuardStatus(g.id); toast.success(`${g.name} status updated`); }}
                    >
                      {g.status === "Active" ? "Deactivate" : "Activate"}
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

export default GuardsPage;
