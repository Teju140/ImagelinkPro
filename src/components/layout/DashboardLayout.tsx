import { ReactNode, useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  Image as ImageIcon,
  Menu,
  X,
  Bell,
  Cloud,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { SettingsModal } from "@/components/ui/SettingsModal";

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navItems = [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Upload", to: "/upload" },
    { label: "Help & Support", to: "/support" },
  ];

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-900">
      {/* Top Navbar */}
      <header 
        className={cn(
          "h-20 bg-white sticky top-0 z-40 transition-all duration-200 border-b border-gray-100/0",
          scrolled ? "shadow-sm border-gray-100" : "shadow-none"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          
          {/* Logo (Left) */}
          <div className="flex items-center flex-1">
            <Link to="/dashboard" className="flex items-center group">
              <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center mr-3 shadow-sm group-hover:bg-blue-700 transition-colors">
                <ImageIcon size={18} className="text-white" />
              </div>
              <span className="font-heading font-semibold text-lg tracking-tight text-gray-900">
                ImageLink <span className="text-blue-600 font-bold">Pro</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation (Center) */}
          <nav className="hidden md:flex items-center justify-center space-x-8 h-full">
            {navItems.map((item) => {
              const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "relative flex items-center h-full text-[15px] font-medium transition-colors",
                    active 
                      ? "text-blue-600 font-semibold" 
                      : "text-gray-500 hover:text-gray-900"
                  )}
                >
                  {item.label}
                  {active && (
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-600 rounded-t-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4 flex-1 justify-end">
            <button 
              onClick={() => setSettingsOpen(true)}
              className="text-gray-500 hover:text-gray-900 transition-colors p-2 rounded-full hover:bg-gray-100 hidden md:block"
              title="API Settings"
            >
              <Settings size={20} />
            </button>
            <button
              onClick={toggleMenu}
              className="md:hidden flex flex-col justify-center items-end w-8 h-8 space-y-1.5 focus:outline-none group p-1"
              aria-label="Toggle menu"
            >
              <span className="w-6 h-[2px] bg-gray-600 rounded-full group-hover:bg-gray-900 transition-all duration-300" />
              <span className="w-4 h-[2px] bg-gray-600 rounded-full group-hover:bg-gray-900 group-hover:w-6 transition-all duration-300" />
              <span className="w-5 h-[2px] bg-gray-600 rounded-full group-hover:bg-gray-900 group-hover:w-6 transition-all duration-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gray-900/20 z-50 md:hidden backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-64 bg-white shadow-2xl z-50 flex flex-col md:hidden"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
                <span className="font-heading font-semibold text-lg">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="text-gray-500 hover:text-gray-900 p-1">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-4">
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200",
                          active 
                            ? "bg-blue-50 text-blue-600" 
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto p-6 lg:p-8">
        {children}
      </main>
      
      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
      />
    </div>
  );
}

