import { useLanguage } from "@/contexts/LanguageContext";
import { Globe, FileCheck } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/about-global-v2.jpg" 
                alt="Global Network" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h1 className="text-4xl font-bold mb-6 text-primary border-b-4 border-accent inline-block pb-2">
              {t('about.title')}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t('about.desc')}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                <Globe className="w-8 h-8 text-accent" />
                <span className="font-semibold">Global Reach</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                <FileCheck className="w-8 h-8 text-accent" />
                <span className="font-semibold">Licensed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
