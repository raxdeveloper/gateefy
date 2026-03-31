import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockVisitors, Visitor } from "@/lib/mock-data";
import { Check, X, User, Bell, Clock } from "lucide-react";
import { toast } from "sonner";

const EmployeePanel = () => {
  const [visitors, setVisitors] = useState<Visitor[]>(
    mockVisitors.filter((v) => v.status === "Pending" || v.status === "Approved")
  );

  const handleAction = (id: string, action: "Approved" | "Rejected") => {
    setVisitors((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: action === "Approved" ? "Approved" : "Checked-out" as any } : v))
    );
    toast.success(action === "Approved" ? "Visitor approved. Notification sent." : "Visitor request rejected.");
  };

  const pendingCount = visitors.filter(v => v.status === "Pending").length;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Employee Panel</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Incoming visitor requests & approvals</p>
        </div>
        {pendingCount > 0 && (
          <Badge className="bg-warning/10 text-warning border-warning/20" variant="outline">
            <Bell className="h-3 w-3 mr-1" /> {pendingCount} Pending
          </Badge>
        )}
      </div>

      {visitors.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
              <Check className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No pending visitors</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {visitors.map((v) => (
            <Card key={v.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="h-11 w-11 rounded-full bg-accent flex items-center justify-center shrink-0 text-accent-foreground font-semibold text-sm">
                  {v.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{v.name}</p>
                    <Badge variant="outline" className={v.status === "Pending" ? "bg-warning/10 text-warning border-warning/20 text-[11px]" : "bg-success/10 text-success border-success/20 text-[11px]"}>
                      {v.status}
                    </Badge>
                    <Badge variant="secondary" className="text-[11px] font-normal">{v.type}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{v.company} · {v.purpose}</p>
                  <div className="flex items-center gap-1 mt-1 text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" /> Requested today
                    {v.idVerified && <span className="ml-2">✓ ID Verified</span>}
                  </div>
                </div>
                {v.status === "Pending" && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" className="h-8 text-xs" onClick={() => handleAction(v.id, "Approved")}>
                      <Check className="h-3.5 w-3.5 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => handleAction(v.id, "Rejected")}>
                      <X className="h-3.5 w-3.5 mr-1" /> Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeePanel;
