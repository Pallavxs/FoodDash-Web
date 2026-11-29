import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../redux/slice/authSlice';
import {
  ShoppingBag,
  User,
  LayoutDashboard,
  Home,
  LogOut,
  Menu,
  X,
  Store,
  Clock,
  ChevronRight
} from 'lucide-react';

/**
 * Navbar Component
 * Fully responsive:
 * - Desktop (>= 1024px): Full desktop layout with role-based links and user pill.
 * - Tablet (768px-1023px): Compact navigation spacing and labels to prevent overflow.
 * - Mobile (< 768px): FoodDash logo preserved, compact icons, clean hamburger drawer with profile, quick Vendor Dashboard, and Sign Out.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart?.items || []);
  const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const userRole = user?.role?.toLowerCase();
  const isVendor = isAuthenticated && (userRole === 'vendor' || userRole === 'admin');
  const isCustomerOrVendor =
    isAuthenticated && (userRole === 'customer' || userRole === 'vendor' || userRole === 'admin');

  // Close mobile drawer on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // Ignore
    } finally {
      navigate('/login');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-bold transition-all duration-200 flex items-center gap-1 lg:gap-1.5 select-none whitespace-nowrap ${
      isActive
        ? 'text-primary bg-primary-soft shadow-2xs'
        : 'text-fooddash-charcoal hover:text-primary hover:bg-stone-100/70'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#EAE5DC] shadow-[0_2px_10px_rgba(30,20,10,0.03)] w-full">
      <div className="w-full max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-2">
        {/* Brand Logo - Scaled to never overflow on 320px screens */}
        <Link to="/" className="flex items-center select-none group shrink-0">
          <div className="flex flex-col">
            <span className="font-heading text-xl sm:text-2xl lg:text-[1.75rem] font-black tracking-tight text-fooddash-charcoal leading-none">
              Food<span className="text-primary">Dash</span>
            </span>
            <span className="text-[8px] sm:text-[9px] lg:text-[10px] font-extrabold uppercase tracking-widest text-fooddash-muted leading-none mt-1">
              Artisan Delivery
            </span>
          </div>
        </Link>

        {/* Desktop / Tablet Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 bg-fooddash-cream/70 p-1 rounded-full border border-[#EAE5DC]">
          <NavLink to="/" end className={navLinkClass}>
            <Home size={15} />
            <span>Home</span>
          </NavLink>

          {/* Shown only when user is customer or vendor */}
          {isCustomerOrVendor && (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                <LayoutDashboard size={15} />
                <span>Dashboard</span>
              </NavLink>

              <NavLink to="/orders" className={navLinkClass}>
                <Clock size={15} />
                <span>My Orders</span>
              </NavLink>

              <NavLink to="/cart" className={navLinkClass}>
                <div className="relative flex items-center">
                  <ShoppingBag size={15} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center shadow-xs animate-scaleIn">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </div>
                <span>Cart</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* Right CTA / Vendor Switcher / User Profile (Desktop & Tablet) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          {/* Vendor Dashboard shown ONLY when role is vendor */}
          {isVendor && (
            <>
              <Link
                to="/vendor"
                className="h-9 px-2.5 lg:px-3.5 rounded-full bg-fooddash-cream hover:bg-stone-100 text-fooddash-charcoal text-xs font-bold transition-all flex items-center gap-1.5 border border-[#E6E2DA] hover:border-primary/40 shadow-2xs hover:shadow-xs whitespace-nowrap"
              >
                <Store size={14} className="text-primary" />
                <span>Vendor Dashboard</span>
              </Link>
              <div className="h-4 w-px bg-[#EAE5DC]" />
            </>
          )}

          {isAuthenticated && user ? (
            <div className="flex items-center gap-1.5 lg:gap-2">
              <Link
                to="/profile"
                className="flex items-center gap-2 px-2.5 lg:px-3 py-1 rounded-full bg-fooddash-cream border border-[#E6E2DA] hover:border-primary/50 transition-colors shadow-2xs"
                title="Account Profile"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-fooddash-charcoal leading-none max-w-[100px] lg:max-w-[130px] truncate">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-fooddash-muted capitalize leading-none mt-0.5 hidden lg:block">
                    {user.role || 'Customer'}
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="text-xs font-bold text-fooddash-muted hover:text-primary p-2 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-xs font-bold text-fooddash-charcoal hover:text-primary px-3 py-2 rounded-full hover:bg-stone-100/70 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="h-9 px-4 rounded-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-bold text-xs shadow-button hover:shadow-button-hover transition-all flex items-center justify-center hover:-translate-y-0.5 whitespace-nowrap"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Header: Quick Cart & Hamburger Button */}
        <div className="flex md:hidden items-center gap-1 sm:gap-2">
          {isCustomerOrVendor && (
            <Link
              to="/cart"
              className="relative p-2 text-fooddash-charcoal hover:text-primary"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-fooddash-charcoal hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop & Drawer */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 top-16 bg-black/40 z-40 backdrop-blur-xs md:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-Down Mobile Drawer */}
          <div className="fixed top-16 inset-x-0 z-50 bg-white border-b border-[#EAE5DC] shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-5 space-y-4 animate-fadeIn md:hidden">
            {/* User Profile Card (if authenticated) */}
            {isAuthenticated && user ? (
              <div className="p-3.5 rounded-2xl bg-fooddash-cream border border-[#E6E2DA] flex items-center justify-between gap-3">
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-bold text-sm text-fooddash-charcoal truncate group-hover:text-primary transition-colors">
                      {user.name}
                    </div>
                    <div className="text-[11px] text-fooddash-muted truncate">
                      {user.email || 'Registered User'}
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded-full border border-primary/20">
                    {user.role || 'Customer'}
                  </span>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-fooddash-muted hover:text-fooddash-charcoal"
                    aria-label="View Profile"
                  >
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            ) : null}

            {/* Vendor Dashboard Button (High visibility if vendor) */}
            {isVendor && (
              <Link
                to="/vendor"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-heading font-bold text-sm shadow-button transition-transform active:scale-[0.99]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
                    <Store size={18} />
                  </div>
                  <div className="text-left">
                    <div className="leading-tight">Vendor Dashboard</div>
                    <div className="text-[10px] text-white/80 font-normal">Kitchen & Menu Operations</div>
                  </div>
                </div>
                <ChevronRight size={16} className="text-white/80" />
              </Link>
            )}

            {/* Navigation Links */}
            <div className="space-y-1">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-fooddash-muted px-3 py-1">
                Navigation
              </div>

              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-charcoal hover:bg-primary-soft hover:text-primary transition-colors"
              >
                <Home size={18} className="text-fooddash-muted" />
                <span>Home</span>
              </Link>

              {isCustomerOrVendor && (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-charcoal hover:bg-primary-soft hover:text-primary transition-colors"
                  >
                    <LayoutDashboard size={18} className="text-fooddash-muted" />
                    <span>Dashboard</span>
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-charcoal hover:bg-primary-soft hover:text-primary transition-colors"
                  >
                    <Clock size={18} className="text-fooddash-muted" />
                    <span>My Orders</span>
                  </Link>

                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-charcoal hover:bg-primary-soft hover:text-primary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag size={18} className="text-fooddash-muted" />
                      <span>Shopping Cart</span>
                    </div>
                    {cartCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-primary text-white text-xs font-bold shadow-2xs">
                        {cartCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-charcoal hover:bg-primary-soft hover:text-primary transition-colors"
                  >
                    <User size={18} className="text-fooddash-muted" />
                    <span>Profile & Settings</span>
                  </Link>
                </>
              )}
            </div>

            {/* Authentication Buttons or Logout */}
            <div className="pt-2 border-t border-[#EAE5DC]">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors cursor-pointer border border-red-100"
                >
                  <LogOut size={15} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-fooddash-charcoal text-xs font-bold text-center transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold text-center shadow-button transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
