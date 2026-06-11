import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-yellow-100">
      <div className="container-custom py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-primary mb-4">
            Mali Creation
          </h3>
          <p className="text-textMuted text-sm leading-6">
            Illuminating your brand and special moments with premium handcrafted
            LED light boards.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-textMain">Quick Links</h4>
          <div className="space-y-2 text-sm">
            <Link className="block hover:text-primary" to="/">
              Home
            </Link>
            <Link className="block hover:text-primary" to="/gallery">
              Gallery
            </Link>
            <Link className="block hover:text-primary" to="/services">
              Services
            </Link>
            <Link className="block hover:text-primary" to="/about">
              About
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-textMain">Contact</h4>
          <p className="text-sm text-textMuted">Sri Lanka</p>
          <p className="text-sm text-textMuted">Phone: +94 XX XXX XXXX</p>
          <p className="text-sm text-textMuted">WhatsApp: +94 XX XXX XXXX</p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-textMain">Newsletter</h4>
          <div className="flex gap-2">
            <input
              className="w-full rounded-lg border border-yellow-100 px-3 py-2 text-sm"
              placeholder="Email Address"
            />
            <button className="bg-primary text-white px-4 rounded-lg">
              Send
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-yellow-100 py-5 text-center text-sm text-textMuted">
        Copyright 2026 Mali Creation. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
