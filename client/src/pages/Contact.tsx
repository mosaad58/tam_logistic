import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Truck, Globe } from "lucide-react";
import { MapView } from "@/components/Map";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4 text-primary">
            {t('contact.title')}
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <p className="text-muted-foreground mb-8 text-lg">
              Get in touch with us for any inquiries about our logistics services.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">{t('contact.address')}</h3>
                  <p className="text-muted-foreground text-lg">X86F+H28, Maadi as Sarayat Al Gharbeyah, Maadi, Cairo Governorate 4064123, Egypt</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">{t('contact.phone')}</h3>
                  <p className="text-muted-foreground text-lg" dir="ltr">00201222233255</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">{t('contact.email')}</h3>
                  <p className="text-muted-foreground text-lg">TAMIMPORT@OUTLOOK.COM</p>
                </div>
              </div>
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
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
                  <Textarea placeholder={t('contact.form.message')} className="min-h-[150px]" />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-lg py-6">
                  {t('contact.form.submit')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Map Section - Only on Contact Page */}
        <div className="h-[500px] w-full rounded-xl overflow-hidden shadow-lg border border-border">
          <MapView 
            className="w-full h-full"
            onMapReady={(map: google.maps.Map) => {
              const location = { lat: 29.9614158, lng: 31.3225845 };
              map.setCenter(location);
              map.setZoom(17);
              new google.maps.Marker({
                position: location,
                map: map,
                title: "TAM NEW PROJECT"
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
