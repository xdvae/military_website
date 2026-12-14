import Link from "next/link";
import { AnimateIcon, BrandStar } from "@/components/icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Facebook, Instagram } from "@/components/animate-ui/icons/vehicles";
import { MessageCircle } from "@/components/animate-ui/icons/message-circle";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div>
            <AnimateIcon animateOnHover asChild><Link className="brand" href="/"><span className="brand-mark"><BrandStar /></span><span>Military Car Service<small>TheMechanicDom</small></span></Link></AnimateIcon>
            <p className="muted" style={{"marginTop": "20px", "maxWidth": "34ch"}}>Dedicated to keeping the U.S. Military Community on the road since 2008.</p>
            <div style={{"display": "flex", "gap": "8px", "marginTop": "20px"}}>
              <Tooltip><AnimateIcon animateOnHover asChild><TooltipTrigger asChild><a className="btn btn-ghost btn-icon" href="https://www.facebook.com/Military-Car-Service-594773097614583" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Facebook size={18} strokeWidth={1.8} /></a></TooltipTrigger></AnimateIcon><TooltipContent>Facebook</TooltipContent></Tooltip>
              <Tooltip><AnimateIcon animateOnHover asChild><TooltipTrigger asChild><a className="btn btn-ghost btn-icon" href="https://www.instagram.com/dom_militarycarservice" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={18} strokeWidth={1.8} /></a></TooltipTrigger></AnimateIcon><TooltipContent>Instagram</TooltipContent></Tooltip>
              <Tooltip><AnimateIcon animateOnHover asChild><TooltipTrigger asChild><a className="btn btn-ghost btn-icon" href="https://wa.me/491717325983" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} strokeWidth={1.8} /></a></TooltipTrigger></AnimateIcon><TooltipContent>WhatsApp</TooltipContent></Tooltip>
            </div>
          </div>
          <div><h4>Services</h4><ul><li><Link href="/services">Repairs</Link></li><li><Link href="/services">Inspections</Link></li><li><Link href="/services">Towing</Link></li><li><Link href="/sell">Sell your car</Link></li></ul></div>
          <div><h4>Company</h4><ul><li><Link href="/about">About</Link></li><li><Link href="/reviews">Reviews</Link></li><li><a href="https://www.militarycarservice.com/galerie" target="_blank" rel="noopener noreferrer">Gallery</a></li><li><a href="https://www.militarycarservice.com/jobs" target="_blank" rel="noopener noreferrer">Jobs</a></li></ul></div>
          <div><h4>Visit</h4><ul><li>Karl-Benz-Str. 17</li><li>71093 Weil im Schönbuch</li><li><a href="tel:+4971575377196">07157 5377196</a></li><li><a href="mailto:dom@militarycarservice.com">dom@militarycarservice.com</a></li></ul></div>
        </div>
        <div className="f-word" aria-hidden="true">Military <span className="serif">Car</span> Service</div>
        <div className="f-bot"><span>© 2026 Military Car Service</span><nav><a href="https://www.militarycarservice.com/impressumbebf9ab2" target="_blank" rel="noopener noreferrer">Legal information</a><a href="https://www.militarycarservice.com/newpage" target="_blank" rel="noopener noreferrer">Data protection</a><a href="https://www.militarycarservice.com/newpage8cdfb866" target="_blank" rel="noopener noreferrer">Terms</a></nav></div>
      </div>
    </footer>
  );
}
