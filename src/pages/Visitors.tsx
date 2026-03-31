import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Visitor, VisitorStatus } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { useCompany } from "@/contexts/CompanyContext";
import { GatePass } from "@/components/GatePass";
import {
  Search, UserPlus, Eye, Star, Ban, ShieldCheck,
  LogIn, LogOut, CheckCircle2, XCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const statusStyles: Record<VisitorStatus, string> = {
  Pending: "bg-amber-50 text-amber-600 border-amber-200",
  Approved: "bg-indigo-50 text-indigo-600 border-indigo-200",
  "Checked-in": "bg-emerald-50 text-emerald-600 border-emerald-200",
  "Checked-out": "bg-slate-100 text-slate-500 border-slate-200",
};

const Visitors = () => {
  const navigate = useNavigate();
  const { visitors, approveVisitor, rejectVisitor, checkInVisitor, checkOutVisitor, blacklistVisitor } = useVisitors();
  const { companyName } = useCompany();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
  const [passDialog, setPassDialog] = useState<Visitor | null>(null);

  const filtered = visitors.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.company.toLowerCase().includes(search.toLowerCase()) ||
      v.host.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || v.status === statusFilter;
    const matchesType = typeFilter === "all" || v.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const frequentCount = visitors.filter(v => v.isFrequent).length;
  const activeCount = visitors.filter(v => v.status === "Checked-in").length;
  const blacklistedCount = visitors.filter(v => v.isBlacklisted).length;

  const handleAction = (
    action: "approve" | "reject" | "checkIn" | "checkOut" | "blacklist",
    visitor: Visitor
  ) => {
    if (action === "approve") { approveVisitor(visitor.id); toast.success(`${visitor.name} approved`); }
    else if (action === "reject") { rejectVisitor(visitor.id); toast.error(`${visitor.name} request rejected`); }
    else if (action === "checkIn") { checkInVisitor(visitor.id); toast.success(`${visitor.name} checked in`); }
    else if (action === "checkOut") { checkOutVisitor(visitor.id); toast.info(`${visitor.name} checked out`); }
    else if (action === "blacklist") { blacklistVisitor(visitor.id); toast.error(`${visitor.name} blacklisted`); }
    setSelectedVisitor(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Visitor Management</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Track, approve and manage all visitors</p>
        </div>
        <Button onClick={() => navigate("/pre-approve")} className="h-9 text-sm bg-indigo-600 hover:bg-indigo-700">
          <UserPlus className="mr-2 h-4 w-4" /> Pre-approve Visitor
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-emerald-100 flex items-center justify-center">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Active Now</p>
              <p className="text-lg font-semibold">{activeCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
              <Star className="h-4 w-4 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Frequent Visitors</p>
              <p className="text-lg font-semibold">{frequentCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-red-100 flex items-center justify-center">
              <Ban className="h-4 w-4 text-red-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Blacklisted</p>
              <p className="text-lg font-semibold">{blacklistedCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, company, or host..."
                className="pl-9 h-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] h-9"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Checked-in">Checked-in</SelectItem>
                <SelectItem value="Checked-out">Checked-out</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px] h-9"><SelectValue placeholder="Type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Client">Client</SelectItem>
                <SelectItem value="Vendor">Vendor</SelectItem>
                <SelectItem value="Interviewee">Interviewee</SelectItem>
                <SelectItem value="Contractor">Contractor</SelectItem>
                <SelectItem value="Delivery">Delivery</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Host</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead className="w-32">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => (
                <TableRow
                  key={v.id}
                  className="cursor-pointer hover:bg-accent/30"
                  onClick={() => setSelectedVisitor(v)}
                >
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">
                        {v.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium">{v.name}</span>
                      {v.isFrequent && <Star className="h-3 w-3 text-amber-400 fill-amber-400" />}
                      {v.isBlacklisted && <Ban className="h-3 w-3 text-red-500" />}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{v.company}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-[11px] font-normal">{v.type}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{v.host}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${statusStyles[v.status]} text-[11px]`}>{v.status}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{v.checkIn || "—"}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{v.checkOut || "—"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-7 w-7" title="View Pass"
                        onClick={() => setPassDialog(v)}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      {v.status === "Pending" && (
                        <>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-emerald-600" title="Approve"
                            onClick={() => handleAction("approve", v)}>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500" title="Reject"
                            onClick={() => handleAction("reject", v)}>
                            <XCircle className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                      {v.status === "Approved" && (
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-indigo-600" title="Check In"
                          onClick={() => handleAction("checkIn", v)}>
                          <LogIn className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      {v.status === "Checked-in" && (
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-600" title="Check Out"
                          onClick={() => handleAction("checkOut", v)}>
                          <LogOut className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No visitors found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Visitor Profile Dialog */}
      <Dialog open={!!selectedVisitor} onOpenChange={() => setSelectedVisitor(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Visitor Profile</DialogTitle>
          </DialogHeader>
          {selectedVisitor && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-lg">
                  {selectedVisitor.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedVisitor.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedVisitor.company}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Type", selectedVisitor.type],
                  ["Purpose", selectedVisitor.purpose],
                  ["Phone", selectedVisitor.phone],
                  ["Host", selectedVisitor.host],
                  ["Department", selectedVisitor.hostDepartment],
                  ["Status", selectedVisitor.status],
                  ["Total Visits", String(selectedVisitor.visitCount || 1)],
                  ["ID Verified", selectedVisitor.idVerified ? "Yes" : "No"],
                ].map(([label, value]) => (
                  <div key={label} className="space-y-0.5">
                    <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                {selectedVisitor.status === "Pending" && (
                  <>
                    <Button size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => handleAction("approve", selectedVisitor)}>
                      <CheckCircle2 className="h-4 w-4 mr-2" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-red-500 border-red-200"
                      onClick={() => handleAction("reject", selectedVisitor)}>
                      <XCircle className="h-4 w-4 mr-2" /> Reject
                    </Button>
                  </>
                )}
                {selectedVisitor.status === "Approved" && (
                  <Button size="sm" className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                    onClick={() => handleAction("checkIn", selectedVisitor)}>
                    <LogIn className="h-4 w-4 mr-2" /> Check In
                  </Button>
                )}
                {selectedVisitor.status === "Checked-in" && (
                  <Button size="sm" variant="outline" className="flex-1"
                    onClick={() => handleAction("checkOut", selectedVisitor)}>
                    <LogOut className="h-4 w-4 mr-2" /> Check Out
                  </Button>
                )}
                {!selectedVisitor.isBlacklisted && (
                  <Button size="sm" variant="outline" className="text-red-500 border-red-200"
                    onClick={() => handleAction("blacklist", selectedVisitor)}>
                    <Ban className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Gate Pass Dialog */}
      <Dialog open={!!passDialog} onOpenChange={() => setPassDialog(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Digital Gate Pass</DialogTitle>
          </DialogHeader>
          {passDialog && <GatePass visitor={passDialog} companyName={companyName} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Visitors;
