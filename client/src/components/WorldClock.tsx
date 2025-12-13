import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CITIES = [
  { name: 'Cairo', timezone: 'Africa/Cairo' },
  { name: 'Dubai', timezone: 'Asia/Dubai' },
  { name: 'Muscat', timezone: 'Asia/Muscat' },
  { name: 'London', timezone: 'Europe/London' },
  { name: 'New York', timezone: 'America/New_York' },
  { name: 'Shanghai', timezone: 'Asia/Shanghai' },
];

export function WorldClock() {
  const { t } = useLanguage();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-accent" />
          {t('tools.clock.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {CITIES.map((city) => (
            <div key={city.name} className="text-center p-3 bg-secondary/50 rounded-lg">
              <div className="text-sm font-medium text-muted-foreground mb-1">
                {city.name}
              </div>
              <div className="text-lg font-bold text-primary font-mono">
                {time.toLocaleTimeString('en-US', {
                  timeZone: city.timezone,
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
