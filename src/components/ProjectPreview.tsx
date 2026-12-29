import { Project } from '../types';
import { Globe, Database, Layers, Server, ShoppingBag, Shield, HeartPulse, Briefcase, MapPin, Compass } from 'lucide-react';

interface ProjectPreviewProps {
  project: Project;
}

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  const domain = project.liveUrl
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');

  const getVisualConfig = () => {
    switch (project.previewVariant) {
      case 'headless-cms':
        return {
          gradient: 'from-[#072a20] via-[#0c3f30] to-[#0a1929]',
          accent: '#34d399',
          icon: <Server size={18} />,
          label: 'Headless CMS · REST API',
        };
      case 'booking':
        return {
          gradient: 'from-[#0b1f33] via-[#0f3045] to-[#082420]',
          accent: '#38bdf8',
          icon: <Compass size={18} />,
          label: 'Booking & Quote Funnel',
        };
      case 'network':
        return {
          gradient: 'from-[#0b231b] via-[#102e28] to-[#1a1320]',
          accent: '#4ade80',
          icon: <MapPin size={18} />,
          label: project.relatedCount ? `${project.relatedCount}+ Regional Sites` : 'Multi-Site Network',
        };
      case 'directory':
        return {
          gradient: 'from-[#1f1722] via-[#2c1926] to-[#101827]',
          accent: '#fb7185',
          icon: <Layers size={18} />,
          label: 'Directory & Editorial Hub',
        };
      case 'corporate':
        return {
          gradient: 'from-[#101828] via-[#162436] to-[#0d2420]',
          accent: '#a7f3d0',
          icon: <Globe size={18} />,
          label: 'Corporate Mobility Suite',
        };
      case 'job-board':
        return {
          gradient: 'from-[#0f242c] via-[#123338] to-[#111827]',
          accent: '#2dd4bf',
          icon: <Briefcase size={18} />,
          label: 'Recruitment Portal · CMS',
        };
      case 'medical':
        return {
          gradient: 'from-[#1c1a2e] via-[#182936] to-[#0b2620]',
          accent: '#5eead4',
          icon: <HeartPulse size={18} />,
          label: 'Custom Cart & CMS Backend',
        };
      case 'ecommerce':
        return {
          gradient: 'from-[#231418] via-[#2d1820] to-[#101828]',
          accent: '#fda4af',
          icon: <ShoppingBag size={18} />,
          label: 'React · Magento E-Commerce',
        };
      case 'banking':
        return {
          gradient: 'from-[#0d1c2e] via-[#11273d] to-[#0c2620]',
          accent: '#6ee7b7',
          icon: <Shield size={18} />,
          label: 'Enterprise Banking Portal',
        };
      default:
        return {
          gradient: 'from-[#0f172a] via-[#142a26] to-[#101827]',
          accent: '#34d399',
          icon: <Database size={18} />,
          label: 'Production Web System',
        };
    }
  };

  const config = getVisualConfig();

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${config.gradient} p-5 flex flex-col justify-between overflow-hidden select-none`}
    >
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top mock browser chrome */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>
        <div className="px-2.5 py-1 rounded-md bg-black/30 border border-white/10 text-[11px] font-mono text-white/75 truncate max-w-[75%]">
          {domain}
        </div>
      </div>

      {/* Middle schematic representation */}
      <div className="relative z-10 my-4 grid grid-cols-12 gap-2.5 items-stretch">
        {project.previewVariant === 'headless-cms' ? (
          <>
            <div className="col-span-5 rounded-lg bg-white/8 border border-white/10 p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-emerald-300/90">Headless CMS</span>
              <div className="space-y-1.5 mt-2">
                <div className="h-1.5 w-full rounded bg-white/25" />
                <div className="h-1.5 w-4/5 rounded bg-white/15" />
                <div className="h-1.5 w-3/5 rounded bg-emerald-400/40" />
              </div>
            </div>
            <div className="col-span-2 flex items-center justify-center text-[10px] font-mono text-emerald-300/90">
              REST →
            </div>
            <div className="col-span-5 rounded-lg bg-white/8 border border-white/10 p-3 flex flex-col justify-between">
              <span className="text-[10px] font-mono text-sky-300/90">Web Frontend</span>
              <div className="space-y-1.5 mt-2">
                <div className="h-4 w-full rounded bg-white/20" />
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-3 rounded bg-emerald-400/25" />
                  <div className="h-3 rounded bg-white/15" />
                </div>
              </div>
            </div>
          </>
        ) : project.previewVariant === 'network' ? (
          <div className="col-span-12 grid grid-cols-6 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-6 rounded bg-white/8 border border-white/10 flex items-center justify-center"
              >
                <div
                  className="h-1.5 rounded-full"
                  style={{
                    width: i % 3 === 0 ? '60%' : '40%',
                    backgroundColor: i % 4 === 0 ? config.accent : 'rgba(255,255,255,0.22)',
                    opacity: i % 4 === 0 ? 0.75 : 1,
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="col-span-8 rounded-lg bg-white/8 border border-white/10 p-3 space-y-2">
              <div className="h-2 w-2/3 rounded bg-white/30" />
              <div className="h-1.5 w-full rounded bg-white/15" />
              <div className="h-1.5 w-5/6 rounded bg-white/15" />
              <div className="pt-1 flex gap-1.5">
                <div className="h-4 w-16 rounded" style={{ backgroundColor: config.accent, opacity: 0.7 }} />
                <div className="h-4 w-12 rounded bg-white/15" />
              </div>
            </div>
            <div className="col-span-4 rounded-lg bg-white/6 border border-white/10 p-3 flex flex-col justify-between">
              <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center text-white/85">
                {config.icon}
              </div>
              <div className="h-1.5 w-full rounded bg-white/20" />
            </div>
          </>
        )}
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex items-center justify-between text-xs text-white/80">
        <span className="font-medium truncate">{config.label}</span>
        <span className="font-mono text-[11px] text-white/60 tabular-nums shrink-0">{project.year}</span>
      </div>
    </div>
  );
}
