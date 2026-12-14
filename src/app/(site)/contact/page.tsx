import type { Metadata } from "next";
import { AnimateIcon, ArrowUpRight, BrandStar } from "@/components/icons";
import { FormSelect } from "@/components/site/controls";
import { Phone } from "@/components/animate-ui/icons/phone";
import { MessageCircle } from "@/components/animate-ui/icons/message-circle";
import { Mail } from "@/components/animate-ui/icons/mail";
import { Send } from "@/components/animate-ui/icons/send";

export const metadata: Metadata = { title: 'Contact', description: 'Karl-Benz-Str. 17, 71093 Weil im Schönbuch. Front desk 07157 5377196, WhatsApp +49 171 7325983.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap">
            <div className="head" style={{"marginBottom": "56px"}}>
              <span className="kicker"><i></i>Contact</span>
              <h1 style={{"fontSize": "clamp(48px,6.4vw,96px)"}}>Let's get you <span className="serif" style={{"color": "var(--orange)"}}>rolling.</span></h1>
            </div>
            <div className="bento">
              <form className="tile c7" style={{"display": "grid", "gap": "16px", "padding": "clamp(24px,3.6vw,48px)"}} data-toast-submit="Message ready to send. Prototype only.">
                <div className="form-grid">
                  <div className="field"><label htmlFor="c-name">Name</label><input id="c-name" className="input" autoComplete="name" /></div>
                  <div className="field"><label htmlFor="c-mail">Email</label><input id="c-mail" className="input" type="email" autoComplete="email" /></div>
                  <div className="field full"><label htmlFor="c-topic">Topic</label><FormSelect id="c-topic" options={["Repair or service", "Selling my car", "Towing", "Paperwork", "Something else"]} /></div>
                  <div className="field full"><label htmlFor="c-msg">Message</label><textarea id="c-msg" className="input" placeholder="Year, make, model and what's going on…"></textarea></div>
                </div>
                <AnimateIcon animateOnHover asChild><button className="btn btn-ink" type="submit" style={{"justifySelf": "start"}}>Send message <Send size={16} /></button></AnimateIcon>
              </form>
              <div className="c5" style={{"display": "grid", "gap": "16px"}}>
                <AnimateIcon animateOnHover asChild><a className="tile lift dark spot" href="tel:+4971575377196"><span className="arrow"><ArrowUpRight /></span><span className="muted" style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "13px"}}><Phone size={16} />Front desk</span><h3 style={{"fontSize": "30px", "marginTop": "10px"}}>07157 5377196</h3></a></AnimateIcon>
                <AnimateIcon animateOnHover asChild><a className="tile lift sg spot" href="https://wa.me/491717325983"><span className="arrow"><ArrowUpRight /></span><span className="muted" style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "13px"}}><MessageCircle size={16} />WhatsApp</span><h3 style={{"fontSize": "30px", "marginTop": "10px"}}>+49 171 7325983</h3></a></AnimateIcon>
                <AnimateIcon animateOnHover asChild><a className="tile lift spot" href="mailto:dom@militarycarservice.com"><span className="arrow"><ArrowUpRight /></span><span className="muted" style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "13px"}}><Mail size={16} />Email Dom</span><h3 style={{"fontSize": "22px", "marginTop": "10px"}}>dom@militarycarservice.com</h3></a></AnimateIcon>
              </div>
              <div className="map c12" style={{"minHeight": "420px"}}>
                <iframe title="Map of Military Car Service" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Karl-Benz-Str.+17,+71093+Weil+im+Sch%C3%B6nbuch&z=14&output=embed"></iframe>
                <div className="pin" aria-hidden="true"><span><BrandStar animate loop loopDelay={2200} /></span></div>
                <div className="glass" style={{"position": "absolute", "left": "20px", "bottom": "20px", "zIndex": "3", "background": "rgba(255,255,255,.85)", "color": "var(--ink)", "borderColor": "var(--line)"}}><b>Karl-Benz-Str. 17, 71093 Weil im Schönbuch</b><div className="muted" style={{"fontSize": "13px"}}>Entrance across from the car wash</div></div>
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
