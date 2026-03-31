import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Shield, Building2, Bell, Users, Menu, X, CheckCircle2, ChevronRight,
  QrCode, BarChart3, UserCheck, Fingerprint, Lock, ArrowRight, Star,
  Zap, Globe, Clock, IdCard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: "", company: "", role: "", employees: "", email: "" });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: QrCode,
      title: "Digital QR Gate Passes",
      desc: "Auto-generate unique QR code passes for every visitor. Pre-approved visitors scan in instantly; walk-ins get a pass once their host approves.",
    },
    {
      icon: IdCard,
      title: "Custom Badge Designer",
      desc: "Design physical or digital visitor badges with custom fields. Support for live webcam photo capture, QR codes, and dynamic visitor mapping.",
    },
    {
      icon: UserCheck,
      title: "Smart Visitor Approvals",
      desc: "Hosts approve or reject visitor requests in one tap. Real-time notifications ensure seamless coordination between reception and employees.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Compliance",
      desc: "Detailed reports on visitor trends, peak hours, overstays, and security events. Export to CSV with one click. GDPR and DPDP compliant.",
    },
    {
      icon: Building2,
      title: "Kiosk Self Check-in",
      desc: "A sleek tablet kiosk at your reception lets visitors check in without staff assistance — scan QR or fill a quick form.",
    },
    {
      icon: Users,
      title: "Staff & Guard Management",
      desc: "Track employee attendance, manage security guards by shift, and maintain a full audit trail of who's on duty at any time.",
    },
  ];

  const workflow = [
    { step: "01", title: "Host Pre-approves", desc: "Employee fills visitor details in the app — name, company, purpose, mobile." },
    { step: "02", title: "QR Invite Sent", desc: "System auto-generates a QR gate pass and sends it via email or SMS." },
    { step: "03", title: "Visitor Scans In", desc: "At the kiosk, visitor scans or enters details. Host is notified instantly." },
    { step: "04", title: "Gate Pass Issued", desc: "Approved visitor gets a digital pass with expiry. Security scans at exit." },
  ];

  const stats = [
    { val: "2,000+", label: "Companies Secured" },
    { val: "5M+", label: "Visitors Processed" },
    { val: "50+", label: "Cities" },
    { val: "99.9%", label: "Uptime SLA" },
  ];

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate("/dashboard"), 1200);
  };

  return (
    <div className="min-h-screen text-white font-sans overflow-x-hidden bg-transparent">

      {/* ── Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#114C5A]/95 backdrop-blur-md shadow-lg border-b border-[#172B36] py-3" : "py-5"}`}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
          <div className="flex items-center gap-10">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 bg-[#FFC801] rounded-lg flex items-center justify-center">
                <Building2 className="h-4 w-4 text-[#114C5A]" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Gatefy
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-8">
              {["Product", "Features", "Pricing", "About Us"].map(item => (
                <a key={item} href="#features" className="text-[15px] font-medium text-white/80 hover:text-[#FFC801] transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-[15px] font-medium text-white/80 hover:text-[#FFC801] transition-colors"
            >
              Login
            </button>
            <Button
              size="lg"
              onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-[#FFC801] hover:bg-[#FF9932] text-[#114C5A] font-bold rounded-lg px-6 h-10 text-[14px] shadow-sm transition-colors"
            >
              Book a Demo
            </Button>
          </div>
          <button className="lg:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              className="lg:hidden absolute top-full left-0 right-0 border-t border-[#172B36] bg-[#114C5A] px-6 py-4 shadow-lg flex flex-col gap-4"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            >
              {["Product", "Features", "Pricing", "About Us"].map(item => (
                <a key={item} href="#features" className="text-base font-medium py-1 text-white border-b border-white/10" onClick={() => setMobileMenu(false)}>{item}</a>
              ))}
              <div className="pt-3 flex flex-col gap-3">
                <Button variant="outline" className="w-full h-11 border-white/20 text-white hover:bg-white/10" onClick={() => navigate("/dashboard")}>Login</Button>
                <Button className="w-full h-11 bg-[#FFC801] hover:bg-[#FF9932] text-[#114C5A]" onClick={() => { setMobileMenu(false); document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" }); }}>
                  Book a Demo
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        {/* Background decor */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#FFC801]/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-[#FF9932]/10 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#172B36] text-[#FFC801] text-sm font-semibold mb-6 border border-white/10">
                <Zap className="h-3.5 w-3.5" />
                B2B Workplace Security & VMS Platform
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-bold leading-[1.1] text-white tracking-tight mb-6">
                The Smarter Way to{" "}
                <span className="text-[#FFC801] relative inline-block">
                  Manage Visitors
                  <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#FF9932]/70" viewBox="0 0 300 8" preserveAspectRatio="none">
                    <path d="M0 4 Q 150 12 300 4" stroke="currentColor" strokeWidth="4" fill="none" />
                  </svg>
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto font-light">
                Gatefy replaces paper logs with a fully digital visitor management structure — featuring real-time approvals, custom badge printing, and instant QR generation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[#FFC801] hover:bg-[#FF9932] text-[#114C5A] h-13 px-8 text-[15px] font-bold rounded-xl shadow-lg transition-all hover:scale-105"
                  onClick={() => navigate("/dashboard")}
                >
                  View Live Demo <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-13 px-8 text-[15px] font-bold rounded-xl border-white/30 text-white hover:bg-white/10"
                  onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Request a Demo
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/60">
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#FFC801]" /> ISO 27001 Certified</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#FFC801]" /> GDPR & DPDP Compliant</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#FFC801]" /> Real-time Integration</div>
              </div>
            </motion.div>
          </div>

          {/* Hero Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-16 relative mx-auto max-w-5xl"
          >
            <div className="rounded-2xl border border-white/20 shadow-2xl overflow-hidden bg-[#172B36]">
              {/* Mock browser bar */}
              <div className="bg-[#0f1d24] px-4 py-3 flex items-center gap-2 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-amber-500" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex-1 bg-[#172B36] rounded-md px-3 py-1.5 text-xs text-white/40 mx-4 font-mono">app.gatefy.com/dashboard</div>
              </div>
              {/* Mock Dashboard UI */}
              <div className="bg-[#114C5A] p-6">
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: "Visitors Today", val: "24", icon: Users },
                    { label: "Active Now", val: "8", icon: Shield },
                    { label: "Pending", val: "3", icon: Clock },
                    { label: "Staff Present", val: "47", icon: Building2 },
                  ].map(m => (
                    <div key={m.label} className="bg-[#172B36] rounded-xl p-4 border border-white/10 shadow-sm relative overflow-hidden">
                      <div className="absolute -right-4 -top-4 opacity-[0.03]">
                        <m.icon className="h-20 w-20 text-white" />
                      </div>
                      <p className="text-xs text-white/60 mb-1">{m.label}</p>
                      <p className="text-2xl font-bold text-white">{m.val}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 bg-[#172B36] rounded-xl border border-white/10 p-4 shadow-sm">
                    <p className="text-xs font-semibold text-white/80 mb-3 uppercase tracking-wider">Visitor Log</p>
                    {[
                      { name: "Priya Sharma", company: "Acme Corp", status: "Checked-in", dot: "bg-emerald-400" },
                      { name: "Raj Kumar", company: "TechFlow", status: "Pending", dot: "bg-[#FFC801]" },
                      { name: "Sara Ali", company: "DataSync", status: "Approved", dot: "bg-sky-400" },
                    ].map(r => (
                      <div key={r.name} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-[#FFC801] text-[10px] font-bold">
                            {r.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <p className="text-xs font-medium text-white">{r.name}</p>
                            <p className="text-[10px] text-white/50">{r.company}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white/5 text-white flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} /> {r.status}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#172B36] rounded-xl border border-white/10 p-4 shadow-sm flex flex-col items-center justify-center">
                    <p className="text-xs font-semibold text-white/80 mb-3 uppercase tracking-wider w-full text-left">Latest Pass</p>
                    <div className="bg-white rounded-xl p-3 w-3/4 flex flex-col items-center shadow-lg">
                      <div className="w-full aspect-square flex items-center justify-center bg-white mb-1">
                        <QRCodeSVG value="GATEFY-PASS-2849" size={80} fgColor="#114C5A" />
                      </div>
                    </div>
                    <p className="text-[10px] text-white/60 text-center mt-3">GATEFY-PASS-2849</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 top-16 bg-[#172B36] rounded-xl shadow-xl border border-white/10 p-3 flex items-center gap-3 hidden lg:flex"
            >
              <div className="h-8 w-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <Bell className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Visitor Approved</p>
                <p className="text-[10px] text-white/50">QR pass sent to Priya</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-[#172B36]/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/10">
            {stats.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center md:px-6">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFC801] mb-1">{s.val}</h3>
                  <p className="text-sm font-semibold text-white/60 uppercase tracking-wider">{s.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24" id="features">
        <div className="max-w-7xl mx-auto px-5">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#172B36] text-[#FFC801] text-sm font-semibold mb-4 border border-white/10">
                <Star className="h-3.5 w-3.5" /> Everything You Need
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">
                A complete visitor management platform
              </h2>
              <p className="text-lg text-white/60 mt-4 font-light">From pre-approval to custom badge printing — every step is streamlined, secure, and real-time.</p>
            </div>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="bg-[#172B36]/80 backdrop-blur-md border border-white/10 rounded-2xl p-7 hover:bg-[#172B36] transition-all duration-300 group h-full">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-5 bg-[#114C5A] border border-white/5`}>
                    <f.icon className="h-5 w-5 text-[#FFC801]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FFC801] transition-colors">{f.title}</h3>
                  <p className="text-white/60 leading-relaxed text-sm font-light">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo Form ── */}
      <section className="py-24 bg-[#172B36]/50 relative border-t border-white/5" id="demo">
        <div className="max-w-5xl mx-auto px-5 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <FadeIn>
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                  See Gatefy in action at your workplace
                </h2>
                <p className="text-white/70 text-lg mb-8 leading-relaxed font-light">
                  Get a personalized walkthrough of the platform tailored to your company's size and security needs.
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Clock, text: "30-minute live demo, zero commitment" },
                    { icon: UserCheck, text: "Dedicated onboarding specialist" },
                    { icon: IdCard, text: "Custom badge designer walkthrough" },
                    { icon: Lock, text: "Enterprise security architecture review" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/80">
                      <div className="h-8 w-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-4 w-4 text-[#FFC801]" />
                      </div>
                      <span className="text-sm font-light">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
            {/* Right Form */}
            <FadeIn delay={0.15}>
              <div className="bg-[#114C5A] rounded-2xl p-8 shadow-2xl border border-white/10">
                {submitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="h-16 w-16 bg-[#172B36] rounded-full flex items-center justify-center mx-auto border border-[#FFC801]/30">
                      <CheckCircle2 className="h-8 w-8 text-[#FFC801]" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Request Received!</h3>
                    <p className="text-white/60 text-sm">Redirecting you to the demo dashboard...</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-white mb-6">Book Your Free Demo</h3>
                    <form className="space-y-4" onSubmit={handleDemoSubmit}>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-white/70">Your Name</label>
                          <Input required placeholder="Full name" className="h-10 text-sm bg-[#172B36] border-white/10 text-white"
                            value={demoForm.name} onChange={e => setDemoForm({ ...demoForm, name: e.target.value })} />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-white/70">Work Email</label>
                          <Input required type="email" placeholder="you@company.com" className="h-10 text-sm bg-[#172B36] border-white/10 text-white"
                            value={demoForm.email} onChange={e => setDemoForm({ ...demoForm, email: e.target.value })} />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-white/70">Company Name</label>
                        <Input required placeholder="Your company" className="h-10 text-sm bg-[#172B36] border-white/10 text-white"
                          value={demoForm.company} onChange={e => setDemoForm({ ...demoForm, company: e.target.value })} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-white/70">Your Role</label>
                          <Select required value={demoForm.role} onValueChange={v => setDemoForm({ ...demoForm, role: v })}>
                            <SelectTrigger className="h-10 text-sm bg-[#172B36] border-white/10 text-white"><SelectValue placeholder="Select role" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">IT / Admin</SelectItem>
                              <SelectItem value="security">Security Manager</SelectItem>
                              <SelectItem value="hr">HR Manager</SelectItem>
                              <SelectItem value="operations">Operations</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-white/70">Employees</label>
                          <Select required value={demoForm.employees} onValueChange={v => setDemoForm({ ...demoForm, employees: v })}>
                            <SelectTrigger className="h-10 text-sm bg-[#172B36] border-white/10 text-white"><SelectValue placeholder="Select range" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-50">1–50</SelectItem>
                              <SelectItem value="50-200">50–200</SelectItem>
                              <SelectItem value="200-1000">200–1,000</SelectItem>
                              <SelectItem value="1000+">1,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Button type="submit" className="w-full h-12 bg-[#FFC801] hover:bg-[#FF9932] text-[#114C5A] font-bold text-sm rounded-xl mt-2 transition-all">
                        Book Free Demo <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Floating CTA */}
      <a
        href="#demo"
        onClick={e => { e.preventDefault(); document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" }); }}
        className="fixed bottom-6 right-6 z-50 h-12 px-5 rounded-full shadow-2xl flex items-center gap-2.5 font-bold text-[#114C5A] bg-[#FFC801] hover:bg-[#FF9932] hover:scale-[1.03] transition-all border-2 border-white/20"
      >
        <QrCode className="h-4 w-4" /> <span className="text-sm">Get Demo</span>
      </a>
    </div>
  );
};

export default LandingPage;
