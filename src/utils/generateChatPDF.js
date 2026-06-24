// import jsPDF from "jspdf";
// import { marked } from "marked";

// // convertir markdown → texto limpio
// const markdownToText = (markdown) => {
//   if (!markdown) return "";

//   const html = marked.parse(markdown);

//   const tmp = document.createElement("div");
//   tmp.innerHTML = html;

//   let text = tmp.textContent || tmp.innerText || "";

//   // limpiar saltos excesivos
//   text = text
//     .replace(/\n{3,}/g, "\n\n")
//     .replace(/\n\s*\n/g, "\n")
//     .trim();

//   return text;
// };

// // limpiar caracteres problemáticos para jsPDF
// const sanitizePdfText = (text) => {
//   return text
//     // emojis comunes
//     .replace(/📚/g, "[Libro]")
//     .replace(/✅/g, "[OK]")
//     .replace(/❌/g, "[X]")
//     .replace(/⚠️/g, "[!]")
//     .replace(/👉/g, "->")

//     // bullets unicode
//     .replace(/•/g, "-")

//     // eliminar emojis restantes
//     .replace(/[\u{1F300}-\u{1FAFF}]/gu, "")

//     // eliminar caracteres unicode problemáticos
//     .replace(/[^\x00-\x7FÀ-ÿ]/g, "");
// };

// export const generateChatPDF = (chat) => {
//   if (!chat?.mensajes?.length) return;

//   const doc = new jsPDF();

//   let y = 10;

//   const lineHeight = 5;
//   const spacing = 2;
//   const pageHeight = 280;

//   // mejorar espaciado
//   doc.setLineHeightFactor(1.4);

//   // título
//   doc.setFont("Helvetica", "bold");
//   doc.setFontSize(14);
//   doc.text("Conversación", 10, y);

//   y += 8;

//   chat.mensajes.forEach((m, index) => {
//     const isUser = m.emisor === "USER";

//     const prefix = isUser
//       ? "Usuario: "
//       : "Asistente: ";

//     // markdown → texto → sanitización
//     const cleanText = sanitizePdfText(
//       markdownToText(m.contenido || "")
//     );

//     const text = prefix + cleanText;

//     doc.setFont("Helvetica", isUser ? "bold" : "normal");
//     doc.setFontSize(10);

//     const lines = doc.splitTextToSize(text, 180);

//     // salto de página
//     if (y + lines.length * lineHeight > pageHeight) {
//       doc.addPage();
//       y = 10;
//     }

//     doc.text(lines, 10, y);

//     y += lines.length * lineHeight + spacing;

//     // separador
//     if (index < chat.mensajes.length - 1) {
//       doc.setDrawColor(220);
//       doc.line(10, y, 200, y);
//       y += 3;
//     }
//   });

//   doc.save("conversacion.pdf");
// };


import html2pdf from "html2pdf.js";

export const generateChatPDF = async (element) => {
  if (!element) return;

  // ir al inicio del scroll
  element.scrollTop = 0;

  const opt = {
    margin: 10,
    filename: "conversacion.pdf",
    image: {
      type: "jpeg",
      quality: 1,
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      scrollY: 0,
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
    pagebreak: {
      mode: ["css", "legacy"],
    },
  };

  await html2pdf()
    .set(opt)
    .from(element)
    .save();
};