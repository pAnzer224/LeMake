"use client";

import * as React from "react";
import { Check, ChevronDown, X } from "lucide-react";

const templates = [
  {
    value: "template1",
    label: "Template 1",
    description: "Creative/Modern",
    color: "#EC4899",
  },
  {
    value: "template2",
    label: "Template 2",
    description: "Professional/Corporate",
    color: "#d97706",
  },
  {
    value: "template3",
    label: "Template 3",
    description: "Minimal/Neutral",
    color: "#6b7280",
  },
];

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
}

export function TemplateSelector({
  selectedTemplate,
  onTemplateChange,
}: TemplateSelectorProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const selectedTemplateData = templates.find(
    (t) => t.value === selectedTemplate
  );

  const handleSelect = (value: string) => {
    onTemplateChange(value);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile View (< 768px) */}
      <div className="md:hidden space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Choose Template</h2>
        <button
          onClick={() => setIsOpen(true)}
          className="w-full p-4 rounded-xl border-2 border-gray-200 hover:border-pink-300 transition-all flex items-center justify-between bg-white"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg"
              style={{
                background:
                  selectedTemplate === "template1"
                    ? "linear-gradient(to bottom right, #DBEAFE, #BFDBFE)"
                    : selectedTemplate === "template2"
                    ? "linear-gradient(to bottom right, #FEF3C7, #FDE68A)"
                    : "linear-gradient(to bottom right, #F3F4F6, #E5E7EB)",
              }}
            />
            <div className="text-left">
              <div className="font-semibold text-gray-900">
                {selectedTemplateData?.label}
              </div>
              <div className="text-xs text-gray-500">
                {selectedTemplateData?.description}
              </div>
            </div>
          </div>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Desktop View (>= 768px) */}
      <div className="hidden md:block space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Choose Template</h2>
        <div className="space-y-3">
          {templates.map((template) => (
            <button
              key={template.value}
              onClick={() => onTemplateChange(template.value)}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                selectedTemplate === template.value
                  ? "border-pink-500 bg-pink-50"
                  : "border-gray-200 hover:border-pink-300"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900">
                  {template.label}
                </span>
                {selectedTemplate === template.value && (
                  <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <div
                className={`h-32 rounded-lg ${
                  template.value === "template1"
                    ? "bg-gradient-to-br from-blue-100 to-blue-200"
                    : template.value === "template2"
                    ? "bg-gradient-to-br from-amber-100 to-amber-200"
                    : "bg-gradient-to-br from-gray-100 to-gray-200"
                } flex items-center justify-center`}
              >
                <span className="text-xs text-gray-600">
                  {template.description}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white w-full rounded-t-2xl p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">
                Select Template
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {templates.map((template) => (
                <button
                  key={template.value}
                  onClick={() => handleSelect(template.value)}
                  className={`flex-shrink-0 w-40 p-3 rounded-xl border-2 transition-all ${
                    selectedTemplate === template.value
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">
                      {template.label}
                    </span>
                    {selectedTemplate === template.value && (
                      <div className="w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div
                    className={`h-24 rounded-lg ${
                      template.value === "template1"
                        ? "bg-gradient-to-br from-blue-100 to-blue-200"
                        : template.value === "template2"
                        ? "bg-gradient-to-br from-amber-100 to-amber-200"
                        : "bg-gradient-to-br from-gray-100 to-gray-200"
                    } flex items-center justify-center mb-2`}
                  />
                  <span className="text-xs text-gray-600 block">
                    {template.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
