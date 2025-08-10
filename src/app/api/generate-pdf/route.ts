import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function POST(req: NextRequest) {
  const data = await req.json();
  const template = data.template || 'Basic';

  // Template-specific styles
  const getTemplateStyles = (templateName: string) => {
    switch (templateName) {
      case 'Modern':
        return `
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
                    .container { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
                    h1 { color: #3b82f6; font-size: 2.5rem; margin-bottom: 0.5rem; }
                    h2 { color: #6366f1; margin-top: 2rem; border-bottom: 2px solid #3b82f6; padding-bottom: 0.5rem; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #6b7280; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #dbeafe; color: #1e40af; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Creative':
        return `
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
                    .container { background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 15px 35px rgba(0,0,0,0.1); }
                    h1 { color: #ec4899; font-size: 2.5rem; margin-bottom: 0.5rem; text-align: center; }
                    h2 { color: #8b5cf6; margin-top: 2rem; border-bottom: 2px solid #ec4899; padding-bottom: 0.5rem; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; text-align: center; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #6b7280; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #fce7f3; color: #be185d; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Minimal':
        return `
                    body { font-family: 'Courier New', monospace; padding: 2rem; background: white; }
                    .container { padding: 2rem; }
                    h1 { color: #1f2937; font-size: 2rem; margin-bottom: 0.5rem; font-weight: bold; }
                    h2 { color: #374151; margin-top: 2rem; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 1px; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; font-size: 0.9rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #6b7280; font-size: 0.8rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #f3f4f6; color: #374151; padding: 0.25rem 0.75rem; border-radius: 3px; font-size: 0.8rem; }
                `;
      case 'Executive':
        return `
                    body { font-family: 'Times New Roman', serif; padding: 2rem; background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%); }
                    .container { background: white; padding: 2.5rem; border-radius: 8px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); border: 2px solid #fbbf24; }
                    h1 { color: #92400e; font-size: 2.8rem; margin-bottom: 0.5rem; font-weight: bold; }
                    h2 { color: #92400e; margin-top: 2rem; border-bottom: 2px solid #fbbf24; padding-bottom: 0.5rem; font-weight: bold; }
                    .contact-info { color: #92400e; margin-bottom: 1.5rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #92400e; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #fef3c7; color: #92400e; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Tech Savvy':
        return `
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
                    .container { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 12px 25px rgba(0,0,0,0.1); }
                    h1 { color: #065f46; font-size: 2.5rem; margin-bottom: 0.5rem; }
                    h2 { color: #047857; margin-top: 2rem; border-bottom: 2px solid #10b981; padding-bottom: 0.5rem; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #065f46; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Academic':
        return `
                    body { font-family: 'Times New Roman', serif; padding: 2rem; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); }
                    .container { background: white; padding: 2.5rem; border-radius: 8px; box-shadow: 0 15px 30px rgba(0,0,0,0.1); }
                    h1 { color: #3730a3; font-size: 2.8rem; margin-bottom: 0.5rem; text-align: center; font-weight: bold; }
                    h2 { color: #3730a3; margin-top: 2rem; border-bottom: 2px solid #6366f1; padding-bottom: 0.5rem; font-weight: bold; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; text-align: center; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #3730a3; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #e0e7ff; color: #3730a3; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Startup':
        return `
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 2rem; background: linear-gradient(135deg, #f97316 0%, #dc2626 100%); }
                    .container { background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 15px 35px rgba(0,0,0,0.1); }
                    h1 { color: #ea580c; font-size: 2.5rem; margin-bottom: 0.5rem; }
                    h2 { color: #dc2626; margin-top: 2rem; border-bottom: 2px solid #f97316; padding-bottom: 0.5rem; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #ea580c; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #fed7aa; color: #ea580c; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      case 'Elegant':
        return `
                    body { font-family: 'Georgia', serif; padding: 2rem; background: linear-gradient(135deg, #fda4af 0%, #ec4899 100%); }
                    .container { background: white; padding: 2.5rem; border-radius: 8px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
                    h1 { color: #be185d; font-size: 2.8rem; margin-bottom: 0.5rem; text-align: center; font-weight: bold; }
                    h2 { color: #be185d; margin-top: 2rem; border-bottom: 2px solid #fda4af; padding-bottom: 0.5rem; font-weight: bold; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; text-align: center; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #be185d; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #fce7f3; color: #be185d; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
      default: // Basic
        return `
                    body { font-family: Arial, sans-serif; padding: 2rem; }
                    .container { padding: 2rem; }
                    h1 { color: #3b82f6; font-size: 2.5rem; margin-bottom: 0.5rem; }
                    h2 { color: #6366f1; margin-top: 2rem; border-bottom: 1px solid #3b82f6; padding-bottom: 0.5rem; }
                    .contact-info { color: #6b7280; margin-bottom: 1.5rem; }
                    .section { margin-bottom: 1.5rem; }
                    .experience-item { margin-bottom: 1rem; }
                    .company { font-weight: bold; color: #1f2937; }
                    .date { color: #6b7280; font-size: 0.9rem; }
                    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
                    .skill-tag { background: #dbeafe; color: #1e40af; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem; }
                `;
    }
  };

  // Build HTML for the resume
  const html = `
    <html>
      <head>
        <style>
          ${getTemplateStyles(template)}
        </style>
      </head>
      <body>
        <div class="container">
          <h1>${data.personalInfo.name || 'Your Name'}</h1>
          <div class="contact-info">
            <div>${data.personalInfo.email || ''} | ${data.personalInfo.phone || ''} | ${data.personalInfo.location || ''}</div>
          </div>
          
          ${data.personalInfo.summary ? `
          <div class="section">
            <h2>Professional Summary</h2>
            <div>${data.personalInfo.summary}</div>
          </div>
          ` : ''}
          
          ${(data.experience || []).length > 0 ? `
          <div class="section">
            <h2>Experience</h2>
            ${(data.experience || []).map((exp: any) => `
              <div class="experience-item">
                <div><span class="company">${exp.position}</span> at <span class="company">${exp.company}</span></div>
                <div class="date">${exp.startDate} - ${exp.endDate}</div>
                <div>${exp.description}</div>
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          ${(data.education || []).length > 0 ? `
          <div class="section">
            <h2>Education</h2>
            ${(data.education || []).map((edu: any) => `
              <div class="experience-item">
                <div><span class="company">${edu.degree}</span> in <span class="company">${edu.field}</span></div>
                <div class="date">${edu.school} (${edu.startDate} - ${edu.endDate})</div>
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          ${(data.skills || []).length > 0 ? `
          <div class="section">
            <h2>Skills</h2>
            <div class="skills">
              ${(data.skills || []).map((skill: string) => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
          </div>
          ` : ''}
          
          ${(data.projects || []).length > 0 ? `
          <div class="section">
            <h2>Projects</h2>
            ${(data.projects || []).map((project: any) => `
              <div class="experience-item">
                <div><span class="company">${project.title}</span></div>
                <div>${project.description}</div>
                ${project.link ? `<div class="date">Link: ${project.link}</div>` : ''}
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          ${(data.achievements || []).length > 0 ? `
          <div class="section">
            <h2>Achievements</h2>
            ${(data.achievements || []).map((achievement: any) => `
              <div class="experience-item">
                <div><span class="company">${achievement.title}</span></div>
                <div>${achievement.description}</div>
              </div>
            `).join('')}
          </div>
          ` : ''}
          
          ${(data.certificates || []).length > 0 ? `
          <div class="section">
            <h2>Certificates</h2>
            ${(data.certificates || []).map((certificate: any) => `
              <div class="experience-item">
                <div><span class="company">${certificate.title}</span></div>
                <div class="date">Issued by ${certificate.issuer} on ${certificate.date}</div>
              </div>
            `).join('')}
          </div>
          ` : ''}
        </div>
      </body>
    </html>
  `;

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=resume.pdf',
    },
  });
}