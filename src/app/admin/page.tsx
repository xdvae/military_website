import type { Metadata } from "next";
import Link from "next/link";
import AdminDate from "@/components/AdminDate";
import Kanban from "@/components/Kanban";
import JobsChart from "@/components/site/JobsChart";
import { Count } from "@/components/site/controls";
import { AnimateIcon } from "@/components/icons";
import { LayoutDashboard } from "@/components/animate-ui/icons/layout-dashboard";
import { Calendar } from "@/components/animate-ui/icons/calendar";
import { Wallet } from "@/components/animate-ui/icons/wallet";
import { Archive } from "@/components/animate-ui/icons/archive";
import { Star } from "@/components/animate-ui/icons/star";
import { Settings } from "@/components/animate-ui/icons/settings";
import { Search } from "@/components/animate-ui/icons/search";
import { Plus } from "@/components/animate-ui/icons/plus";
import { TowTruck } from "@/components/animate-ui/icons/vehicles";
import { demoBookings, demoToday } from "@/lib/data";

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
        <div className="admin">
          <aside className="side">
            <span className="side-title kicker" style={{"padding": "8px 12px 12px"}}>Workshop OS</span>
            <AnimateIcon animateOnHover asChild><Link className="on" href="/admin"><LayoutDashboard size={18} strokeWidth={1.8} />Overview</Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><Calendar size={18} strokeWidth={1.8} />Bookings<span className="badge-n">6</span></Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><Wallet size={18} strokeWidth={1.8} />Car offers<span className="badge-n" style={{"background": "var(--blue)"}}>4</span></Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><TowTruck size={18} strokeWidth={1.8} />Towing</Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><Archive size={18} strokeWidth={1.8} />Parts</Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><Star size={18} strokeWidth={1.8} />Reviews</Link></AnimateIcon>
            <AnimateIcon animateOnHover asChild><Link href="/admin"><Settings size={18} strokeWidth={1.8} />Settings</Link></AnimateIcon>
          </aside>
          <div style={{"display": "grid", "gap": "16px"}}>
            <div className="tile" style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "flexWrap": "wrap"}}>
              <div><span className="tag sd">Demo data</span><h2 style={{"fontSize": "clamp(28px,3vw,40px)", "marginTop": "12px"}}>Good morning, Dom.</h2><AdminDate /></div>
              <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}><AnimateIcon animateOnHover asChild><label className="search-f"><Search size={16} /><input className="input" style={{"width": "240px", "height": "46px", "paddingLeft": "40px"}} placeholder="Search plate, name, VIN…" aria-label="Search" /></label></AnimateIcon><AnimateIcon animateOnHover asChild><button className="btn btn-ink btn-sm" style={{"height": "46px"}} type="button" data-toast="New booking form would open here."><Plus size={16} /> New booking</button></AnimateIcon></div>
            </div>
            <div className="bento">
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Bookings today</span><span className="d">+2</span></div><Count className="v" style={{ marginTop: 18 }} to={6} /><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 34 L15 30 L30 32 L45 22 L60 26 L75 16 L90 20 L105 10 L120 12" fill="none" stroke="#0b0d12" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Cars in shop</span><span className="d">+1</span></div><Count className="v" style={{ marginTop: 18 }} to={11} /><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 30 L15 28 L30 20 L45 24 L60 18 L75 22 L90 14 L105 16 L120 8" fill="none" stroke="#ff5a1f" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Open car offers</span><span className="d">+3</span></div><Count className="v" style={{ marginTop: 18 }} to={4} /><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 36 L15 34 L30 30 L45 32 L60 24 L75 20 L90 22 L105 14 L120 10" fill="none" stroke="#2f5bff" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Parts waiting</span><span className="d dn">-1</span></div><Count className="v" style={{ marginTop: 18 }} to={3} /><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 12 L15 16 L30 14 L45 22 L60 20 L75 26 L90 24 L105 30 L120 32" fill="none" stroke="#1f6b45" strokeWidth="2"/></svg></div>

              <div className="tile c8">
                <JobsChart />
              </div>
              <div className="tile dark c4">
                <h3>Today</h3>
                <div style={{ marginTop: 12 }}>
        {demoToday.map(([t, l, c]) => (
          <div className="list-row" key={t}>
            <span className="mono muted" style={{ fontSize: 13 }}>{t}</span>
            <span style={{ flex: 1, marginLeft: 14 }}>{l}</span>
            <span className={`tag ${c}`} style={{ height: 10, width: 10, padding: 0, borderRadius: "50%" }} />
          </div>
        ))}
      </div>
              </div>

              <div className="tile c12">
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "marginBottom": "10px"}}><h3>Upcoming bookings</h3><span className="chip">Next 7 days</span></div>
                <div className="tbl-wrap"><table><thead><tr><th>Customer</th><th>Vehicle</th><th>Service</th><th>When</th><th>Status</th><th></th></tr></thead><tbody>
        {demoBookings.map((r) => (
          <tr key={r[0]}>
            <td><div className="who"><span className="av" style={{ width: 34, height: 34, fontSize: 12, background: "#0b0d12" }}>{r[0].slice(-1)}</span><b style={{ fontSize: 14 }}>{r[0]}</b></div></td>
            <td>{r[1]}</td>
            <td className="muted">{r[2]}</td>
            <td className="mono" style={{ fontSize: 13 }}>{r[3]}</td>
            <td><span className={`tag ${r[5]}`}>{r[4]}</span></td>
            <td><button className="btn btn-ghost btn-sm" type="button" data-toast="Booking details would open here.">Open</button></td>
          </tr>
        ))}
      </tbody></table></div>
              </div>

              <div className="tile c12">
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "marginBottom": "16px"}}><h3>Car offers pipeline</h3><span className="chip">Drag to move · prototype</span></div>
                <Kanban />
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
