import React from 'react';
import { ResumeData } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette, Type } from 'lucide-react';

interface CustomizationPanelProps {
  data: ResumeData;
  onDataChange: (data: ResumeData) => void;
  className?: string;
}

const availableFonts = [
  { value: 'CabinetGrotesk', label: 'CabinetGrotesk (Headers)' },
  { value: 'Satoshi', label: 'Satoshi (Body)' },
];

const presetColorSchemes = [
  {
    name: 'Vibrant Pink',
    primary: '#EC4899',
    secondary: '#f472b6',
    accent: '#fbbf24',
  },
  {
    name: 'Professional Blue',
    primary: '#1e40af',
    secondary: '#64748b',
    accent: '#3b82f6',
  },
  {
    name: 'Corporate Green',
    primary: '#059669',
    secondary: '#6b7280',
    accent: '#10b981',
  },
  {
    name: 'Modern Purple',
    primary: '#7c3aed',
    secondary: '#6b7280',
    accent: '#8b5cf6',
  },
  {
    name: 'Elegant Red',
    primary: '#dc2626',
    secondary: '#6b7280',
    accent: '#ef4444',
  },
  {
    name: 'Warm Orange',
    primary: '#ea580c',
    secondary: '#6b7280',
    accent: '#f97316',
  },
];

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  data,
  onDataChange,
  className,
}) => {
  const customization = data.customization || {
    fonts: { header: 'Inter', secondary: 'Roboto' },
    colors: { primary: '#1e40af', secondary: '#64748b', accent: '#3b82f6' },
  };

  const updateCustomization = (updates: Partial<ResumeData['customization']>) => {
    onDataChange({
      ...data,
      customization: {
        ...customization,
        ...updates,
      },
    });
  };

  const updateFonts = (updates: Partial<ResumeData['customization']['fonts']>) => {
    updateCustomization({
      fonts: {
        ...customization.fonts,
        ...updates,
      },
    });
  };

  const updateColors = (updates: Partial<ResumeData['customization']['colors']>) => {
    updateCustomization({
      colors: {
        ...customization.colors,
        ...updates,
      },
    });
  };

  const applyPreset = (preset: typeof presetColorSchemes[0]) => {
    updateColors({
      primary: preset.primary,
      secondary: preset.secondary,
      accent: preset.accent,
    });
  };

  return (
    <div className={`space-y-4 sm:space-y-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        <h3 className="text-base sm:text-lg font-semibold" style={{ fontFamily: 'CabinetGrotesk, sans-serif' }}>Customize Appearance</h3>
      </div>

      {/* Font Selection */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-gray-600" />
          <Label className="text-sm font-medium">Typography</Label>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="header-font" className="text-xs text-muted-foreground">
              Header Font
            </Label>
            <Select
              value="CabinetGrotesk"
              disabled
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="CabinetGrotesk (Fixed)" />
              </SelectTrigger>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">CabinetGrotesk is used for all headers</p>
          </div>
          
          <div>
            <Label htmlFor="secondary-font" className="text-xs text-muted-foreground">
              Body Font
            </Label>
            <Select
              value="Satoshi"
              disabled
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Satoshi (Fixed)" />
              </SelectTrigger>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">Satoshi is used for all body text</p>
          </div>
        </div>
      </div>

      {/* Color Presets */}
      <div className="space-y-4">
        <Label className="text-sm font-medium">Color Presets</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {presetColorSchemes.map((preset) => (
            <Button
              key={preset.name}
              variant="outline"
              size="sm"
              onClick={() => applyPreset(preset)}
              className="flex items-center gap-2 h-auto p-2 text-xs"
            >
              <div className="flex gap-1">
                <div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border"
                  style={{ backgroundColor: preset.primary }}
                />
                <div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border"
                  style={{ backgroundColor: preset.secondary }}
                />
                <div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border"
                  style={{ backgroundColor: preset.accent }}
                />
              </div>
              <span className="text-xs truncate">{preset.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="space-y-4">
        <Label className="text-sm font-medium">Custom Colors</Label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="primary-color" className="text-xs text-muted-foreground">
              Primary
            </Label>
            <div className="flex gap-2">
              <Input
                id="primary-color"
                type="color"
                value={customization.colors.primary}
                onChange={(e) => updateColors({ primary: e.target.value })}
                className="w-10 h-8 sm:w-12 sm:h-10 p-1 border rounded"
              />
              <Input
                type="text"
                value={customization.colors.primary}
                onChange={(e) => updateColors({ primary: e.target.value })}
                placeholder="#1e40af"
                className="flex-1 text-xs"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="secondary-color" className="text-xs text-gray-600">
              Secondary
            </Label>
            <div className="flex gap-2">
              <Input
                id="secondary-color"
                type="color"
                value={customization.colors.secondary}
                onChange={(e) => updateColors({ secondary: e.target.value })}
                className="w-12 h-10 p-1 border rounded"
              />
              <Input
                type="text"
                value={customization.colors.secondary}
                onChange={(e) => updateColors({ secondary: e.target.value })}
                placeholder="#64748b"
                className="flex-1 text-xs"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="accent-color" className="text-xs text-gray-600">
              Accent
            </Label>
            <div className="flex gap-2">
              <Input
                id="accent-color"
                type="color"
                value={customization.colors.accent}
                onChange={(e) => updateColors({ accent: e.target.value })}
                className="w-12 h-10 p-1 border rounded"
              />
              <Input
                type="text"
                value={customization.colors.accent}
                onChange={(e) => updateColors({ accent: e.target.value })}
                placeholder="#3b82f6"
                className="flex-1 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          updateCustomization({
            fonts: { header: 'Inter', secondary: 'Roboto' },
            colors: { primary: '#1e40af', secondary: '#64748b', accent: '#3b82f6' },
          });
        }}
        className="w-full"
      >
        Reset to Default
      </Button>
    </div>
  );
};
