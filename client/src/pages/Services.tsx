import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ship, FileCheck, Truck, Building2 } from "lucide-react";

export default function Services() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-secondary/30 py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 text-primary">
            {t('services.title')}
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img 
                src="/images/service-freight.jpg" 
                alt="Freight Services" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                <Ship className="w-6 h-6" />
              </div>
              <CardTitle>{t('service.freight')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('service.freight.desc')}
              </p>
            </CardContent>
          </Card>

          {/* Service 2 */}
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img 
                src="/images/service-customs.jpg" 
                alt="Customs Clearance" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                <FileCheck className="w-6 h-6" />
              </div>
              <CardTitle>{t('service.customs')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('service.customs.desc')}
              </p>
            </CardContent>
          </Card>

          {/* Service 3 */}
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            <div className="h-48 bg-primary/5 flex items-center justify-center">
              <Building2 className="w-20 h-20 text-primary/20" />
            </div>
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                <Truck className="w-6 h-6" />
              </div>
              <CardTitle>{t('service.solutions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {t('service.solutions.desc')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
