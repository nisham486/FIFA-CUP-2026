import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  CloudRain, 
  Sun, 
  Sparkles, 
  Camera, 
  RotateCw, 
  Radio, 
  Eye, 
  Zap, 
  Flame, 
  Wind,
  Layers,
  Volume2
} from 'lucide-react';
import { playGoalHorn } from '../utils/audioEngine';

export default function Stadium3D({ onTriggerGoal, goalCount }) {
  const mountRef = useRef(null);
  const [weatherMode, setWeatherMode] = useState('night'); // 'night', 'rain', 'fireworks', 'sunset'
  const [autoRotate, setAutoRotate] = useState(true);
  const [droneCamera, setDroneCamera] = useState(false);
  const [crowdWave, setCrowdWave] = useState(false);
  const [decibels, setDecibels] = useState(108);

  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const stadiumGroupRef = useRef(null);
  const droneGroupRef = useRef(null);
  const fireworksParticlesRef = useRef([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 550;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b19, 0.015);
    sceneRef.current = scene;

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 35, 65);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Stadium Group
    const stadiumGroup = new THREE.Group();
    scene.add(stadiumGroup);
    stadiumGroupRef.current = stadiumGroup;

    // A. Pitch Ground
    const pitchGeometry = new THREE.PlaneGeometry(50, 75);
    const pitchMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x052e16, 
      roughness: 0.6,
      metalness: 0.1 
    });
    const pitch = new THREE.Mesh(pitchGeometry, pitchMaterial);
    pitch.rotation.x = -Math.PI / 2;
    pitch.receiveShadow = true;
    stadiumGroup.add(pitch);

    // Pitch Lines
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
    // Center circle
    const circleGeometry = new THREE.BufferGeometry();
    const points = [];
    for (let i = 0; i <= 64; i++) {
      const theta = (i / 64) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(theta) * 7.5, 0.05, Math.sin(theta) * 7.5));
    }
    circleGeometry.setFromPoints(points);
    const centerCircle = new THREE.Line(circleGeometry, lineMaterial);
    stadiumGroup.add(centerCircle);

    // Pitch Outer Line Box
    const boxPoints = [
      new THREE.Vector3(-24, 0.05, -36),
      new THREE.Vector3(24, 0.05, -36),
      new THREE.Vector3(24, 0.05, 36),
      new THREE.Vector3(-24, 0.05, 36),
      new THREE.Vector3(-24, 0.05, -36)
    ];
    const boxGeometry = new THREE.BufferGeometry().setFromPoints(boxPoints);
    const pitchOutline = new THREE.Line(boxGeometry, lineMaterial);
    stadiumGroup.add(pitchOutline);

    // B. Goal Posts
    const goalMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const createGoalPost = (zPos) => {
      const goal = new THREE.Group();
      // Crossbar
      const barGeo = new THREE.CylinderGeometry(0.2, 0.2, 8);
      const bar = new THREE.Mesh(barGeo, goalMaterial);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 3, zPos);
      goal.add(bar);
      // Posts
      const postGeo = new THREE.CylinderGeometry(0.2, 0.2, 3);
      const post1 = new THREE.Mesh(postGeo, goalMaterial);
      post1.position.set(-4, 1.5, zPos);
      const post2 = new THREE.Mesh(postGeo, goalMaterial);
      post2.position.set(4, 1.5, zPos);
      goal.add(post1);
      goal.add(post2);
      return goal;
    };
    stadiumGroup.add(createGoalPost(-36));
    stadiumGroup.add(createGoalPost(36));

    // C. Stadium Seating Tier Rings (Holographic Sci-Fi Stadium)
    const tiers = 3;
    for (let t = 1; t <= tiers; t++) {
      const innerRadius = 32 + t * 6;
      const outerRadius = innerRadius + 5;
      const height = t * 4;
      const tierGeometry = new THREE.CylinderGeometry(outerRadius, innerRadius, height, 32, 1, true);
      const tierMaterial = new THREE.MeshStandardMaterial({
        color: t === 1 ? 0x0f172a : t === 2 ? 0x070b19 : 0x020617,
        side: THREE.DoubleSide,
        roughness: 0.3,
        metalness: 0.8
      });
      const tierMesh = new THREE.Mesh(tierGeometry, tierMaterial);
      tierMesh.position.y = height / 2;
      stadiumGroup.add(tierMesh);

      // LED Rim Lights on each tier
      const rimGeometry = new THREE.TorusGeometry(outerRadius, 0.3, 16, 100);
      const rimMaterial = new THREE.MeshBasicMaterial({ 
        color: t === 1 ? 0x00f2ff : t === 2 ? 0xffd700 : 0x00ff66 
      });
      const rimMesh = new THREE.Mesh(rimGeometry, rimMaterial);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = height;
      stadiumGroup.add(rimMesh);
    }

    // D. Animated Crowd Particles
    const crowdCount = 1200;
    const crowdGeo = new THREE.BufferGeometry();
    const crowdPositions = new Float32Array(crowdCount * 3);
    const crowdColors = new Float32Array(crowdCount * 3);

    for (let i = 0; i < crowdCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 34 + Math.random() * 18;
      const y = Math.random() * 12 + 1;
      crowdPositions[i * 3] = Math.cos(angle) * dist;
      crowdPositions[i * 3 + 1] = y;
      crowdPositions[i * 3 + 2] = Math.sin(angle) * dist;

      // Team colors: Argentina Cyan & White, Brazil Gold & Green
      const randColor = Math.random();
      if (randColor < 0.4) {
        crowdColors[i * 3] = 0; crowdColors[i * 3 + 1] = 0.95; crowdColors[i * 3 + 2] = 1; // Cyan
      } else if (randColor < 0.7) {
        crowdColors[i * 3] = 1; crowdColors[i * 3 + 1] = 0.84; crowdColors[i * 3 + 2] = 0; // Gold
      } else {
        crowdColors[i * 3] = 1; crowdColors[i * 3 + 1] = 1; crowdColors[i * 3 + 2] = 1; // White
      }
    }
    crowdGeo.setAttribute('position', new THREE.BufferAttribute(crowdPositions, 3));
    crowdGeo.setAttribute('color', new THREE.BufferAttribute(crowdColors, 3));
    const crowdMat = new THREE.PointsMaterial({
      size: 0.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.9
    });
    const crowdPoints = new THREE.Points(crowdGeo, crowdMat);
    stadiumGroup.add(crowdPoints);

    // E. Floodlight Towers (4 Corner Beams)
    const towerPositions = [
      [-38, 25, -45], [38, 25, -45],
      [-38, 25, 45], [38, 25, 45]
    ];
    towerPositions.forEach(([x, y, z]) => {
      // Light Post
      const postGeo = new THREE.CylinderGeometry(0.5, 0.8, y);
      const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9 });
      const postMesh = new THREE.Mesh(postGeo, postMat);
      postMesh.position.set(x, y / 2, z);
      stadiumGroup.add(postMesh);

      // Spotlight Beam
      const spotLight = new THREE.SpotLight(0x00f2ff, 5);
      spotLight.position.set(x, y, z);
      spotLight.target.position.set(0, 0, 0);
      spotLight.angle = Math.PI / 4;
      spotLight.penumbra = 0.8;
      spotLight.castShadow = true;
      stadiumGroup.add(spotLight);
      stadiumGroup.add(spotLight.target);
    });

    // F. Flying Security Drones
    const droneGroup = new THREE.Group();
    const droneBodyGeo = new THREE.ConeGeometry(1.2, 0.8, 4);
    const droneMat = new THREE.MeshStandardMaterial({ color: 0x00f2ff, emissive: 0x00f2ff, emissiveIntensity: 0.5 });
    const droneMesh = new THREE.Mesh(droneBodyGeo, droneMat);
    droneMesh.rotation.x = Math.PI;
    droneGroup.add(droneMesh);

    // Drone laser scanner cone
    const laserGeo = new THREE.ConeGeometry(4, 15, 16, 1, true);
    const laserMat = new THREE.MeshBasicMaterial({ color: 0x00f2ff, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
    const laserMesh = new THREE.Mesh(laserGeo, laserMat);
    laserMesh.position.y = -7.5;
    droneGroup.add(laserMesh);

    droneGroup.position.set(0, 28, 0);
    stadiumGroup.add(droneGroup);
    droneGroupRef.current = droneGroup;

    // G. Ambient Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffd700, 2);
    dirLight.position.set(20, 40, 20);
    scene.add(dirLight);

    // 5. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Auto rotation
      if (autoRotate && stadiumGroupRef.current) {
        stadiumGroupRef.current.rotation.y = elapsedTime * 0.12;
      }

      // Drone flight path
      if (droneGroupRef.current) {
        droneGroupRef.current.position.x = Math.sin(elapsedTime * 0.8) * 25;
        droneGroupRef.current.position.z = Math.cos(elapsedTime * 0.6) * 35;
        droneGroupRef.current.position.y = 25 + Math.sin(elapsedTime * 1.5) * 2;
      }

      // Crowd Wave Animation
      if (crowdWave && crowdGeo) {
        const positions = crowdGeo.attributes.position.array;
        for (let i = 0; i < crowdCount; i++) {
          const x = positions[i * 3];
          const z = positions[i * 3 + 2];
          const wave = Math.sin(Math.atan2(z, x) * 4 + elapsedTime * 6);
          positions[i * 3 + 1] = (crowdPositions[i * 3 + 1]) + Math.max(0, wave * 2.5);
        }
        crowdGeo.attributes.position.needsUpdate = true;
      }

      // Decibel fluctuation simulator
      setDecibels(Math.floor(104 + Math.sin(elapsedTime * 3) * 6 + Math.random() * 4));

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 550;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [autoRotate, crowdWave]);

  // Handle Camera Drone Mode toggle
  useEffect(() => {
    if (!cameraRef.current) return;
    if (droneCamera) {
      cameraRef.current.position.set(0, 24, 0);
      cameraRef.current.lookAt(0, 0, 0);
    } else {
      cameraRef.current.position.set(0, 35, 65);
      cameraRef.current.lookAt(0, 0, 0);
    }
  }, [droneCamera]);

  return (
    <div className="space-y-6">
      {/* 3D Canvas Container */}
      <div className="relative w-full h-[580px] rounded-3xl glass-panel-glow overflow-hidden border border-cyan-glow/30 shadow-2xl">
        
        {/* WebGL Canvas Target */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Top Floating Telemetry Overlay (Apple Vision Pro Glass) */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          
          {/* Stadium Status Badge */}
          <div className="pointer-events-auto glass-panel rounded-2xl px-4 py-2 flex items-center gap-3 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-glow animate-ping"></span>
              <span className="font-display font-extrabold text-sm text-white">METLIFE STADIUM</span>
            </div>
            <span className="text-slate-400 font-mono text-xs">|</span>
            <div className="flex items-center gap-1 text-gold-victory font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CAPACITY: 82,500 FULL</span>
            </div>
          </div>

          {/* Live Decibel Sound Level */}
          <div className="pointer-events-auto glass-panel rounded-2xl px-4 py-2 flex items-center gap-2 border border-cyan-glow/40 bg-obsidian-900/80">
            <Volume2 className="w-4 h-4 text-cyan-glow animate-pulse" />
            <div className="text-right">
              <div className="text-[10px] text-slate-400 font-mono uppercase">CROWD DECIBEL</div>
              <div className="font-mono text-base font-extrabold text-cyan-glow">
                {decibels} <span className="text-xs font-sans text-slate-300">dB</span>
              </div>
            </div>
          </div>

        </div>

        {/* Floating Jumbotron Scoreboard Overlay */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 pointer-events-auto glass-card-gold rounded-2xl px-6 py-2.5 border border-gold-victory/50 flex items-center gap-6 shadow-glow-gold">
          <div className="flex items-center gap-2">
            <span className="text-xl">🇦🇷</span>
            <span className="font-display font-black text-lg text-white">ARGENTINA</span>
          </div>
          <div className="px-3 py-1 bg-obsidian-950 rounded-xl border border-gold-victory/60 font-mono font-black text-2xl text-gold-victory tracking-widest">
            2 - 1
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-lg text-white">BRAZIL</span>
            <span className="text-xl">🇧🇷</span>
          </div>
        </div>

        {/* Bottom Interactive Control Panel */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-auto bg-obsidian-950/85 backdrop-blur-2xl p-3 rounded-2xl border border-white/10">
          
          {/* Controls: Rotation & Camera */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                autoRotate 
                  ? 'bg-cyan-glow/20 border-cyan-glow text-cyan-glow shadow-glow-cyan' 
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin-slow' : ''}`} />
              <span>3D Orbit</span>
            </button>

            <button
              onClick={() => setDroneCamera(!droneCamera)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                droneCamera 
                  ? 'bg-neon-green/20 border-neon-green text-neon-green shadow-glow-neon' 
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{droneCamera ? 'Drone Camera' : 'Overview Camera'}</span>
            </button>

            <button
              onClick={() => setCrowdWave(!crowdWave)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                crowdWave 
                  ? 'bg-neon-pink/20 border-neon-pink text-neon-pink shadow-glow-pink' 
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              <Wind className="w-3.5 h-3.5" />
              <span>Crowd Wave</span>
            </button>
          </div>

          {/* Weather FX Selectors */}
          <div className="flex items-center gap-1.5 bg-obsidian-900/90 p-1 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-400 font-mono px-2 uppercase">Atmosphere:</span>
            {[
              { id: 'night', label: 'Clear Night', icon: Sun },
              { id: 'rain', label: 'Rain FX', icon: CloudRain },
              { id: 'fireworks', label: 'Fireworks', icon: Sparkles }
            ].map(w => {
              const Icon = w.icon;
              return (
                <button
                  key={w.id}
                  onClick={() => setWeatherMode(w.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1 transition-all ${
                    weatherMode === w.id
                      ? 'bg-gradient-to-r from-cyan-glow to-blue-600 text-obsidian-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{w.label}</span>
                </button>
              );
            })}
          </div>

          {/* Trigger Goal FX */}
          <button
            onClick={() => {
              playGoalHorn();
              onTriggerGoal();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-gold-victory via-amber-500 to-red-500 text-obsidian-950 text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-glow-gold hover:scale-105 transition-transform"
          >
            <Flame className="w-4 h-4 animate-bounce" />
            <span>TRIGGER GOAL CELEBRATION!</span>
          </button>

        </div>

      </div>

      {/* Stadium Telemetry Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-mono">PITCH TEMPERATURE</p>
            <h4 className="text-xl font-bold font-mono text-cyan-glow">21.4°C</h4>
            <p className="text-[11px] text-emerald-400 font-medium">Optimal Grass Moisture</p>
          </div>
          <div className="p-3 bg-cyan-glow/10 rounded-xl text-cyan-glow">
            <Zap className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-mono">AI DRONE SURVEILLANCE</p>
            <h4 className="text-xl font-bold font-mono text-emerald-400">4 ACTIVE</h4>
            <p className="text-[11px] text-slate-300">0 Perimeter Threats</p>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-mono">EMOTION INDEX</p>
            <h4 className="text-xl font-bold font-mono text-gold-victory">98.2 / 100</h4>
            <p className="text-[11px] text-gold-victory font-medium">Peak Match Euphoria</p>
          </div>
          <div className="p-3 bg-gold-victory/10 rounded-xl text-gold-victory">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-mono">GOALS SCORED</p>
            <h4 className="text-xl font-bold font-mono text-neon-pink">{3 + goalCount} GOALS</h4>
            <p className="text-[11px] text-slate-300">ARG 2 - 1 BRA</p>
          </div>
          <div className="p-3 bg-neon-pink/10 rounded-xl text-neon-pink">
            <Flame className="w-6 h-6" />
          </div>
        </div>

      </div>
    </div>
  );
}
