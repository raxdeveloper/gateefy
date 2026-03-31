import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import { weeklyVisitorData, hourlyData, visitorTypeBreakdown, monthlyVisitorData, departmentVisitorData } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { Download, TrendingUp, Users, Clock, AlertTriangle, FileText, Calendar } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

const COLORS = [
  "hsl(243 75% 59%)",
  "hsl(243 75% 72%)",
  "hsl(199 89% 48%)",
  "hsl(152 69% 41%)",
  "hsl(38 92% 50%)",
];

const Analytics = () => {
  const { visitors, staff } = useVisitors();
  const [exportFormat, setExportFormat] = useState("csv");

  const overstayCount = visitors.filter(v => v.status === "Checked-in" && v.checkIn).length;
  const avgDuration = "2.5 hrs";
  const lateCheckIns = staff.filter(s => s.attendance === "Late").length;
  const totalVisitors = visitors.length;

  const handleExport = () => {
    if (exportFormat === "csv") {
      const headers = ["Name", "Company", "Type", "Host", "Status", "Check-in", "Check-out", "Date"];
      const rows = visitors.map(v => [
        v.name, v.company, v.type, v.host, v.status,
        v.checkIn || "", v.checkOut || "", v.date
      ]);
      const csvContent = [headers, ...rows].map(r => r.join(",")).join("\n");
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `linq-visitor-report-${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("CSV report downloaded with live visitor data!");
    } else {
      toast.info(`${exportFormat.toUpperCase()} export — use CSV for live data download`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Visitor trends, security reports, and insights</p>
        </div>
        <div className="flex gap-2">
          <Select value={exportFormat} onValueChange={setExportFormat}>
            <SelectTrigger className="w-[100px] h-9"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="excel">Excel</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="h-9 text-sm" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Visitors", value: totalVisitors, icon: Users, color: "bg-indigo-100 text-indigo-600" },
          { label: "Avg. Duration", value: avgDuration, icon: Clock, color: "bg-sky-100 text-sky-600" },
          { label: "Overstays", value: overstayCount, icon: AlertTriangle, color: "bg-red-100 text-red-500" },
          { label: "Late Check-ins", value: lateCheckIns, icon: TrendingUp, color: "bg-amber-100 text-amber-500" },
        ].map(m => (
          <Card key={m.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${m.color}`}>
                <m.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{m.label}</p>
                <p className="text-lg font-semibold">{m.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Weekly Visitors</CardTitle>
              <Badge variant="secondary" className="text-[11px] font-normal">This Week</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weeklyVisitorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 90%)" vertical={false} />
                <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(240 6% 90%)", fontSize: "12px" }} />
                <Bar dataKey="visitors" fill="hsl(243 75% 59%)" radius={[6, 6, 0, 0]} name="Visitors" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Peak Hours</CardTitle>
              <Badge variant="secondary" className="text-[11px] font-normal">Today</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 90%)" vertical={false} />
                <XAxis dataKey="hour" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(240 6% 90%)", fontSize: "12px" }} />
                <Line type="monotone" dataKey="visitors" stroke="hsl(243 75% 59%)" strokeWidth={2}
                  dot={{ fill: "hsl(243 75% 59%)", r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Visitor Type Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="flex items-center gap-8">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie data={visitorTypeBreakdown} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                    paddingAngle={3} dataKey="count" nameKey="type">
                    {visitorTypeBreakdown.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(240 6% 90%)", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {visitorTypeBreakdown.map((item, i) => (
                  <div key={item.type} className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-xs text-muted-foreground">{item.type}</span>
                    <span className="text-xs font-medium ml-auto">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dept bar */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Visitors by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={departmentVisitorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240 6% 90%)" horizontal={false} />
                <XAxis type="number" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="dept" type="category" fontSize={11} tickLine={false} axisLine={false} width={80} />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(240 6% 90%)", fontSize: "12px" }} />
                <Bar dataKey="visitors" fill="hsl(243 75% 72%)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Security Reports */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Security Reports</CardTitle>
            <Badge variant="outline" className="bg-red-50 text-red-500 border-red-200 text-[11px]">
              {overstayCount} Overstays
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Overstay */}
            <div className="rounded-lg border p-4 space-y-2">
              <h4 className="text-sm font-medium flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" /> Overstay Report
              </h4>
              <p className="text-xs text-muted-foreground">Visitors checked-in but not yet checked-out</p>
              <div className="space-y-1.5 mt-3">
                {visitors.filter(v => v.status === "Checked-in").slice(0, 3).map(v => (
                  <div key={v.id} className="flex justify-between text-xs">
                    <span>{v.name} — {v.company}</span>
                    <Badge variant="outline" className="bg-amber-50 text-amber-500 border-amber-200 text-[10px]">
                      In since {v.checkIn}
                    </Badge>
                  </div>
                ))}
                {visitors.filter(v => v.status === "Checked-in").length === 0 && (
                  <p className="text-xs text-muted-foreground">No current overstays</p>
                )}
              </div>
            </div>
            {/* Unauthorized */}
            <div className="rounded-lg border p-4 space-y-2">
              <h4 className="text-sm font-medium flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" /> Unauthorized Entry Report
              </h4>
              <p className="text-xs text-muted-foreground">Invalid, blocked or blacklisted pass attempts</p>
              <div className="space-y-1.5 mt-3">
                {visitors.filter(v => v.isBlacklisted).slice(0, 3).map(v => (
                  <div key={v.id} className="flex justify-between text-xs">
                    <span>{v.name} — {v.company}</span>
                    <Badge variant="outline" className="bg-red-50 text-red-500 border-red-200 text-[10px]">Blacklisted</Badge>
                  </div>
                ))}
                <div className="flex justify-between text-xs">
                  <span>Unknown — Expired pass scan</span>
                  <Badge variant="outline" className="bg-red-50 text-red-500 border-red-200 text-[10px]">Blocked</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-schedule Reports */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-sm font-medium">Scheduled Reports</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-3 border-b">
            <div>
              <p className="text-sm font-medium">Daily Visitor Summary</p>
              <p className="text-xs text-muted-foreground">Sent to admin@linq.com every day at 6 PM</p>
            </div>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 text-[11px]">Active</Badge>
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium">Weekly Security Report</p>
              <p className="text-xs text-muted-foreground">Sent to security@linq.com every Monday</p>
            </div>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 text-[11px]">Active</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
