import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hosts } from "@/lib/mock-data";
import { useVisitors } from "@/contexts/VisitorContext";
import { GatePass } from "@/components/GatePass";
import {
  ScanLine, UserPlus, Clock, CheckCircle2, Building2,
  QrCode, ArrowLeft, Wifi, RefreshCw
} from "lucide-react";
import { toast } from "sonner";
import { Visitor } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";

type KioskStep = "home" | "scan" | "form" | "waiting" | "pass";

const Kiosk = () => {
  const { addVisitor, visitors, approveVisitor } = useVisitors();
  const [step, setStep] = useState<KioskStep>("home");
  const [form, setForm] = useState({ name: "", company: "", purpose: "", phone: "", host: "" });
  const [createdId, setCreatedId] = useState<string>("");
  const [scanInput, setScanInput] = useState("");
  const [foundVisitor, setFoundVisitor] = useState<Visitor | null>(null);
  const [pollCount, setPollCount] = useState(0);

  // Poll context for approval when waiting
  useEffect(() => {
    if (step !== "waiting" || !createdId) return;
    const interval = setInterval(() => {
      const v = visitors.find(x => x.id === createdId);
      if (v && v.status === "Approved") {
        clearInterval(interval);
        setStep("pass");
        toast.success("Your visit has been approved! Here's your gate pass.");
      }
      setPollCount(c => c + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, [step, createdId, visitors]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.host) { toast.error("Please select a host"); return; }
    const newVisitor = addVisitor({ ...form, type: "Client", hostDepartment: "General" });
    setCreatedId(newVisitor.id);
    setStep("waiting");
    setPollCount(0);
    toast.info("Request sent. Waiting for host approval...");
  };

  const handleScanSearch = () => {
    if (!scanInput.trim()) return;
    // Search by name or pass ID
    const found = visitors.find(v =>
      v.name.toLowerCase().includes(scanInput.toLowerCase()) ||
      v.id.toLowerCase().includes(scanInput.toLowerCase())
    );
    if (found) {
      setFoundVisitor(found);
      if (found.status === "Approved") {
        approveVisitor(found.id); // Simulate QR scan check-in
      }
      setStep("pass");
    } else {
      toast.error("No matching visitor record found. Please register as a new visitor.");
    }
  };

  const reset = () => {
    setStep("home");
    setForm({ name: "", company: "", purpose: "", phone: "", host: "" });
    setCreatedId("");
    setScanInput("");
    setFoundVisitor(null);
    setPollCount(0);
  };

  const passVisitor = foundVisitor || visitors.find(v => v.id === createdId);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center z-50 p-4">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-indigo-500/20 border border-indigo-400/30 rounded-xl flex items-center justify-center">
            <Building2 className="h-5 w-5 text-indigo-300" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">Linq Business</p>
            <p className="text-indigo-300/70 text-xs">Visitor Kiosk</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-indigo-300/60 text-xs">
          <Wifi className="h-3.5 w-3.5" />
          <span>{new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* HOME */}
        {step === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-8 max-w-lg w-full"
          >
            <div className="text-center space-y-3">
              <h1 className="text-4xl font-bold text-white">Welcome</h1>
              <p className="text-indigo-200/80 text-lg">How would you like to check in today?</p>
            </div>
            <div className="grid grid-cols-2 gap-5 w-full">
              <Card
                className="bg-white/10 border-white/10 hover:bg-white/20 hover:border-indigo-400/50 cursor-pointer transition-all duration-200 group"
                onClick={() => setStep("scan")}
              >
                <CardContent className="p-8 flex flex-col items-center gap-4">
                  <div className="h-16 w-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500/30 transition-colors">
                    <ScanLine className="h-8 w-8 text-indigo-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white text-lg">Scan QR Code</p>
                    <p className="text-indigo-200/70 text-xs mt-1">Pre-approved visitors</p>
                  </div>
                </CardContent>
              </Card>
              <Card
                className="bg-white/10 border-white/10 hover:bg-white/20 hover:border-indigo-400/50 cursor-pointer transition-all duration-200 group"
                onClick={() => setStep("form")}
              >
                <CardContent className="p-8 flex flex-col items-center gap-4">
                  <div className="h-16 w-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center group-hover:bg-indigo-500/30 transition-colors">
                    <UserPlus className="h-8 w-8 text-indigo-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white text-lg">Walk-in Visitor</p>
                    <p className="text-indigo-200/70 text-xs mt-1">New / unplanned visit</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-indigo-300/50 hover:text-indigo-300"
              onClick={() => window.history.back()}
            >
              Exit Kiosk Mode
            </Button>
          </motion.div>
        )}

        {/* SCAN */}
        {step === "scan" && (
          <motion.div
            key="scan"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center gap-6 max-w-sm w-full"
          >
            <div className="h-20 w-20 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
              <QrCode className="h-10 w-10 text-indigo-300 animate-pulse" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white">Scan or Search</h2>
              <p className="text-indigo-200/70 mt-1 text-sm">Enter your name or visitor ID to find your pass</p>
            </div>
            <div className="w-full border-2 border-dashed border-indigo-400/30 rounded-2xl p-6 flex items-center justify-center text-indigo-200/40 text-sm">
              📷 Camera Preview (Hardware Required)
            </div>
            <div className="w-full space-y-3">
              <Input
                className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/40 h-12"
                placeholder="Type your name or visitor ID..."
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleScanSearch()}
              />
              <Button className="w-full h-11 bg-indigo-600 hover:bg-indigo-700" onClick={handleScanSearch}>
                <ScanLine className="h-4 w-4 mr-2" /> Find My Pass
              </Button>
            </div>
            <Button variant="ghost" className="text-indigo-300/60" onClick={() => setStep("home")}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>
          </motion.div>
        )}

        {/* FORM */}
        {step === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <Card className="bg-white/10 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-xl font-bold text-white mb-1 text-center">New Visitor Check-in</h2>
                <p className="text-indigo-200/60 text-xs text-center mb-6">Fill in your details to request access</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-indigo-200 text-xs">Full Name *</Label>
                      <Input required className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/30 h-10"
                        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-indigo-200 text-xs">Company *</Label>
                      <Input required className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/30 h-10"
                        value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-indigo-200 text-xs">Purpose of Visit *</Label>
                    <Input required className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/30 h-10"
                      value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} placeholder="e.g. Meeting, Interview" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-indigo-200 text-xs">Mobile Number *</Label>
                      <Input required className="bg-white/10 border-white/20 text-white placeholder:text-indigo-200/30 h-10"
                        value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91..." />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-indigo-200 text-xs">Whom to Meet *</Label>
                      <Select value={form.host} onValueChange={v => setForm({ ...form, host: v })}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white h-10">
                          <SelectValue placeholder="Select host" />
                        </SelectTrigger>
                        <SelectContent>
                          {hosts.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                      onClick={() => setStep("home")}>
                      <ArrowLeft className="h-4 w-4 mr-2" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                      Submit Request
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* WAITING */}
        {step === "waiting" && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-6 text-center max-w-sm"
          >
            <div className="h-24 w-24 bg-amber-500/20 rounded-full flex items-center justify-center">
              <Clock className="h-12 w-12 text-amber-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Waiting for Approval</h2>
              <p className="text-indigo-200/70 mt-2 text-sm">
                Your host has been notified. Please wait while they approve your visit.
              </p>
            </div>
            <div className="flex items-center gap-2 text-indigo-300/50 text-xs">
              <RefreshCw className="h-3 w-3 animate-spin" />
              Checking status... ({pollCount})
            </div>
            <p className="text-indigo-200/40 text-xs">
              💡 Tip: An admin can approve this from the Dashboard or Visitor Log
            </p>
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              onClick={reset}
            >
              Start Over
            </Button>
          </motion.div>
        )}

        {/* PASS */}
        {step === "pass" && passVisitor && (
          <motion.div
            key="pass"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-5 max-w-sm w-full"
          >
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
              <span className="font-bold text-lg">Access Approved!</span>
            </div>
            <GatePass visitor={passVisitor} companyName="Linq Business" showDownload={true} />
            <Button
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
              onClick={reset}
            >
              Done — Return to Home
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Kiosk;
