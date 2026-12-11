import { ArrowRight, Camera, ChevronDown, ChevronUp, Layers, MessageCircle, Sun } from 'lucide-react';
import { useState } from 'react';
import { IMAGES, getWhatsAppUrl } from '../data/courseData';
import { CameraPresetId, LightingPresetId } from '../three/HeroStudioScene';
import { HeroStudioCanvas } from './HeroStudioCanvas';
import { TransparentHeroTrio } from './TransparentHeroTrio';

export function HeroSection() {
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('stage');
  const [lightingPreset, setLightingPreset] = useState<LightingPresetId>('academy-blue');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    setParallax({ x: nx, y: ny });
  };

  const presetTransform =
    cameraPreset === 'center'
      ? 'scale(1.04) translateY(-16px)'
      : cameraPreset === 'orbital'
        ? `perspective(1200px) rotateY(${parallax.x * 0.25 - 6}deg) rotateX(${-parallax.y * 0.2 + 2}deg) translateY(-12px)`
        : `perspective(1200px) rotateY(${parallax.x * 0.25}deg) rotateX(${-parallax.y * 0.2}deg) translateY(-12px)`;

  const trioDropShadow =
    lightingPreset === 'cyan-lab'
      ? 'drop-shadow-[0_20px_38px_rgba(34,211,238,0.42)]'
      : lightingPreset === 'gold-executive'
        ? 'drop-shadow-[0_20px_38px_rgba(245,158,11,0.38)]'
        : 'drop-shadow-[0_20px_38px_rgba(59,130,246,0.45)]';

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-[#0d1838] pt-20 pb-14 lg:pt-24 lg:pb-16 flex flex-col justify-between"
    >
      {/* Live Three.js 3D AI Studio Scene (drag anywhere on background to orbit) */}
      <HeroStudioCanvas
        cameraPreset={cameraPreset}
        lightingPreset={lightingPreset}
        autoOrbit={autoOrbit}
      />

      {/* Subtle Ambient Vignette Only (Lets the 3D Three.js Stage Shine Behind the Transparent Trio) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${
          lightingPreset === 'cyan-lab'
            ? 'bg-[radial-gradient(ellipse_85%_60%_at_55%_45%,rgba(34,211,238,0.12),rgba(9,30,56,0.48)_75%,#0d1838_100%)]'
            : lightingPreset === 'gold-executive'
              ? 'bg-[radial-gradient(ellipse_85%_60%_at_55%_45%,rgba(245,158,11,0.12),rgba(22,25,54,0.5)_75%,#0d1838_100%)]'
              : 'bg-[radial-gradient(ellipse_85%_60%_at_55%_45%,rgba(59,130,246,0.14),rgba(13,24,56,0.5)_75%,#0d1838_100%)]'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0d1838] via-[#0d1838]/65 to-transparent"
      />

      {/* Foreground Content Container (pointer-events-none so empty backdrop lets user drag 3D OrbitControls) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Hero Copy & Illuminated 3D Action Buttons */}
          <div className="pointer-events-auto lg:col-span-5 text-left space-y-5 pt-4 lg:pt-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              <span>20 Days Complete Professional Training</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span className="text-amber-300">Theory + Live Practical</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-extrabold leading-[1.07] tracking-tight text-white [text-wrap:balance]">
              TOOL SELLING{' '}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                MASTER
              </span>{' '}
              COURSE
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-blue-100 leading-snug">
              Learn Digital Tools. Build Your Business. Grow Professionally.
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Master genuine supplier sourcing, reseller pricing, profit and loss management,
              customer handling, fraud prevention, and Facebook advertising—backed by weekly
              performance meetings and your own free Business Management Website.
            </p>

            {/* Three Hero Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#training-program"
                className="btn-3d-primary rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide whitespace-nowrap shrink-0"
              >
                <span>EXPLORE TRAINING</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#about"
                className="btn-3d-secondary rounded-xl px-5 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0"
              >
                <Layers className="h-4 w-4 text-cyan-300" />
                <span>VIEW PROGRAM</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-secondary rounded-xl px-5 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>CONTACT ON WHATSAPP</span>
              </a>
            </div>

            {/* Clean Unboxed Key Pillars */}
            <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-200 border-t border-blue-400/25">
              <span>20-Day Curriculum</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>3 Free Bonuses Included</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Free Management Website</span>
              <span aria-hidden="true" className="text-cyan-300">·</span>
              <span>Final Practical Test</span>
            </div>
          </div>

          {/* Right Column: Pure Transparent 3D Cutout Trio Standing Directly in the 3D Scene (Zero Background Box, Zero Labels Below) */}
          <div className="pointer-events-none lg:col-span-7 relative -mt-2 lg:-mt-6 flex items-end justify-center">
            <div
              className={`relative w-full max-w-[860px] transition-transform duration-500 ease-out ${
                autoOrbit ? 'animate-float-slow' : ''
              }`}
              style={{ transform: presetTransform }}
            >
              <TransparentHeroTrio
                src={IMAGES.heroTrio}
                alt="Three Tool Selling Master Instructors standing together"
                className={`w-full h-auto select-none object-contain ${trioDropShadow} [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible 3D Studio Bottom Control Dock */}
      <div className="pointer-events-auto relative z-20 mx-auto mt-4 w-full max-w-[940px] px-4">
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-blue-400/40 bg-[#112047]/95 px-3.5 py-1 text-[11px] font-semibold text-cyan-300 hover:text-white transition-colors"
          >
            {dockCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            <span>{dockCollapsed ? 'Show 3D Studio Controls' : 'Hide 3D Studio Controls'}</span>
          </button>
        </div>

        {!dockCollapsed && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-400/40 bg-[#112047]/95 px-4 py-2.5 shadow-[0_14px_32px_rgba(8,17,46,0.75)]">
            {/* Camera Presets */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 mr-1">
                <Camera className="h-3.5 w-3.5 text-cyan-400" />
                View
              </span>
              {(
                [
                  { id: 'stage', label: 'Stage' },
                  { id: 'center', label: 'Center' },
                  { id: 'orbital', label: 'Orbital' },
                ] as const
              ).map((cam) => (
                <button
                  key={cam.id}
                  type="button"
                  onClick={() => setCameraPreset(cam.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    cameraPreset === cam.id
                      ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.6)]'
                      : 'bg-[#1c3369] text-slate-200 hover:text-white'
                  }`}
                >
                  {cam.label}
                </button>
              ))}
            </div>

            {/* Lighting Mood */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 mr-1">
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                Lighting
              </span>
              {(
                [
                  { id: 'academy-blue', label: 'Blue' },
                  { id: 'cyan-lab', label: 'Cyan' },
                  { id: 'gold-executive', label: 'Gold' },
                ] as const
              ).map((light) => (
                <button
                  key={light.id}
                  type="button"
                  onClick={() => setLightingPreset(light.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    lightingPreset === light.id
                      ? 'bg-cyan-500/30 text-cyan-100 border border-cyan-300/60'
                      : 'bg-[#1c3369] text-slate-200 hover:text-white border border-transparent'
                  }`}
                >
                  {light.label}
                </button>
              ))}
            </div>

            {/* Auto Orbit Toggle */}
            <button
              type="button"
              onClick={() => setAutoOrbit((prev) => !prev)}
              className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap border transition-colors ${
                autoOrbit
                  ? 'border-blue-400/60 bg-blue-500/25 text-blue-100'
                  : 'border-slate-500/60 bg-[#1c3369] text-slate-300 hover:text-white'
              }`}
            >
              Auto Motion: {autoOrbit ? 'On' : 'Off'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
