import { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Upload, Shield, Clock, FileText, User, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useCompany } from "@/contexts/CompanyContext";
import { useState } from "react";

const SettingsPage = () => {
  const { companyName, setCompanyName, logoUrl, setLogoUrl } = useCompany();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [features, setFeatures] = useState({
    preApproval: true,
    kioskMode: true,
    gatePass: true,
    analytics: true,
    guardManagement: true,
    bulkUpload: true,
    ndaRequired: false,
    idRequired: true,
    reEntryAllowed: false,
  });
  const [passExpiry, setPassExpiry] = useState("same-day");
  const [dataRetention, setDataRetention] = useState("6months");
  const [maxVisitors, setMaxVisitors] = useState("10");

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-foreground tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Configure your workspace and security policies</p>
      </div>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Company Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Company Name</Label>
              <Input className="h-9" value={companyName} onChange={e => setCompanyName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Company Logo</Label>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (file.size > 5 * 1024 * 1024) {
                      toast.error("File must be under 5MB");
                      return;
                    }
                    const url = URL.createObjectURL(file);
                    setLogoUrl(url);
                    toast.success("Logo uploaded successfully");
                  }
                }}
              />
              {logoUrl ? (
                <div className="relative border rounded-lg p-2 h-20 flex items-center justify-center bg-muted/30">
                  <img src={logoUrl} alt="Company logo" className="max-h-16 max-w-full object-contain" />
                  <button
                    onClick={() => setLogoUrl(null)}
                    className="absolute top-1 right-1 h-5 w-5 rounded-full bg-destructive/10 text-destructive flex items-center justify-center hover:bg-destructive/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border border-dashed rounded-lg p-4 text-center cursor-pointer hover:bg-muted/50 transition-colors h-20 flex flex-col items-center justify-center"
                >
                  <Upload className="h-4 w-4 text-muted-foreground mb-1" />
                  <span className="text-xs text-muted-foreground">Click to upload logo</span>
                  <span className="text-[10px] text-muted-foreground">PNG, JPG up to 5MB</span>
                </div>
              )}
            </div>
          </div>
          <Button className="h-9 text-sm" onClick={() => toast.success("Settings saved")}>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Badge Template Preview</CardTitle>
            <Badge variant="secondary" className="text-[11px]">Customizable</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <div className="border rounded-xl p-6 w-72 text-center space-y-3 bg-card shadow-sm">
              <div className="flex items-center justify-center gap-2 mb-2">
                {logoUrl ? (
                  <img src={logoUrl} alt={companyName} className="h-6 w-auto object-contain" />
                ) : (
                  <Shield className="h-4 w-4 text-primary" />
                )}
                <span className="text-xs font-semibold text-primary tracking-tight">{companyName}</span>
              </div>
              <Separator />
              <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mx-auto">
                <User className="h-7 w-7 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold text-sm">Visitor Name</p>
                <p className="text-xs text-muted-foreground">Company Name</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-left">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Host</p>
                  <p className="text-xs font-medium">Staff Name</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Department</p>
                  <p className="text-xs font-medium">Engineering</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Valid Until</p>
                  <p className="text-xs font-medium">Today, 6:00 PM</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Pass #</p>
                  <p className="text-xs font-medium">LNQ-0042</p>
                </div>
              </div>
              <div className="pt-1 flex justify-center">
                <QRCodeSVG value="LINQ-BADGE-PREVIEW" size={80} />
              </div>
              <Badge className="bg-success/10 text-success border-success/20 text-[10px]" variant="outline">● Active</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Security & Compliance</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Gate Pass Expiry</Label>
              <Select value={passExpiry} onValueChange={setPassExpiry}>
                <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="4hours">4 Hours</SelectItem>
                  <SelectItem value="same-day">Same Day</SelectItem>
                  <SelectItem value="24hours">24 Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Data Retention</Label>
              <Select value={dataRetention} onValueChange={setDataRetention}>
                <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="30days">30 Days</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Max Visitors per Host</Label>
              <Input className="h-9" type="number" value={maxVisitors} onChange={e => setMaxVisitors(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Feature Toggles</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(features).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-1">
              <Label className="text-sm capitalize font-normal">{key.replace(/([A-Z])/g, " $1").trim()}</Label>
              <Switch checked={value} onCheckedChange={v => setFeatures(prev => ({ ...prev, [key]: v }))} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Audit Log</CardTitle>
            <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => toast.success("Audit log exported")}>
              <FileText className="h-3 w-3 mr-1" /> Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { action: "Settings updated by Admin", time: "2 hours ago" },
              { action: "Guard Deepak Verma onboarded", time: "5 hours ago" },
              { action: "Visitor blacklist updated", time: "1 day ago" },
              { action: "Badge template modified", time: "2 days ago" },
              { action: "Bulk employee upload (12 records)", time: "3 days ago" },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-sm">{log.action}</span>
                </div>
                <span className="text-xs text-muted-foreground">{log.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
