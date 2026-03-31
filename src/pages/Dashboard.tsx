import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users, UserCheck, Clock, Briefcase, UserPlus, FileText,
  ArrowUpRight, ArrowDownRight, LogIn, LogOut, AlertTriangle,
  CheckCircle2, XCircle, ShieldCheck
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { weeklyVisitorData } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Dashboard = () => {
  const navigate = useNavigate();
  const { visitors, staff, guards, activityLog, approveVisitor, rejectVisitor } = useVisitors();

  const todayVisitors = visitors.length;
  const activeVisitors = visitors.filter(v => v.status === "Checked-in").length;
  const pendingApprovals = visitors.filter(v => v.status === "Pending").length;
  const staffPresent = staff.filter(s => s.attendance === "Present" || s.attendance === "Late").length;
  const guardsOnDuty = guards.filter(g => g.status === "Active").length;

  const metrics = [
    { label: "Visitors Today", value: todayVisitors, icon: Users, change: "+12%", up: true, color: "bg-[#114C5A]/10 text-[#114C5A]" },
    { label: "Active Now", value: activeVisitors, icon: UserCheck, change: "+3", up: true, color: "bg-emerald-100 text-emerald-600" },
    { label: "Pending Approvals", value: pendingApprovals, icon: Clock, change: `${pendingApprovals} new`, up: false, color: "bg-amber-100 text-amber-600" },
    { label: "Staff Present", value: `${staffPresent}/${staff.length}`, icon: Briefcase, change: "92%", up: true, color: "bg-sky-100 text-sky-600" },
  ];

  const activityIcons = {
    entry: LogIn,
    exit: LogOut,
    alert: AlertTriangle,
    approval: CheckCircle2,
  };

  const severityColors = {
    info: "text-[#114C5A]",
    warning: "text-amber-500",
    error: "text-red-500",
  };

  const handleApprove = (id: string, name: string) => {
    approveVisitor(id);
    toast.success(`${name} approved successfully`);
  };

  const handleReject = (id: string, name: string) => {
    rejectVisitor(id);
    toast.error(`${name}'s request rejected`);
  };

  const pendingList = visitors.filter(v => v.status === "Pending");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Welcome back. Here's today's overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 text-xs">
            <ShieldCheck className="h-3 w-3 mr-1" /> {guardsOnDuty} Guards on Duty
          </Badge>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-[13px] text-muted-foreground font-medium">{m.label}</p>
                  <p className="text-2xl font-semibold tracking-tight">{m.value}</p>
                </div>
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${m.color}`}>
                  <m.icon className="h-4 w-4" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {m.up ? <ArrowUpRight className="h-3 w-3 text-emerald-500" /> : <ArrowDownRight className="h-3 w-3 text-amber-500" />}
                <span className={`text-xs font-medium ${m.up ? "text-emerald-600" : "text-amber-600"}`}>{m.change}</span>
                <span className="text-xs text-muted-foreground ml-1">vs yesterday</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Daily Visitor Trend</CardTitle>
              <Badge variant="secondary" className="text-[11px] font-normal">This Week</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyVisitorData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 90%)" vertical={false} />
                <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(240 6% 90%)", fontSize: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} />
                <Bar dataKey="visitors" fill="#FFC801" radius={[6, 6, 0, 0]} name="Checked In" />
                <Bar dataKey="checkedOut" fill="#114C5A" radius={[6, 6, 0, 0]} name="Checked Out" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Live Activity */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Live Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0 max-h-[280px] overflow-y-auto">
            {activityLog.slice(0, 10).map((log) => {
              const Icon = activityIcons[log.type];
              return (
                <div key={log.id} className="flex items-start gap-3 py-2.5 border-b border-border/50 last:border-0">
                  <div className={`mt-0.5 ${severityColors[log.severity || "info"]}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-foreground leading-snug">{log.message}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{log.time}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start h-9 text-sm bg-[#FFC801] hover:bg-[#FF9932] text-[#114C5A] font-bold" onClick={() => navigate("/pre-approve")}>
              <UserPlus className="mr-2 h-4 w-4" /> Pre-Approve Visitor
            </Button>
            <Button className="w-full justify-start h-9 text-sm" variant="outline" onClick={() => navigate("/staff")}>
              <Briefcase className="mr-2 h-4 w-4" /> Manage Staff
            </Button>
            <Button className="w-full justify-start h-9 text-sm" variant="outline" onClick={() => navigate("/analytics")}>
              <FileText className="mr-2 h-4 w-4" /> View Reports
            </Button>
            <Button className="w-full justify-start h-9 text-sm" variant="outline" onClick={() => navigate("/guards")}>
              <Users className="mr-2 h-4 w-4" /> Manage Guards
            </Button>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              {pendingList.length > 0 && (
                <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200 text-[11px]">
                  {pendingList.length} pending
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-0">
            {pendingList.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-6">No pending approvals 🎉</p>
            )}
            {pendingList.map((v) => (
              <div key={v.id} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-8 w-8 rounded-full bg-[#114C5A]/10 flex items-center justify-center text-[#114C5A] text-xs font-bold flex-shrink-0">
                    {v.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium truncate">{v.name}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{v.company} · Host: {v.host}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700 px-3"
                    onClick={() => handleApprove(v.id, v.name)}
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs text-red-500 border-red-200 hover:bg-red-50 px-3"
                    onClick={() => handleReject(v.id, v.name)}
                  >
                    <XCircle className="h-3 w-3 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
