import type { Metadata } from "next";
import { AnimateIcon, ArrowRight } from "@/components/icons";
import { FormSelect, LabelledSwitch, Seg, VehiclePick } from "@/components/site/controls";
import { Check } from "@/components/animate-ui/icons/check";

export const metadata: Metadata = { title: 'Sell your car', description: 'A free, fast offer for your U.S.-spec car, truck, SUV or minivan. Paperwork, deregistration and towing handled.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap bento" style={{"alignItems": "start"}}>
            <div className="c5" style={{"position": "sticky", "top": "120px"}}>
              <span className="kicker"><i></i>We buy cars</span>
              <h1 style={{"fontSize": "clamp(48px,6vw,88px)", "marginTop": "24px"}}>Fast. Fair. <span className="serif" style={{"color": "var(--orange)"}}>Simple.</span></h1>
              <p className="lead" style={{"marginTop": "24px"}}>A free offer for your U.S.-spec car, truck, SUV or minivan, in almost any condition. Ideal before a PCS move.</p>
              <div style={{"display": "grid", "gap": "10px", "marginTop": "32px", "justifyItems": "start"}}>
                <span className="chip"><Check size={14} animateOnView animateOnViewOnce />Quick offer, fast payment</span>
                <span className="chip"><Check size={14} animateOnView animateOnViewOnce />Paperwork &amp; deregistration handled</span>
                <span className="chip"><Check size={14} animateOnView animateOnViewOnce />Towing if it can't drive</span>
              </div>
            </div>
            <div className="tile c7 wizard" style={{"padding": "clamp(24px,3.6vw,48px)"}}>
              <div className="wizard-steps" aria-hidden="true"><span className="done"></span><span></span><span></span></div>
              <div className="wstep on" data-step="1">
                <h3>What are you selling?</h3>
                <VehiclePick />
                <div className="form-grid">
                  <div className="field"><label htmlFor="s-make">Make</label><FormSelect id="s-make" options={["Ford", "Chevrolet", "Jeep", "Dodge", "RAM", "GMC", "Other"]} /></div>
                  <div className="field"><label htmlFor="s-model">Model</label><input id="s-model" className="input" placeholder="e.g. Explorer" /></div>
                  <div className="field"><label htmlFor="s-year">Year</label><input id="s-year" className="input" inputMode="numeric" placeholder="2018" /></div>
                  <div className="field"><label htmlFor="s-miles">Mileage</label><input id="s-miles" className="input" inputMode="numeric" placeholder="62,000 mi" /></div>
                </div>
                <AnimateIcon animateOnHover asChild><button className="btn btn-ink" type="button" data-next>Continue <ArrowRight size={16} /></button></AnimateIcon>
              </div>
              <div className="wstep" data-step="2">
                <h3>What condition is it in?</h3>
                <Seg label="Condition" options={["Runs great", "Needs work", "Damaged"]} />
                <div className="field"><label htmlFor="s-notes">Anything we should know?</label><textarea id="s-notes" className="input" placeholder="Warning lights, accident damage, when you PCS…"></textarea></div>
                <div className="field"><span className="field-l">Do you need towing?</span><LabelledSwitch id="s-tow" label="Yes, it can't be driven" /></div>
                <div style={{"display": "flex", "gap": "10px"}}><button className="btn btn-ghost" type="button" data-prev>Back</button><button className="btn btn-ink" type="button" data-next>Continue</button></div>
              </div>
              <div className="wstep" data-step="3">
                <h3>Where should we send your offer?</h3>
                <div className="form-grid">
                  <div className="field"><label htmlFor="s-name">Name</label><input id="s-name" className="input" autoComplete="name" /></div>
                  <div className="field"><label htmlFor="s-mail">Email</label><input id="s-mail" className="input" type="email" autoComplete="email" /></div>
                  <div className="field full"><label htmlFor="s-phone">Phone or WhatsApp</label><input id="s-phone" className="input" type="tel" autoComplete="tel" /></div>
                </div>
                <div style={{"display": "flex", "gap": "10px"}}><button className="btn btn-ghost" type="button" data-prev>Back</button><button className="btn btn-orange" type="button" data-toast="Offer request ready. Prototype only, nothing sent.">Get my free offer</button></div>
              </div>
            </div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1703127536846-ca9a59b001c7?auto=format&fit=crop&w=900&q=75" alt="A brown truck parked by the road" loading="lazy" /></div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1694960047445-cfa6c7278197?auto=format&fit=crop&w=900&q=75" alt="An old red truck" loading="lazy" /></div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1770739522826-f8afddcb2628?auto=format&fit=crop&w=900&q=75" alt="A vintage white pickup on a street" loading="lazy" /></div>
          </div>
        </div>
    </>
  );
}
