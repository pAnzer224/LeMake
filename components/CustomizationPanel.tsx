"use client";
import React, { useMemo, useState, useEffect, useRef } from "react";
import { Palette, Type, X, ChevronDown } from "lucide-react";
import { ResumeData } from "@/types/resume";

interface CustomizationPanelProps {
  data: ResumeData;
  onDataChange: (data: ResumeData) => void;
  className?: string;
}

const colorPresets = [
  { name: "Pink", color: "#EC4899" },
  { name: "Blue", color: "#3B82F6" },
  { name: "Purple", color: "#8B5CF6" },
  { name: "Emerald", color: "#10B981" },
  { name: "Orange", color: "#F97316" },
  { name: "Slate", color: "#64748B" },
];

const headerFontOptions = [
  {
    label: "CabinetGrotesk",
    value: "CabinetGrotesk, sans-serif",
    category: "Modern Sans-Serif",
  },
  {
    label: "Inter",
    value:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    category: "Modern Sans-Serif",
  },
  {
    label: "Montserrat",
    value: "Montserrat, Arial, sans-serif",
    category: "Modern Sans-Serif",
  },
  {
    label: "Poppins",
    value: "Poppins, Arial, sans-serif",
    category: "Modern Sans-Serif",
  },
  {
    label: "Raleway",
    value: "Raleway, Arial, sans-serif",
    category: "Modern Sans-Serif",
  },
  {
    label: "Source Sans 3",
    value:
      '"Source Sans 3", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    category: "Modern Sans-Serif",
  },
  {
    label: "Lato",
    value: 'Lato, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Modern Sans-Serif",
  },
  {
    label: "Oswald",
    value: "Oswald, Arial, sans-serif",
    category: "Bold Display",
  },
  {
    label: "Bebas Neue",
    value: '"Bebas Neue", Arial, sans-serif',
    category: "Bold Display",
  },
  {
    label: "Merriweather",
    value: "Merriweather, Georgia, serif",
    category: "Classic Serif",
  },
  {
    label: "Playfair Display",
    value: '"Playfair Display", Georgia, serif',
    category: "Classic Serif",
  },
  {
    label: "Crimson Text",
    value: '"Crimson Text", Georgia, serif',
    category: "Classic Serif",
  },
  {
    label: "Libre Baskerville",
    value: '"Libre Baskerville", Georgia, serif',
    category: "Classic Serif",
  },
  {
    label: "DM Serif Display",
    value: '"DM Serif Display", Georgia, serif',
    category: "Classic Serif",
  },
];

const secondaryFontOptions = [
  {
    label: "Satoshi",
    value:
      "Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    category: "Clean & Professional",
  },
  {
    label: "Inter",
    value:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    category: "Clean & Professional",
  },
  {
    label: "Source Sans 3",
    value:
      '"Source Sans 3", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Roboto",
    value: 'Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Open Sans",
    value: '"Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Lato",
    value: 'Lato, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Work Sans",
    value: '"Work Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Noto Sans",
    value:
      '"Noto Sans", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "IBM Plex Sans",
    value: '"IBM Plex Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Clean & Professional",
  },
  {
    label: "Nunito",
    value: 'Nunito, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Friendly & Modern",
  },
  {
    label: "Karla",
    value: 'Karla, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Friendly & Modern",
  },
  {
    label: "Rubik",
    value: 'Rubik, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Friendly & Modern",
  },
  {
    label: "PT Sans",
    value: '"PT Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Friendly & Modern",
  },
  {
    label: "Quicksand",
    value: 'Quicksand, "Helvetica Neue", Helvetica, Arial, sans-serif',
    category: "Friendly & Modern",
  },
];

// Reusable FontDropdown Component
interface FontDropdownProps {
  label: string;
  options: typeof headerFontOptions;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const FontDropdown: React.FC<FontDropdownProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Select a font",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedFont = options.find((f) => f.value === value);

