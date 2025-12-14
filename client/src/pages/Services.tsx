import { useLanguage } from "@/contexts/LanguageContext";
import TradeRoutesMap from "@/components/TradeRoutesMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ship, FileCheck, Truck, Warehouse, Globe, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: 'freight',
      icon: Ship,
      image: '/images/service-freight-v2.jpg',
      titleKey: 'service.freight',
      descKey: 'service.freight.detail'
    },
    {
      id: 'customs',
      icon: FileCheck,
      image: '/images/service-customs-v2.jpg',
      titleKey: 'service.customs',
      descKey: 'service.customs.detail'
    },
    {
      id: 'warehousing',
      icon: Warehouse,
      image: '/images/service-warehousing-v2.jpg',
      titleKey: 'service.warehousing',
      descKey: 'service.warehousing.detail'
    },
    {
      id: 'importexport',
      icon: Globe,
      image: '/images/service-import-export-v2.jpg',
      titleKey: 'service.importexport',
      descKey: 'service.importexport.detail',
      hasMap: true
    },
    {
      id: 'solutions',
      icon: Truck,
      image: '/images/service-solutions-v2.jpg',
      titleKey: 'service.solutions',
      descKey: 'service.solutions.detail'
    }
  ];

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            {t('services.title')}
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('about.desc')}
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col md:flex-row gap-12 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video group">
                  <img 
                    src={service.image} 
                    alt={t(service.titleKey)} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
              
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <service.icon className="w-8 h-8" />
                </div>
                
                <h2 className="text-3xl font-bold text-primary">
                  {t(service.titleKey)}
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t(service.descKey)}
                </p>

                {/* Trade Routes Map for Import/Export Section */}
                {/* @ts-ignore */}
                {service.hasMap && (
                  <div className="mt-6 mb-6">
                    <h3 className="text-lg font-semibold mb-3 text-primary">Global Trade Network</h3>
                    <TradeRoutesMap />
                  </div>
                )}
                
                <Link href="/contact" className="flex items-center gap-2 text-accent font-semibold group cursor-pointer hover:text-accent/80 transition-colors">
                  <span>{t('common.learn_more') || 'Learn more'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
