import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const designServices = [
    'Interior Design',
    'Outdoor Design',
    'Lighting Design',
    'Office Design',
  ];

  return (
    <footer className="bg-background-secondary border-t border-border">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
          {/* Logo and Tagline */}
          <div>
            <Link to="/" className="text-xl font-bold text-gold mb-4 block">
              Inzone Innovations Inc.
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed">
              We design your spaces exclusively for luxury and modern interior design.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-2">
              {designServices.map((service) => (
                <li key={service}>
                  <Link
                    to="/projects"
                    className="text-text-secondary hover:text-gold transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <MapPin size={16} className="text-gold flex-shrink-0" />
                <span>2nd Floor, Kurla (West), Mumbai-400070</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-sm">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <span>project@livizone.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border py-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-muted text-sm">
            © 2024 Inzone Innovations Inc. All rights reserved.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="text-text-secondary hover:text-gold transition-colors"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;