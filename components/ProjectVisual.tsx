import { Activity, ArrowUpRight, Crosshair, Dumbbell, MapPinned, Route, ShieldCheck } from "lucide-react";

export default function ProjectVisual({ type, compact = false }: { type: string; compact?: boolean }) {
  if (type === "cycle") return (
    <div className={`project-visual cycle-visual ${compact ? "compact" : ""}`}>
      <div className="visual-topline"><span className="visual-dot" /> CYCLEAUDIT <span className="visual-muted">FIELD REPORT / 2026</span></div>
      <div className="cycle-layout">
        <div className="cycle-map"><div className="map-grid" /><div className="map-road road-a" /><div className="map-road road-b" /><div className="map-road road-c" /><span className="map-pin pin-a" /><span className="map-pin pin-b" /><span className="map-pin pin-c" /><span className="map-label">PUNE · CYCLE NETWORK</span></div>
        <div className="cycle-stats"><div><span>SEGMENTS AUDITED</span><strong>320<span>+</span></strong></div><div><span>VOLUNTEERS</span><strong>20<span>+</span></strong></div><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><small>TRACK QUALITY INDEX</small></div>
      </div>
      <div className="visual-footer"><span><ShieldCheck size={12} /> AUDIT DASHBOARD</span><span>LIVE PROJECT <ArrowUpRight size={12} /></span></div>
    </div>
  );
  if (type === "map") return (
    <div className={`project-visual map-visual ${compact ? "compact" : ""}`}>
      <div className="visual-topline"><span className="visual-dot blue" /> LOSTLINK <span className="visual-muted">DEVICE CONNECTED</span></div>
      <div className="tracking-map"><div className="map-grid" /><div className="map-street s1" /><div className="map-street s2" /><div className="map-street s3" /><div className="map-street s4" /><div className="route-line" /><div className="device-pulse"><Crosshair size={19} /></div><div className="map-destination"><MapPinned size={16} /></div><div className="distance-card"><span>DISTANCE TO DEVICE</span><strong>1.8 <small>km</small></strong><em>Direction available</em></div></div>
      <div className="visual-footer"><span><Activity size={12} /> LOCATION SYNC</span><span>ANDROID + WEB <ArrowUpRight size={12} /></span></div>
    </div>
  );
  if (type === "fitness") return (
    <div className={`project-visual fitness-visual ${compact ? "compact" : ""}`}>
      <div className="visual-topline"><span className="visual-dot orange" /> FLEXWITHNICK <span className="visual-muted">YOUR WEEK</span></div>
      <div className="fitness-content"><div className="fitness-greeting"><span>WEEKLY OVERVIEW</span><strong>Progress, not perfection.</strong></div><div className="fitness-cards"><div className="fitness-card"><Activity size={15} /><span>WORKOUTS</span><strong>04</strong><small>sessions logged</small></div><div className="fitness-card"><Route size={15} /><span>HABIT STREAK</span><strong>12 <small>days</small></strong><small>keep it going</small></div></div><div className="chart-area"><div className="chart-label">ACTIVITY THIS WEEK</div><div className="chart-bars">{[36, 65, 48, 86, 58, 74, 42].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</div><div className="chart-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></div></div>
      <div className="visual-footer"><span><Dumbbell size={12} /> FITNESS TRACKER</span><span>PWA <ArrowUpRight size={12} /></span></div>
    </div>
  );
  return (
    <div className={`project-visual gym-visual ${compact ? "compact" : ""}`}>
      <div className="visual-topline"><span className="visual-dot purple" /> GYM MANAGEMENT <span className="visual-muted">ADMIN PANEL</span></div>
      <div className="gym-panel"><div className="gym-sidebar"><b>GM.</b><i /><i /><i /><i /></div><div className="gym-main"><span>OVERVIEW / MEMBERS</span><strong>Member management</strong><div className="gym-widgets"><i /><i /><i /></div><div className="gym-table"><i /><i /><i /><i /></div></div></div>
      <div className="visual-footer"><span><ShieldCheck size={12} /> ADMIN + MEMBER</span><span>MYSQL DATABASE <ArrowUpRight size={12} /></span></div>
    </div>
  );
}
