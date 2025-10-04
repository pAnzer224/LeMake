"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Palette } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const templates = [
  {
    value: "template1",
    label: "Template 1 - Creative/Modern",
    description: "Blue design with sidebar layout, perfect for creative professionals",
    color: "#EC4899",
  },
  {
    value: "template2", 
    label: "Template 2 - Professional/Corporate",
    description: "Beige background with two-column layout, ideal for corporate roles",
    color: "#d97706",
  },
  {
    value: "template3",
    label: "Template 3 - Minimal/Neutral", 
    description: "Clean gray and white design, great for minimal and professional look",
    color: "#6b7280",
  },
]

interface TemplateSelectorProps {
  selectedTemplate: string
  onTemplateChange: (template: string) => void
}

export function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium flex items-center gap-2" style={{ fontFamily: 'CabinetGrotesk, sans-serif' }}>
        <Palette className="w-4 h-4 text-primary" />
        Choose Template
      </label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-white/80 backdrop-blur-sm border-border hover:border-primary/50"
          >
            {selectedTemplate
              ? templates.find((template) => template.value === selectedTemplate)?.label
              : "Select template..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 bg-white/95 backdrop-blur-sm border-border">
          <Command>
            <CommandInput placeholder="Search templates..." className="h-9" />
            <CommandList>
              <CommandEmpty>No template found.</CommandEmpty>
              <CommandGroup>
                {templates.map((template) => (
                  <CommandItem
                    key={template.value}
                    value={template.value}
                    onSelect={(currentValue) => {
                      onTemplateChange(currentValue === selectedTemplate ? "" : currentValue)
                      setOpen(false)
                    }}
                    className="flex items-start gap-3 p-3"
                  >
                    <div 
                      className="w-4 h-4 rounded-full border-2 border-white shadow-sm mt-0.5"
                      style={{ backgroundColor: template.color }}
                    />
                    <div className="flex-1">
                      <div className="font-medium">{template.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {template.description}
                      </div>
                    </div>
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        selectedTemplate === template.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}
