# LeMake: Resume Builder

A modern, mobile-first Next.js application for creating professional resumes with three customizable templates. Built with a beautiful pink theme and custom typography, users can input their information, choose from three different template designs, and export their resume in multiple formats.

## Features

- **Three Professional Templates:**
  - Template 1: Creative/Modern (Blue design with sidebar layout)
  - Template 2: Professional/Corporate (Beige background with two-column layout)
  - Template 3: Minimal/Neutral (Clean gray and white design)

- **Editable Resume Builder:**
  - Personal information with profile picture upload
  - Contact details
  - About section
  - Work experience (multiple entries)
  - Education (multiple entries)
  - Skills management
  - References

- **Export Options:**
  - High-quality PDF export (full-screen, 3x scale)
  - High-quality Image (PNG) export (full-screen, 3x scale)
  - DOCX export

- **Customization Features:**
  - Font selection for headers and body text
  - Color scheme customization
  - 12 professional fonts available
  - 6 preset color schemes
  - Custom color picker

- **Modern UI:**
  - Built with Next.js 14
  - Uses shadcn/ui components
  - Mobile-first responsive design
  - Tailwind CSS styling
  - Custom CabinetGrotesk and Satoshi fonts
  - Professional pink color scheme

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resume-template-maker
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Edit Resume**: Fill in your personal information, work experience, education, and skills using the form tabs.

2. **Choose Template**: Select from Template 1 (Creative), Template 2 (Professional), or Template 3 (Minimal).

3. **Customize**: Use the "Customize" tab to:
   - Choose fonts for headers and body text
   - Select color schemes or create custom colors
   - Apply preset color combinations

4. **Preview**: Switch to the "Preview & Export" tab to see how your resume looks.

5. **Export**: Use the export buttons to download your resume as high-quality PDF, image, or DOCX file.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main application page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── templates/           # Resume template components
│   │   ├── Template1.tsx    # Creative/Modern template
│   │   ├── Template2.tsx    # Professional/Corporate template
│   │   └── Template3.tsx    # Minimal/Neutral template
│   ├── ResumeEditor.tsx     # Main editor form component
│   └── ProfilePictureUpload.tsx # Profile picture upload component
├── lib/
│   ├── utils.ts             # Utility functions
│   └── export-utils.ts      # Export functionality (PDF, DOCX, Image)
├── types/
│   └── resume.ts            # TypeScript type definitions
└── package.json
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Radix UI** - Accessible component primitives
- **html2canvas** - HTML to canvas conversion
- **jsPDF** - PDF generation
- **docx** - Word document generation
- **file-saver** - File download functionality

## Template Designs

### Template 1 - Creative/Modern
- Dark blue sidebar with contact info and skills
- Clean white main content area
- Profile picture support
- Modern typography and spacing

### Template 2 - Professional/Corporate
- Beige background with professional color scheme
- Two-column layout
- Section headers with colored backgrounds
- Centered profile picture

### Template 3 - Minimal/Neutral
- Alternating gray and white sections
- Single-column layout with horizontal dividers
- Clean, minimal design
- Professional typography

## Profile Picture Upload

The application includes a comprehensive profile picture upload feature:
- Drag and drop support
- Click to upload
- Image preview
- Remove/change functionality
- Supports PNG, JPG, GIF formats up to 10MB
- Full-width responsive design

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
