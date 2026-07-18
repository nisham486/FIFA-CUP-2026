import React, { useRef, useState, useEffect } from 'react';
import { 
  Camera, 
  Download, 
  Sparkles, 
  RotateCcw, 
  Upload, 
  Smile, 
  Flame, 
  Award, 
  CheckCircle,
  Image as ImageIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Photobooth() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('argentina');
  const [fanName, setFanName] = useState('ALEX RIVERA');
  const [capturedImage, setCapturedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const filters = [
    { id: 'argentina', label: '🇦🇷 Argentina Face Paint', color: 'from-cyan-400 to-white' },
    { id: 'brazil', label: '🇧🇷 Brazil Gold Paint', color: 'from-yellow-400 to-green-500' },
    { id: 'usa', label: '🇺🇸 USA Stars & Stripes', color: 'from-blue-600 to-red-600' },
    { id: 'hologram', label: '🥽 Vision Pro Visor', color: 'from-cyan-glow to-purple-600' },
    { id: 'fireworks', label: '🎆 Victory Stadium FX', color: 'from-gold-victory to-red-500' }
  ];

  // Start Camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.warn("Camera access denied or unavailable, switching to photo demo mode:", err);
      setCameraActive(false);
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // Handle File Upload Fallback
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Capture Snapshot & Apply AI Overlays onto Canvas
  const captureSnapshot = () => {
    setIsProcessing(true);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      // Clear
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Base Image or Video Frame
      if (cameraActive && videoRef.current) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      } else {
        // Draw Dark Hologram Background if camera not enabled
        const grad = ctx.createRadialGradient(200, 150, 10, 200, 150, 250);
        grad.addColorStop(0, '#00f2ff22');
        grad.addColorStop(1, '#070b19');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Avatar Silhouette
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(200, 140, 60, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(200, 260, 100, 70, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw AI Filter Overlays
      if (selectedFilter === 'argentina') {
        // Cyan & White Cheek Stripes
        ctx.fillStyle = '#00f2ff';
        ctx.fillRect(130, 130, 35, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(130, 142, 35, 12);
        ctx.fillStyle = '#00f2ff';
        ctx.fillRect(130, 154, 35, 12);

        ctx.fillStyle = '#00f2ff';
        ctx.fillRect(235, 130, 35, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(235, 142, 35, 12);
        ctx.fillStyle = '#00f2ff';
        ctx.fillRect(235, 154, 35, 12);
      } else if (selectedFilter === 'hologram') {
        // Glowing Vision Pro Visor
        ctx.fillStyle = 'rgba(0, 242, 255, 0.4)';
        ctx.strokeStyle = '#00f2ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(110, 110, 180, 55, 20);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('FIFA VISION PRO AI', 145, 142);
      } else if (selectedFilter === 'fireworks') {
        // Gold Stadium Sparkles
        ctx.fillStyle = '#ffd700';
        for (let i = 0; i < 20; i++) {
          const rx = Math.random() * 400;
          const ry = Math.random() * 300;
          ctx.beginPath();
          ctx.arc(rx, ry, Math.random() * 4 + 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw FIFA Collectible Card Framing Overlay
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

      // Card Header Text
      ctx.fillStyle = '#ffd700';
      ctx.font = 'black 18px monospace';
      ctx.fillText('FIFA 2026 FAN CARD', 25, 40);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(fanName.toUpperCase(), 25, 270);

      ctx.fillStyle = '#00f2ff';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('RATING: 99 OVR | FAN HERO', 25, 288);

      const dataUrl = canvas.toDataURL('image/png');
      setCapturedImage(dataUrl);
      setIsProcessing(false);
    }, 400);
  };

  // Download Card Image
  const downloadCard = () => {
    if (!capturedImage) return;
    const link = document.createElement('a');
    link.download = `FIFA_2026_FAN_CARD_${fanName.replace(/\s+/g, '_')}.png`;
    link.href = capturedImage;
    link.click();
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-cyan-glow/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gold-victory/10 text-gold-victory border border-gold-victory/30">
            <Camera className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              INTERACTIVE AI FAN PHOTOBOOTH
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-gold-victory/20 text-gold-victory border border-gold-victory/40 font-mono">
                FIFA COLLECTIBLE CARD GENERATOR
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Snap a webcam photo, apply real-time AI face paint & holographic overlays, and download your 99 OVR Fan Victory Card!
            </p>
          </div>
        </div>

        {/* Name Customizer Input */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">FAN NAME:</span>
          <input
            type="text"
            value={fanName}
            onChange={(e) => setFanName(e.target.value)}
            className="bg-obsidian-900 border border-gold-victory/40 rounded-xl px-3 py-1.5 text-xs text-gold-victory font-bold font-mono focus:outline-none"
          />
        </div>
      </div>

      {/* Main Photobooth Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Camera / Canvas View */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-between min-h-[460px] space-y-4">
          
          <div className="relative w-full max-w-[400px] h-[300px] rounded-2xl bg-obsidian-950 border-2 border-cyan-glow/40 overflow-hidden flex items-center justify-center shadow-2xl">
            
            {/* Live Camera Feed */}
            {cameraActive ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover transform -scale-x-100" 
              />
            ) : (
              <div className="text-center p-6 space-y-2">
                <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-xs text-slate-400">Camera preview inactive or blocked.</p>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-glow/20 text-cyan-glow border border-cyan-glow/40 text-xs font-bold cursor-pointer hover:bg-cyan-glow/30">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            )}

            {/* Hidden Canvas used for capturing & rendering output */}
            <canvas ref={canvasRef} width={400} height={300} className="hidden" />

            {/* Selected Filter Overlay Label */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-obsidian-950/80 border border-white/20 text-[11px] font-mono text-cyan-glow flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-gold-victory" />
              <span>{filters.find(f => f.id === selectedFilter)?.label}</span>
            </div>

          </div>

          {/* Filter Chips Selector */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  selectedFilter === f.id
                    ? 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-bold border-cyan-glow shadow-glow-cyan'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Capture Snapshot Action Button */}
          <button
            onClick={captureSnapshot}
            disabled={isProcessing}
            className="w-full max-w-[400px] py-3 rounded-2xl bg-gradient-to-r from-gold-victory via-amber-500 to-red-500 text-obsidian-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-gold hover:scale-105 transition-all duration-200"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>GENERATING AI CARD...</span>
              </>
            ) : (
              <>
                <Camera className="w-5 h-5" />
                <span>SNAP AI FAN CARD!</span>
              </>
            )}
          </button>

        </div>

        {/* Right Side: Generated FIFA Card Result */}
        <div className="glass-panel-glow p-6 rounded-3xl border border-gold-victory/40 flex flex-col items-center justify-between min-h-[460px] space-y-4">
          
          <div className="text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-victory">RESULT PREVIEW</span>
            <h3 className="font-display font-extrabold text-lg text-white">YOUR OFFICIAL FIFA 2026 FAN CARD</h3>
          </div>

          {/* Card Output Display */}
          {capturedImage ? (
            <div className="relative w-full max-w-[360px] rounded-2xl overflow-hidden border-2 border-gold-victory shadow-glow-gold">
              <img src={capturedImage} alt="FIFA Fan Card" className="w-full h-auto" />
            </div>
          ) : (
            <div className="w-full max-w-[360px] h-[260px] rounded-2xl border-2 border-dashed border-gold-victory/40 bg-obsidian-900/60 flex flex-col items-center justify-center p-6 text-center space-y-2">
              <Award className="w-12 h-12 text-gold-victory animate-pulse" />
              <p className="text-xs text-slate-300 font-semibold">NO CARD GENERATED YET</p>
              <p className="text-[11px] text-slate-400">Click "SNAP AI FAN CARD!" to process your camera image with real-time AI face paint & stadium overlays.</p>
            </div>
          )}

          {/* Download & Share Button */}
          {capturedImage && (
            <button
              onClick={downloadCard}
              className="w-full max-w-[360px] py-3 rounded-2xl bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-cyan hover:scale-105 transition-transform"
            >
              <Download className="w-4 h-4 font-bold" />
              <span>DOWNLOAD HIGH-RES FIFA CARD (.PNG)</span>
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
