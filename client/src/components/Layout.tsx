import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { key: 'nav.home', href: '/' },
    { key: 'nav.about', href: '/about' },
    { key: 'nav.services', href: '/services' },
    { key: 'nav.contact', href: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 font-bold text-xl text-primary cursor-pointer">
              <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center rounded">
                TL
              </div>
              <span>TAM LOGISTI</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.key} href={item.href} className={`text-sm font-medium transition-colors hover:text-primary ${
                location === item.href ? 'text-primary font-bold' : 'text-muted-foreground'
              }`}>
                {t(item.key)}
              </Link>
            ))}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleLanguage}
              className="ml-2"
            >
              <Globe className="h-5 w-5" />
              <span className="sr-only">Toggle Language</span>
            </Button>
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleLanguage}
            >
              <Globe className="h-5 w-5" />
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={dir === 'rtl' ? 'right' : 'left'}>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link 
                      key={item.key} 
                      href={item.href}
                      className={`text-lg font-medium hover:text-primary ${
                        location === item.href ? 'text-primary font-bold' : 'text-muted-foreground'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 bg-white text-primary flex items-center justify-center rounded">
                TL
              </div>
              <span>TAM LOGISTI</span>
            </div>
            <p className="text-primary-foreground/80 max-w-xs">
              {t('about.desc')}
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">{t('nav.contact')}</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>{t('contact.address')}</li>
              <li>00201222233255</li>
              <li>TAMIMPORT@OUTLOOK.COM</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">{t('nav.services')}</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>{t('service.freight')}</li>
              <li>{t('service.customs')}</li>
              <li>{t('service.solutions')}</li>
            </ul>
          </div>
        </div>
        <div className="container mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>{t('footer.rights')}</p>
        </div>
      </footer>
    </div>
  );
}
