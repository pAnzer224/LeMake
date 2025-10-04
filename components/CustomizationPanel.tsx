"use client";
import React, { useState } from "react";
import { Palette, Type, X } from "lucide-react";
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

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  data,
  onDataChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const customization = data.customization || {
    fonts: { header: "CabinetGrotesk", secondary: "Satoshi" },
    colors: { primary: "#EC4899", secondary: "#f472b6", accent: "#EC4899" },
  };

  const updateCustomization = (updates: any) => {
    onDataChange({
      ...data,
      customization: {
        fonts: customization.fonts,
        colors: customization.colors,
        ...updates,
      },
    });
  };

  const updateColors = (updates: any) => {
    updateCustomization({
      colors: {
        ...customization.colors,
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

      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <Type className="w-4 h-4" />
            Font Family
          </label>
          <select
            value="CabinetGrotesk"
            disabled
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
          >
            <option>CabinetGrotesk (Fixed)</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            CabinetGrotesk and Satoshi fonts are fixed for optimal design
          </p>
        </div>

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
                  customization.colors.primary === preset.color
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
              value={customization.colors.primary}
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
              value={customization.colors.primary}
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
              fonts: { header: "CabinetGrotesk", secondary: "Satoshi" },
              colors: {
                primary: "#EC4899",
                secondary: "#f472b6",
                accent: "#EC4899",
              },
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
            className="bg-white w-full rounded-t-2xl p-6 animate-slide-up max-h-[80vh] overflow-y-auto"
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
