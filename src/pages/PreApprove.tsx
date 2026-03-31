import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hosts } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { useCompany } from "@/contexts/CompanyContext";
import { GatePass } from "@/components/GatePass";
import { CheckCircle2, ArrowLeft, QrCode, Send } from "lucide-react";
import { toast } from "sonner";
import { Visitor } from "@/lib/mock-data";

const PreApprove = () => {
  const { addVisitor } = useVisitors();
  const { companyName } = useCompany();
  const [step, setStep] = useState<"form" | "success">("form");
  const [createdVisitor, setCreatedVisitor] = useState<Visitor | null>(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    purpose: "",
    phone: "",
    host: "",
    type: "Client" as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.host) {
      toast.error("Please select a host");
      return;
    }
    const newVisitor = addVisitor({ ...form, hostDepartment: "General" });
    setCreatedVisitor(newVisitor);
    setStep("success");
    toast.success(`Invitation sent to ${form.name}!`);
  };

  const reset = () => {
    setStep("form");
    setCreatedVisitor(null);
    setForm({ name: "", company: "", purpose: "", phone: "", host: "", type: "Client" });
  };

  if (step === "success" && createdVisitor) {
    return (
      <div className="max-w-md mx-auto space-y-6 py-6">
        <div className="text-center space-y-2">
          <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <h2 className="text-xl font-semibold">Pre-Approval Sent!</h2>
          <p className="text-muted-foreground text-sm">
            {form.name} from {form.company} has been pre-approved and is now in the Visitor Log as{" "}
            <span className="font-medium text-amber-600">Pending</span> (awaiting final check-in).
          </p>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
          <Send className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-indigo-700">
            <p className="font-medium">Digital invite sent</p>
            <p className="text-xs mt-0.5 text-indigo-500">QR code gate pass generated. Share below or download as PNG.</p>
          </div>
        </div>

        <GatePass visitor={createdVisitor} companyName={companyName} showDownload={true} />

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={reset}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Pre-approve Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Pre-Approve Visitor</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Send a digital invitation with a QR code gate pass to your visitor
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b">
            <div className="h-10 w-10 bg-indigo-100 rounded-xl flex items-center justify-center">
              <QrCode className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-semibold">Visitor Pre-Approval Form</p>
              <p className="text-xs text-muted-foreground">A QR gate pass will be auto-generated on submit</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="e.g. Acme Corp"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose of Visit *</Label>
              <Input
                id="purpose"
                required
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                placeholder="e.g. Business Meeting, Interview, Client Demo"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number *</Label>
                <Input
                  id="phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                />
              </div>
              <div className="space-y-2">
                <Label>Visitor Type</Label>
                <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as typeof form.type })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Client">Client</SelectItem>
                    <SelectItem value="Vendor">Vendor</SelectItem>
                    <SelectItem value="Interviewee">Interviewee</SelectItem>
                    <SelectItem value="Contractor">Contractor</SelectItem>
                    <SelectItem value="Delivery">Delivery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Host (Who to meet) *</Label>
              <Select required value={form.host} onValueChange={(v) => setForm({ ...form, host: v })}>
                <SelectTrigger><SelectValue placeholder="Choose a host employee" /></SelectTrigger>
                <SelectContent>
                  {hosts.map((h) => (
                    <SelectItem key={h} value={h}>{h}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 font-semibold mt-2"
            >
              <QrCode className="h-4 w-4 mr-2" /> Pre-Approve & Generate Gate Pass
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PreApprove;
