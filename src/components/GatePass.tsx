import { QRCodeSVG } from "qrcode.react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Shield, Clock } from "lucide-react";
import { Visitor } from "@/lib/mock-data";

interface GatePassProps {
  visitor: Visitor;
  companyName?: string;
  showDownload?: boolean;
}

export function GatePass({ visitor, companyName = "Linq Business", showDownload = true }: GatePassProps) {
  const qrValue = `LINQ-PASS:${visitor.name}:${visitor.company}:${visitor.host}:${visitor.id}`;

  const isActive = visitor.status === "Checked-in" || visitor.status === "Approved";
  const isExpired = visitor.status === "Checked-out";

  const downloadQR = () => {
    const canvas = document.getElementById(`qr-${visitor.id}`) as HTMLCanvasElement | null;
    // For SVG-based QR, we convert to canvas
    const svg = document.getElementById(`qrsvg-${visitor.id}`);
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas2 = document.createElement("canvas");
    canvas2.width = 300;
    canvas2.height = 300;
    const ctx = canvas2.getContext("2d");
    const img = new Image();
    img.onload = () => {
      ctx?.drawImage(img, 0, 0, 300, 300);
      const url = canvas2.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `linq-pass-${visitor.name.replace(/\s+/g, "-").toLowerCase()}.png`;
      a.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Pass Card */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white">
        {/* Header Strip */}
        <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-white/90" />
            <span className="text-white font-bold text-sm tracking-wide">{companyName}</span>
          </div>
          <span className="text-white/70 text-xs font-medium uppercase tracking-widest">GATE PASS</span>
        </div>

        {/* Pass Body */}
        <div className="px-6 pt-5 pb-4">
          {/* Visitor avatar + name */}
          <div className="flex items-center gap-4 mb-5">
            <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xl flex-shrink-0">
              {visitor.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-900 text-lg leading-tight truncate">{visitor.name}</p>
              <p className="text-slate-500 text-sm truncate">{visitor.company}</p>
            </div>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">Host</p>
              <p className="text-slate-800 font-medium text-xs">{visitor.host}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">Purpose</p>
              <p className="text-slate-800 font-medium text-xs">{visitor.purpose}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">Date</p>
              <p className="text-slate-800 font-medium text-xs">{visitor.date}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">Check-in</p>
              <p className="text-slate-800 font-medium text-xs">{visitor.checkIn || "Not yet"}</p>
            </div>
          </div>

          {/* Divider with dots */}
          <div className="flex items-center gap-2 my-4">
            <div className="h-4 w-4 rounded-full bg-slate-100 -ml-8 border border-slate-200" />
            <div className="flex-1 border-t-2 border-dashed border-slate-200" />
            <div className="h-4 w-4 rounded-full bg-slate-100 -mr-8 border border-slate-200" />
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center gap-3">
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <QRCodeSVG
                id={`qrsvg-${visitor.id}`}
                value={qrValue}
                size={140}
                level="M"
                imageSettings={{
                  src: "",
                  height: 0,
                  width: 0,
                  excavate: false,
                }}
              />
            </div>
            <p className="text-[10px] text-slate-400 font-mono">{visitor.id.toUpperCase()}</p>
          </div>

          {/* Status badge */}
          <div className="flex items-center justify-center mt-4 mb-1">
            {visitor.isBlacklisted ? (
              <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 px-4 py-1">
                ⛔ Blacklisted
              </Badge>
            ) : isExpired ? (
              <Badge variant="outline" className="bg-slate-100 text-slate-500 border-slate-200 px-4 py-1">
                <Clock className="h-3 w-3 mr-1.5" /> Expired
              </Badge>
            ) : isActive ? (
              <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 px-4 py-1">
                <span className="h-2 w-2 bg-emerald-500 rounded-full mr-1.5 inline-block animate-pulse" />
                Active Pass
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200 px-4 py-1">
                <Clock className="h-3 w-3 mr-1.5" /> Pending Approval
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Download Button */}
      {showDownload && (
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-3 text-slate-600"
          onClick={downloadQR}
        >
          <Download className="h-3.5 w-3.5 mr-2" />
          Download Pass
        </Button>
      )}
    </div>
  );
}
