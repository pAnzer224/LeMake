import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

export const exportToPDF = async (elementId: string, filename: string = 'resume.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    // Hide scrollbars and ensure full content is visible
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    // Get the full content dimensions
    const elementRect = element.getBoundingClientRect();
    const fullWidth = element.scrollWidth;
    const fullHeight = element.scrollHeight;

    const canvas = await html2canvas(element, {
      scale: 3, // Higher scale for better quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: fullWidth,
      height: fullHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: fullWidth,
      windowHeight: fullHeight,
    });

    // Restore original overflow
    document.body.style.overflow = originalOverflow;

    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Calculate dimensions to fit the page
    const pageWidth = 210;
    const pageHeight = 297;
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * pageWidth) / canvas.width;
    
    let position = 0;
    let remainingHeight = imgHeight;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    remainingHeight -= pageHeight;

    // Add additional pages if needed
    while (remainingHeight > 0) {
      pdf.addPage();
      position = position - pageHeight;
      const currentPageHeight = Math.min(remainingHeight + pageHeight, pageHeight);
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      remainingHeight -= pageHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};

export const exportToImage = async (elementId: string, filename: string = 'resume.png') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    // Hide scrollbars and ensure full content is visible
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    // Get the full content dimensions
    const fullWidth = element.scrollWidth;
    const fullHeight = element.scrollHeight;

    const canvas = await html2canvas(element, {
      scale: 3, // Higher scale for better quality
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: fullWidth,
      height: fullHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: fullWidth,
      windowHeight: fullHeight,
    });

    // Restore original overflow
    document.body.style.overflow = originalOverflow;

    canvas.toBlob((blob) => {
      if (blob) {
        saveAs(blob, filename);
      }
    }, 'image/png', 1.0);
  } catch (error) {
    console.error('Error generating image:', error);
  }
};

export const exportToDocx = async (resumeData: any, filename: string = 'resume.docx') => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Header
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.personalInfo.fullName.toUpperCase(),
                bold: true,
                size: 32,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.personalInfo.title,
                size: 20,
              }),
            ],
          }),
          new Paragraph({ text: "" }),

          // Contact Info
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: "CONTACT INFORMATION",
                bold: true,
                size: 18,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Phone: ${resumeData.contact.phone}`,
                size: 16,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Email: ${resumeData.contact.email}`,
                size: 16,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Address: ${resumeData.contact.address}`,
                size: 16,
              }),
            ],
          }),
          new Paragraph({ text: "" }),

          // About
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: "ABOUT",
                bold: true,
                size: 18,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.about,
                size: 16,
              }),
            ],
          }),
          new Paragraph({ text: "" }),

          // Skills
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: "SKILLS",
                bold: true,
                size: 18,
              }),
            ],
          }),
          ...resumeData.skills.map((skill: any) =>
            new Paragraph({
              children: [
                new TextRun({
                  text: `• ${skill.name}`,
                  size: 16,
                }),
              ],
            })
          ),
          new Paragraph({ text: "" }),

          // Work Experience
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: "WORK EXPERIENCE",
                bold: true,
                size: 18,
              }),
            ],
          }),
          ...resumeData.workExperience.flatMap((exp: any) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: exp.position,
                  bold: true,
                  size: 16,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${exp.company} | ${exp.startDate} - ${exp.endDate}`,
                  size: 14,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: exp.description,
                  size: 16,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
          ]),

          // Education
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({
                text: "EDUCATION",
                bold: true,
                size: 18,
              }),
            ],
          }),
          ...resumeData.education.flatMap((edu: any) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: `${edu.degree} - ${edu.field}`,
                  bold: true,
                  size: 16,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${edu.institution} | ${edu.startDate} - ${edu.endDate}`,
                  size: 14,
                }),
              ],
            }),
            ...(edu.description ? [
              new Paragraph({
                children: [
                  new TextRun({
                    text: edu.description,
                    size: 16,
                  }),
                ],
              })
            ] : []),
            new Paragraph({ text: "" }),
          ]),
        ],
      },
    ],
  });

  try {
    const buffer = await Packer.toBuffer(doc);
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    saveAs(blob, filename);
  } catch (error) {
    console.error('Error generating DOCX:', error);
  }
};
