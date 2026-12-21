import Link from "next/link";



import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import Container from "@/components/ui/Container";
import SchoolLogo from "@/components/branding/SchoolLogo";

import { siteConfig } from "@/config/site.config";

import {
  footerNavigation,
  legalNavigation,
} from "@/data/footer";

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: siteConfig.social.facebook,
    icon: FaFacebookF,
  },
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: FaLinkedinIn,
  },
  {
    label: "YouTube",
    href: siteConfig.social.youtube,
    icon: FaYoutube,
  },
].filter((social) => social.href);

export default function Footer() {

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          {/* School Branding */}

          <div className="footer-brand">
            <SchoolLogo />

            <p className="footer-motto">
              Knowledge. Character. Discovery.
            </p>

            <p className="footer-description">
              An educational environment where
              timeless values meet contemporary
              learning, inspiring young minds
              to discover their fullest potential.
            </p>

            {socialLinks.length > 0 && (
              <div className="footer-socials">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="footer-social-link"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Navigation Columns */}

          {footerNavigation.map((group) => (
            <div
              key={group.title}
              className="footer-navigation-group"
            >
              <h2 className="footer-heading">
                {group.title}
              </h2>

              <ul className="footer-navigation-list">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}

        

        {/* Copyright and Legal Links */}

        <div className="footer-bottom">
          <p>
            © 2026 Ravenwood International School.
            All rights reserved.
          </p>

          <nav
            className="footer-legal"
            aria-label="Legal navigation"
          >
            {legalNavigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}