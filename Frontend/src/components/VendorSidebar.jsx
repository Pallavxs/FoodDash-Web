import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../redux/slice/authSlice';
import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  PlusCircle,
  ShoppingBag,
  ArrowLeft,
  LogOut,
  Settings,
  ChefHat,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

/**
 * VendorSidebar Component
 * SaaS sidebar navigation for the FoodDash Vendor portal.
 * - Desktop (>= 1024px): Preserved exact existing desktop sidebar layout.
 * - Mobile / Tablet (< 1024px): Sleek mobile bar with a slide-out drawer menu, preventing page displacement and horizontal scroll.
 */
export default function VendorSidebar({ user = { name: 'Pallav Shrivastava', email: 'vendor@fooddash.com' } }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key to close drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSignOut = async () => {
    setIsOpen(false);
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // Ignore
    } finally {
      navigate('/login');
    }
  };

  const getActiveTitle = () => {
    const p = location.pathname;
    if (p === '/vendor' || p === '/vendor/') return 'Dashboard';
    if (p === '/vendor/restaurants/create') return 'Add Restaurant';
    if (p.includes('/menu/create') || p.includes('/menu/new')) return 'Add Menu Item';
    if (p.includes('/edit')) return 'Edit Details';
    if (p.startsWith('/vendor/orders')) return 'Live Orders';
    if (p.startsWith('/vendor/menu')) return 'Menu Management';
    if (p.startsWith('/vendor/restaurants')) return 'My Restaurants';
    if (p === '/profile') return 'Profile & Settings';
    return 'Kitchen Hub';
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
      isActive
        ? 'bg-primary text-white shadow-button'
        : 'text-fooddash-body hover:text-fooddash-charcoal hover:bg-black/5'
    }`;

  // Shared navigation items inside desktop and mobile drawer
  const renderNavItems = (isMobile = false) => (
    <>
      <div className="flex flex-col gap-6">
        {/* Brand header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E4DCD0]/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white shadow-md shrink-0">
              <ChefHat size={22} />
            </div>
            <div>
              <span className="font-heading text-lg font-extrabold text-fooddash-charcoal leading-tight block">
                Vendor<span className="text-primary">Hub</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary bg-primary-soft px-2 py-0.5 rounded-full border border-primary/20">
                Kitchen Portal
              </span>
            </div>
          </div>

          {/* Close button on mobile */}
          {isMobile && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl text-fooddash-muted hover:text-fooddash-charcoal hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation items */}
        <nav className="flex flex-col gap-1.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-fooddash-muted px-3 mb-1">
            Menu & Operations
          </div>

          <NavLink to="/vendor" end className={navLinkClass} onClick={() => isMobile && setIsOpen(false)}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/vendor/restaurants" end className={navLinkClass} onClick={() => isMobile && setIsOpen(false)}>
            <Store size={18} />
            <span>My Restaurants</span>
          </NavLink>

          <NavLink to="/vendor/menu" className={navLinkClass} onClick={() => isMobile && setIsOpen(false)}>
            <UtensilsCrossed size={18} />
            <span>Menu Management</span>
          </NavLink>

          <NavLink to="/vendor/restaurants/create" className={navLinkClass} onClick={() => isMobile && setIsOpen(false)}>
            <PlusCircle size={18} />
            <span>Add Restaurant</span>
          </NavLink>

          <NavLink to="/vendor/orders" className={navLinkClass} onClick={() => isMobile && setIsOpen(false)}>
            <ShoppingBag size={18} />
            <span>Live Orders</span>
          </NavLink>
        </nav>

        {/* Secondary Navigation */}
        <nav className="flex flex-col gap-1.5 pt-4 border-t border-[#E4DCD0]/70">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-fooddash-muted px-3 mb-1">
            General
          </div>

          <Link
            to="/profile"
            onClick={() => isMobile && setIsOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-body hover:text-fooddash-charcoal hover:bg-black/5 transition-colors"
          >
            <Settings size={18} />
            <span>Profile & Settings</span>
          </Link>

          <Link
            to="/"
            onClick={() => isMobile && setIsOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold text-fooddash-body hover:text-primary hover:bg-primary-soft/50 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Customer View</span>
          </Link>
        </nav>
      </div>

      {/* Footer Profile card */}
      <div className="pt-6 border-t border-[#E4DCD0]/70 mt-6 flex flex-col gap-3">
        <div className="p-3 rounded-xl bg-fooddash-cream border border-[#E4DCD0] flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
            {user?.name ? user.name[0].toUpperCase() : 'V'}
          </div>
          <div className="overflow-hidden min-w-0">
            <div className="text-xs font-bold text-fooddash-charcoal truncate">{user?.name || 'Kitchen Partner'}</div>
            <div className="text-[10px] text-fooddash-muted truncate">{user?.email || 'vendor@fooddash.com'}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center justify-center gap-2 text-xs font-bold text-fooddash-muted hover:text-primary py-2 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* ========================================================
          1. DESKTOP SIDEBAR (>= 1024px / lg)
          Preserved EXACTLY as original layout, styling, and geometry.
          ======================================================== */}
      <aside className="hidden lg:flex lg:w-64 shrink-0 bg-white border border-[#E4DCD0]/80 rounded-outer p-4 sm:p-5 shadow-sm flex-col justify-between h-fit min-h-[640px] sticky top-20">
        {renderNavItems(false)}
      </aside>

      {/* ========================================================
          2. MOBILE / TABLET TOP TRIGGER BAR (< 1024px / lg:hidden)
          Sleek, responsive bar replacing the large vertical sidebar.
          ======================================================== */}
      <div className="lg:hidden w-full bg-white border border-[#E4DCD0]/90 rounded-2xl p-3 sm:p-3.5 shadow-2xs flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white shadow-xs shrink-0">
            <ChefHat size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-sm font-extrabold text-fooddash-charcoal leading-tight">
                Vendor<span className="text-primary">Hub</span>
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-primary bg-primary-soft px-1.5 py-0.2 rounded-full border border-primary/20 shrink-0">
                Portal
              </span>
            </div>
            <span className="text-[11px] text-fooddash-muted truncate block">
              {getActiveTitle()}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="h-9 px-3 sm:px-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
          aria-label="Open Vendor Menu"
          aria-expanded={isOpen}
        >
          <Menu size={16} />
          <span>Vendor Menu</span>
        </button>
      </div>

      {/* ========================================================
          3. MOBILE SLIDE-OUT DRAWER (< 1024px / lg:hidden)
          Smooth overlay & slide-out panel, closes on click, Escape, etc.
          ======================================================== */}
      {isOpen && (
        <div className="lg:hidden">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vendor Navigation Menu"
            className="fixed top-0 left-0 bottom-0 z-50 w-[84%] max-w-[320px] bg-white h-full shadow-2xl p-5 flex flex-col justify-between overflow-y-auto animate-slideInLeft"
          >
            {renderNavItems(true)}
          </div>
        </div>
      )}
    </>
  );
}
