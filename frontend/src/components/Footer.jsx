import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Instagram, Facebook, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-[#F5EBE1] mt-24 overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#FFD1DC]/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D0D9CD]/50 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="font-script text-3xl text-[#B07A8C]">let's sip together</div>
            <h2 className="font-display text-5xl sm:text-6xl font-bold text-[#333] mt-2 leading-none">
              Ding Tea
              <br />
              <span className="text-[#5C5046]">Lilburn.</span>
            </h2>
            <p className="font-body text-[#5C5046] mt-6 max-w-md text-base leading-relaxed">
              A bright, cozy bubble tea sanctuary in the heart of Lilburn, Georgia.
              Freshly brewed teas, hand-shaken classics, and chewy boba — always included free.
            </p>
          </div>

          {/* Visit */}
          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-4">
              Visit Us
            </div>
            <ul className="space-y-3 text-[#333] text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#B07A8C] shrink-0" />
                <span>4101 Five Forks Trickum Rd SW<br />Suite 200, Lilburn, GA 30047</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-[#B07A8C] shrink-0" />
                <a href="tel:+14702754539" className="hover:underline" data-testid="footer-phone-link">
                  (470) 275-4539
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-[#B07A8C] shrink-0" />
                <span>Open daily<br />Closes 9:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-4">
              Explore
            </div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu" data-testid="footer-menu-link" className="text-[#333] hover:text-[#B07A8C]">Menu</Link></li>
              <li><Link to="/about" data-testid="footer-about-link" className="text-[#333] hover:text-[#B07A8C]">About</Link></li>
              <li><Link to="/reviews" data-testid="footer-reviews-link" className="text-[#333] hover:text-[#B07A8C]">Reviews</Link></li>
              <li><Link to="/visit" data-testid="footer-visit-link" className="text-[#333] hover:text-[#B07A8C]">Visit</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-4">
              Follow
            </div>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-instagram-link"
                className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-[#5C5046] hover:bg-[#FFD1DC] hover:-translate-y-0.5 transition-all shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-facebook-link"
                className="h-11 w-11 rounded-full bg-white flex items-center justify-center text-[#5C5046] hover:bg-[#FFDAB9] hover:-translate-y-0.5 transition-all shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-black/5 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#5C5046]/70">
            © {new Date().getFullYear()} Ding Tea Lilburn. All rights reserved.
          </p>
          <p className="text-xs text-[#5C5046]/70 inline-flex items-center gap-1.5">
            Brewed with <Heart className="h-3.5 w-3.5 text-[#FFB6C1] fill-[#FFB6C1]" /> in Lilburn, GA
          </p>
        </div>
      </div>
    </footer>
  );
};
