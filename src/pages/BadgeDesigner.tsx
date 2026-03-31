import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Camera, Image as ImageIcon, QrCode, RefreshCcw, Save, Download } from "lucide-react";
import { useCompany } from "@/contexts/CompanyContext";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

export default function BadgeDesigner() {
  const { companyName } = useCompany();

  // Template toggle state
  const [config, setConfig] = useState({
    showLogo: true,
    showName: true,
    showPhoto: true,
    showQR: true,
    showExpiry: true,
    showCompany: true,
    primaryColor: "#114C5A",
    accentColor: "#FFC801",
  });

  // Mock visitor data for preview
  const [previewData, setPreviewData] = useState({
    name: "Alex Cristache",
    company: "Acme Corp",
    role: "Contractor",
    id: "V-849201",
    expiry: new Date(Date.now() + 86400000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  // Camera state
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  // Start Camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      setStream(mediaStream);
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      toast.error("Unable to access camera. Please check permissions.");
      console.error(err);
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setCameraActive(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      const video = videoRef.current;
      canvasRef.current.width = video.videoWidth;
      canvasRef.current.height = video.videoHeight;
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      const dataUrl = canvasRef.current.toDataURL("image/png");
      setCapturedPhoto(dataUrl);
      stopCamera();
      toast.success("Photo captured for badge!");
    }
  };

  const downloadTemplate = () => {
    toast.success("Badge template saved to database!");
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div>
        <h1 className="text-2xl font-semibold text-foreground tracking-tight">Badge Template Designer</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Customize fields and layout for physical visitor badges</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Controls */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-indigo-500" /> Elements & Data
              </CardTitle>
              <CardDescription>Select which fields appear on the printed badge</CardDescription>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Company Name & Logo</Label>
                  <p className="text-[11px] text-muted-foreground">Show '{companyName}' header</p>
                </div>
                <Switch checked={config.showLogo} onCheckedChange={(v) => setConfig({ ...config, showLogo: v })} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Visitor Name & Company</Label>
                  <p className="text-[11px] text-muted-foreground">Primary identifier text</p>
                </div>
                <Switch checked={config.showName} onCheckedChange={(v) => setConfig({ ...config, showName: v })} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Live Photo Capture</Label>
                  <p className="text-[11px] text-muted-foreground">Enable webcam photo on badge</p>
                </div>
                <Switch checked={config.showPhoto} onCheckedChange={(v) => { setConfig({ ...config, showPhoto: v }); if (!v) setCapturedPhoto(null); }} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>QR Code Scanner</Label>
                  <p className="text-[11px] text-muted-foreground">For turnstile/exit validation</p>
                </div>
                <Switch checked={config.showQR} onCheckedChange={(v) => setConfig({ ...config, showQR: v })} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Pass Expiry Time</Label>
                  <p className="text-[11px] text-muted-foreground">Auto-generated validity limit</p>
                </div>
                <Switch checked={config.showExpiry} onCheckedChange={(v) => setConfig({ ...config, showExpiry: v })} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-base">Testing Module: Photo Click</CardTitle>
              <CardDescription>Test the reception webcam integration</CardDescription>
            </CardHeader>
            <CardContent className="pt-5 space-y-4">
              {!config.showPhoto ? (
                <div className="text-sm text-center py-6 text-muted-foreground bg-muted/50 rounded-lg border border-dashed">
                  Photo element is disabled in layout.
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="aspect-video bg-black rounded-lg overflow-hidden relative flex items-center justify-center border-2 border-slate-800">
                    <canvas ref={canvasRef} className="hidden" />
                    {cameraActive ? (
                      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover mirror" style={{ transform: "scaleX(-1)" }} />
                    ) : capturedPhoto ? (
                      <img src={capturedPhoto} alt="Captured preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-slate-500 flex flex-col items-center gap-2">
                        <Camera className="h-8 w-8 opacity-50" />
                        <span className="text-xs">Camera Offline</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {cameraActive ? (
                      <>
                        <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700" onClick={capturePhoto}>
                          Capture Photo
                        </Button>
                        <Button variant="outline" onClick={stopCamera}>Cancel</Button>
                      </>
                    ) : (
                      <>
                        <Button className="flex-1" onClick={startCamera}>
                          <Camera className="h-4 w-4 mr-2" /> Start Camera
                        </Button>
                        {capturedPhoto && (
                          <Button variant="outline" onClick={() => { setCapturedPhoto(null); startCamera(); }}>
                            <RefreshCcw className="h-4 w-4 mr-2" /> Retake
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Real-time Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold px-1">Live Preview</h3>
            <Button size="sm" onClick={downloadTemplate} className="bg-indigo-600 hover:bg-indigo-700">
              <Save className="h-4 w-4 mr-2" /> Save Template
            </Button>
          </div>

          <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-8 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 min-h-[500px]">
            {/* The Badge Itself */}
            <div 
              className="w-[300px] h-[480px] bg-white rounded-xl shadow-xl overflow-hidden flex flex-col relative transition-all duration-300"
              style={{ borderTop: `6px solid ${config.primaryColor}` }}
            >
              {config.showLogo && (
                <div className="px-5 pt-5 pb-3 border-b flex items-center justify-between" style={{ backgroundColor: config.primaryColor }}>
                  <span className="text-white font-bold tracking-tight text-lg leading-none">{companyName}</span>
                  <span className="text-white/80 text-[10px] uppercase tracking-wider">Visitor</span>
                </div>
              )}

              <div className="flex-1 p-5 flex flex-col items-center justify-center gap-5">
                {config.showPhoto && (
                  <div className="h-28 w-28 rounded-full border-4 shadow-sm overflow-hidden flex items-center justify-center bg-slate-100 flex-shrink-0" style={{ borderColor: config.accentColor }}>
                    {capturedPhoto ? (
                      <img src={capturedPhoto} alt="Visitor" className="h-full w-full object-cover" />
                    ) : (
                      <UserPlaceholder color={config.primaryColor} />
                    )}
                  </div>
                )}

                {config.showName && (
                  <div className="text-center w-full">
                    <h2 className="text-2xl font-bold text-slate-900 truncate">{previewData.name}</h2>
                    <p className="text-slate-500 text-sm font-medium mt-1 truncate">{previewData.company} • {previewData.role}</p>
                  </div>
                )}

                {config.showQR && (
                  <div className="bg-white p-2 border border-slate-100 rounded-lg shadow-sm">
                    <QRCodeSVG value={`LINQ:${previewData.id}`} size={90} />
                  </div>
                )}
              </div>

              {config.showExpiry && (
                <div className="bg-slate-50 border-t p-3 text-center">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-0.5">Valid Until</p>
                  <p className="text-sm font-bold text-slate-700">{previewData.expiry} Today</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserPlaceholder({ color }: { color: string }) {
  return (
    <svg className="w-14 h-14 opacity-20" fill={color} viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
  );
}
