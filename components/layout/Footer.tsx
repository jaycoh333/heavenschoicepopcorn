import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
import { siteSettings } from "@/content/site-settings";
import { retailLocation } from "@/content/locations";
import { Logo } from "./Logo";
import { CloudDivider } from "./CloudDivider";

export function Footer() {
  return (
    <footer className="relative mt-24 bg-navy text-cloud">
      <CloudDivider
        flip
        fillClassName="text-cloud"
        className="-translate-y-[1px] text-cloud [&_path]:fill-cloud"
      />
      <div className="container relative grid gap-12 pb-12 pt-4 md:grid-cols-5 md:gap-10 md:pt-10">
        <div className="md:col-span-2">
          <div className="[&_span]:text-cloud [&_.text-navy\\/80]:text-cloud/80">
            <Logo asStatic size="sm" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cloud/75">
            {siteSettings.description}
          </p>
          <p className="mt-6 font-serif text-xl italic text-gold">
            {siteSettings.slogan}
          </p>
        </div>

        {siteSettings.footerLinks.map((col) => (
          <div key={col.heading}>
            <p className="font-serif text-lg text-gold">{col.heading}</p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cloud/75 transition-colors hover:text-cloud"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="font-serif text-lg text-gold">Find us</p>
          <ul className="mt-3 space-y-3 text-sm text-cloud/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" />
              <span>
                {retailLocation.address}
                <br />
                {retailLocation.city}, {retailLocation.state}
              </span>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 text-gold" />
              <span>Tue · Wed · Thu — 11am – 5pm</span>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-gold" />
              <Link
                href="/contact"
                className="hover:text-cloud underline-offset-4 hover:underline"
              >
                Contact us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cloud/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-cloud/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteSettings.name}. Made with joy in
            Loveland, CO.
          </p>
          <div className="flex gap-4">
            <Link href="/faq" className="hover:text-cloud">
              FAQ
            </Link>
            <Link href="/wholesale" className="hover:text-cloud">
              Wholesale
            </Link>
            <Link href="/contact" className="hover:text-cloud">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
