import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Ship, Plane, FileCheck, Globe, Truck, Building2 } from "lucide-react";
import { MapView } from "@/components/Map";

export default function Home() {
  const { t, dir } = useLanguage();

  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-logistics.jpg" 
            alt="Logistics Port" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>
        
        <div className="container relative z-10 text-white">
          <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              {t('hero.subtitle')}
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white border-none text-lg px-8">
              {t('hero.cta')}
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/about-global.jpg" 
                alt="Global Network" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-6 text-primary border-b-4 border-accent inline-block pb-2">
              {t('about.title')}
            </h2>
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
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-primary">
              {t('services.title')}
            </h2>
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-primary">
                {t('contact.title')}
              </h2>
              <p className="text-muted-foreground mb-8">
                Get in touch with us for any inquiries about our logistics services.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.address')}</h3>
                    <p className="text-muted-foreground">Cairo, Egypt</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.phone')}</h3>
                    <p className="text-muted-foreground" dir="ltr">00201222233255</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{t('contact.email')}</h3>
                    <p className="text-muted-foreground">TAMIMPORT@OUTLOOK.COM</p>
                  </div>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t('contact.form.name')}</label>
                      <Input placeholder={t('contact.form.name')} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t('contact.form.email')}</label>
                      <Input placeholder={t('contact.form.email')} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('contact.form.message')}</label>
                    <Textarea placeholder={t('contact.form.message')} className="min-h-[120px]" />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    {t('contact.form.submit')}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-secondary/20">
        <MapView 
          className="w-full h-full"
          onMapReady={(map: google.maps.Map) => {
            // Initialize map centered on Cairo
            map.setCenter({ lat: 30.0444, lng: 31.2357 });
            map.setZoom(12);
            
            // Add marker for Cairo location
            new google.maps.Marker({
              position: { lat: 30.0444, lng: 31.2357 },
              map: map,
              title: "TAM LOGISTIC LLC"
            });
          }}
        />
      </section>
    </div>
  );
}
