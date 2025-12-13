import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calculator, Box } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function CBMCalculator() {
  const { t } = useLanguage();
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const l = parseFloat(length) || 0;
    const w = parseFloat(width) || 0;
    const h = parseFloat(height) || 0;
    const q = parseFloat(quantity) || 1;

    // Convert cm to m: (L * W * H) / 1,000,000 * Q
    const cbm = ((l * w * h) / 1000000) * q;
    setResult(parseFloat(cbm.toFixed(4)));
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-accent" />
          {t('tools.calculator.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('tools.calc.length')}</label>
              <Input 
                type="number" 
                value={length} 
                onChange={(e) => setLength(e.target.value)}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('tools.calc.width')}</label>
              <Input 
                type="number" 
                value={width} 
                onChange={(e) => setWidth(e.target.value)}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('tools.calc.height')}</label>
              <Input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(e.target.value)}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('tools.calc.quantity')}</label>
              <Input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="1"
              />
            </div>
          </div>
          
          <Button onClick={calculate} className="w-full bg-accent hover:bg-accent/90 text-white">
            {t('tools.calc.calculate')}
          </Button>

          {result !== null && (
            <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/10 text-center">
              <div className="text-sm text-muted-foreground mb-1">
                {t('tools.calc.result')}
              </div>
              <div className="text-3xl font-bold text-primary flex items-center justify-center gap-2">
                <Box className="w-6 h-6" />
                {result} <span className="text-lg font-normal text-muted-foreground">{t('tools.calc.cbm')}</span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
