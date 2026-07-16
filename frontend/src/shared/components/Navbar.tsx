import { useState } from 'react';
import { Link } from 'react-router';
import logo from '../../assets/logo.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default Navbar;

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-primary text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-3">
          <div className="h-12 w-12 overflow-hidden rounded-full bg-transparent">
            <img src={logo} alt="Wild Burrow Farm logo" className="h-full w-full object-cover" />
          </div>
          <span className="text-lg font-semibold">Wild Burrow Farm</span>
        </Link>

        <button
          type="button"
          className="rounded-md border border-white/30 p-2 transition hover:bg-white/10 md:hidden"
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
        </button>

        <ul className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="transition hover:text-amber-200">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div id="mobile-navigation" className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-white/20 bg-primary/95 px-4 pb-4 md:hidden`}>
        <ul className="flex flex-col space-y-3 pt-3">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="block rounded-md px-2 py-2 transition hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}