  return (
    <div ref={dropdownRef}>
      <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
        <Type className="w-4 h-4" />
        {label}
      </label>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-white text-gray-900 font-medium cursor-pointer hover:border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-left flex items-center justify-between"
          style={{ fontFamily: value }}
        >
          <span className={selectedFont ? "" : "text-gray-400"}>
            {selectedFont?.label || placeholder}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-lg max-h-60 no-scrollbar overflow-y-auto">
            {options.map((font, idx, arr) => {
              const isNewCategory =
                idx === 0 || arr[idx - 1].category !== font.category;
              return (
                <React.Fragment key={font.value}>
                  {isNewCategory && (
                    <div className="px-4 py-2 text-xs font-bold text-gray-500 bg-gray-50 sticky top-0">
                      {font.category}
                    </div>
                  )}
                  <button
                    onClick={() => {
                      onChange(font.value);
                      setIsOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-pink-50 transition-colors text-gray-900"
                    style={{ fontFamily: font.value }}
                  >
                    {font.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  data,
  onDataChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const defaults = useMemo(
    () => ({
      fonts: {
        header: "CabinetGrotesk, sans-serif",
        secondary:
          "Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      },
      colors: { primary: "#EC4899", secondary: "#f472b6", accent: "#EC4899" },
    }),
    []
  );

  const customization = data.customization || defaults;

  const updateCustomization = (updates: any) => {
    onDataChange({
      ...data,
      customization: {
        fonts: customization.fonts || defaults.fonts,
        colors: customization.colors || defaults.colors,
        ...updates,
      },
    });
  };

  const updateColors = (updates: any) => {
    updateCustomization({
      colors: {
        ...(customization.colors || defaults.colors),
        ...updates,
      },
    });
  };

  const updateFonts = (updates: Partial<typeof customization.fonts>) => {
    updateCustomization({
      fonts: {
        ...(customization.fonts || defaults.fonts),
        ...updates,
      },
    });
  };

  const applyPreset = (preset: (typeof colorPresets)[0]) => {
    updateColors({
      primary: preset.color,
      secondary: preset.color,
      accent: preset.color,
    });
  };

  const Content = () => (
    <div className={`space-y-6 ${className || ""}`}>
      <div className="flex items-center gap-2">
        <Palette className="w-5 h-5 text-pink-600" />
        <h3 className="text-lg font-bold text-gray-900">
          Customize Appearance
        </h3>
      </div>

      {/* Fonts */}
      <div className="space-y-4 ">
        <FontDropdown
          label="Header Font"
          options={headerFontOptions}
          value={customization.fonts?.header || defaults.fonts.header}
          onChange={(value) => updateFonts({ header: value })}
          placeholder="Select header font"
        />

        <FontDropdown
          label="Secondary Font"
          options={secondaryFontOptions}
          value={customization.fonts?.secondary || defaults.fonts.secondary}
          onChange={(value) => updateFonts({ secondary: value })}
          placeholder="Select body font"
        />
      </div>

      {/* Colors */}
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Color Scheme
          </label>
          <div className="grid grid-cols-3 gap-3">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => applyPreset(preset)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  (customization.colors?.primary || defaults.colors.primary) ===
                  preset.color
                    ? "border-pink-300 bg-pink-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div
                  className="w-full h-12 rounded-lg mb-2"
                  style={{ backgroundColor: preset.color }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {preset.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Color
          </label>
          <div className="flex gap-3">
            <input
              type="color"
              value={customization.colors?.primary || defaults.colors.primary}
              onChange={(e) =>
                updateColors({
                  primary: e.target.value,
                  secondary: e.target.value,
                  accent: e.target.value,
                })
              }
              className="w-20 h-12 rounded-lg cursor-pointer"
            />
            <input
              type="text"
              value={customization.colors?.primary || defaults.colors.primary}
              onChange={(e) =>
                updateColors({
                  primary: e.target.value,
                  secondary: e.target.value,
                  accent: e.target.value,
                })
              }
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          onClick={() => {
            updateCustomization({
              fonts: { ...defaults.fonts },
              colors: { ...defaults.colors },
            });
          }}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg hover:border-pink-300 transition-colors text-gray-700 font-medium"
        >
          Reset to Default
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block">
        <Content />
      </div>

      {/* Mobile floating FAB */}
      <div className="md:hidden">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full bg-pink-300 text-pink-500 shadow-lg flex items-center justify-center hover:bg-pink-500 hover:text-white/80 transition-colors"
          >
            <Palette className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Mobile bottom sheet */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[9998] flex items-end md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white w-full rounded-t-2xl p-6 animate-slide-up max-h-[80vh] overflow-y-auto no-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Customize Appearance
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <Content />
          </div>
        </div>
      )}
    </>
  );
};
