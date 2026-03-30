import jsPDF from "jspdf";
import Logo from "../assets/logo.png";

const FONT_FAMILY = "helvetica";

export function generateBookingReceiptPdf({
  sessionId,
  personalInfo = {},
  listing = {},
  pricing = {},
  checkIn,
  checkOut,
  guests,
}) {
  try {
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 40;

    // Colors
    const brand = { r: 0, g: 153, b: 164 };
    const bgSoft = { r: 249, g: 250, b: 251 };
    const borderLight = { r: 226, g: 232, b: 240 };
    const textMain = { r: 15, g: 23, b: 42 };
    const textMuted = { r: 107, g: 114, b: 128 };

    const fullName =
      `${personalInfo.firstName || ""} ${personalInfo.lastName || ""}`
        .trim()
        .trim() || "-";

    const formatDate = (d) => {
      if (!d) return "-";
      if (d instanceof Date) return d.toLocaleDateString();
      return String(d);
    };

    // Background
    doc.setFillColor(bgSoft.r, bgSoft.g, bgSoft.b);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    let y = margin;

    // -----------------------------
    // LOGO
    // -----------------------------
    try {
      const logoWidth = 110;
      const logoHeight = 28;
      const logoX = (pageWidth - logoWidth) / 2;
      doc.addImage(Logo, "PNG", logoX, y, logoWidth, logoHeight, "", "FAST");
      y += logoHeight + 26;
    } catch {
      y += 26;
    }

    // -----------------------------
    // HEADER CARD
    // -----------------------------
    const headerCardWidth = pageWidth - margin * 2;
    const headerCardHeight = 96;
    const headerRadius = 18;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(borderLight.r, borderLight.g, borderLight.b);
    doc.roundedRect(
      margin,
      y,
      headerCardWidth,
      headerCardHeight,
      headerRadius,
      headerRadius,
      "FD"
    );

    let headerX = margin + 26;
    let headerY = y + 28;

    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(15);
    doc.setTextColor(textMain.r, textMain.g, textMain.b);
    doc.text("Booking receipt", headerX, headerY);

    doc.setFont(FONT_FAMILY, "normal");
    doc.setFontSize(11);
    doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);
    doc.text("Thank you for booking with us.", headerX, headerY + 18);

    const chipText = "PAID";
    const chipPaddingX = 10;
    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(9);
    const chipWidth = doc.getTextWidth(chipText) + chipPaddingX * 2;
    const chipHeight = 20;

    const chipX = headerX;
    const chipY = headerY + 28;

    doc.setFillColor(209, 250, 229);
    doc.setDrawColor(22, 163, 74);
    doc.roundedRect(
      chipX,
      chipY,
      chipWidth,
      chipHeight,
      chipHeight / 2,
      chipHeight / 2,
      "FD"
    );
    doc.setTextColor(22, 163, 74);
    doc.text(chipText, chipX + chipPaddingX, chipY + 14);

    const metaX = margin + headerCardWidth - 26;
    const metaY = headerY;

    doc.setFont(FONT_FAMILY, "normal");
    doc.setFontSize(11);
    doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);
    doc.text(`Receipt # ${sessionId || "-"}`, metaX, metaY, { align: "right" });

    const nowStr = new Date().toLocaleString();
    doc.text(nowStr, metaX, metaY + 16, { align: "right" });

    y += headerCardHeight + 26;

    // -----------------------------
    // MAIN CARD
    // -----------------------------
    const mainCardY = y;
    const footerReserve = 42;
    const mainCardWidth = headerCardWidth;
    const mainCardHeight = pageHeight - mainCardY - margin - footerReserve;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(borderLight.r, borderLight.g, borderLight.b);
    doc.roundedRect(
      margin,
      mainCardY,
      mainCardWidth,
      mainCardHeight,
      24,
      24,
      "FD"
    );

    const innerX = margin + 26;
    let innerY = mainCardY + 32;

    // -----------------------------
    // LISTING TITLE
    // -----------------------------
    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(14);
    doc.setTextColor(textMain.r, textMain.g, textMain.b);
    doc.text(listing?.title || "Your stay", innerX, innerY);

    innerY += 18;

    doc.setFont(FONT_FAMILY, "normal");
    doc.setFontSize(11);
    doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);
    doc.text(
      `${listing?.city || "Unknown"}`,
      innerX,
      innerY
    );

    innerY += 26;

    // -----------------------------
    // BAND
    // -----------------------------
    const bandHeight = 64;
    const bandWidth = mainCardWidth - 52;

    doc.setFillColor(243, 250, 252);
    doc.setDrawColor(222, 242, 247);
    doc.roundedRect(innerX, innerY, bandWidth, bandHeight, 18, 18, "FD");

    const cellWidth = bandWidth / 3;
    const bandLabelY = innerY + 22;
    const bandValueY = innerY + 40;

    const addBandCell = (x, label, value) => {
      doc.setFont(FONT_FAMILY, "normal");
      doc.setFontSize(9);
      doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);
      doc.text(label.toUpperCase(), x + 12, bandLabelY);

      doc.setFont(FONT_FAMILY, "bold");
      doc.setFontSize(12);
      doc.setTextColor(brand.r, brand.g, brand.b);
      doc.text(String(value), x + 12, bandValueY);
    };

    addBandCell(innerX, "Check-in", formatDate(checkIn));
    addBandCell(innerX + cellWidth, "Check-out", formatDate(checkOut));
    addBandCell(innerX + cellWidth * 2, "Guests", `${guests || "-"}`);

    innerY += bandHeight + 32;

    // -----------------------------
    // SUBHEADING
    // -----------------------------
    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(12);
    doc.setTextColor(textMain.r, textMain.g, textMain.b);
    doc.text("Booking details & payment", innerX, innerY);

    innerY += 18;

    // -----------------------------
    // TWO COLUMN LAYOUT
    // -----------------------------
    const columnGap = 32;
    const contentWidth = mainCardWidth - 52;
    const columnWidth = (contentWidth - columnGap) / 2;

    const leftX = innerX;
    const rightX = innerX + columnWidth + columnGap;

    let leftY = innerY;
    let rightY = innerY;

    // -----------------------------
    // LEFT COLUMN
    // -----------------------------
    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(11);
    doc.text("Guest & booking details", leftX, leftY);

    leftY += 14;
    doc.line(leftX, leftY, leftX + columnWidth, leftY);
    leftY += 12;

    const addDetailRow = (label, valueRaw) => {
      const value = valueRaw || "-";

      doc.setFont(FONT_FAMILY, "normal");
      doc.setFontSize(9);
      doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);
      doc.text(label.toUpperCase(), leftX, leftY);

      const valueY = leftY + 12;
      doc.setFontSize(11);
      doc.setTextColor(textMain.r, textMain.g, textMain.b);

      const wrapped = doc.splitTextToSize(value, columnWidth);
      doc.text(wrapped, leftX, valueY);

      leftY += 12 + wrapped.length * 12 + 6;
    };

    addDetailRow("Guest", fullName);
    addDetailRow("Email", personalInfo?.email);
    addDetailRow(
      "Phone",
      personalInfo.phoneCode && personalInfo.phoneNumber
        ? `${personalInfo.phoneCode} ${personalInfo.phoneNumber}`
        : "-"
    );
    addDetailRow("Property", listing?.title);
    addDetailRow(
      "Location",
      `${listing?.city || "Unknown"}`
    );

    // -----------------------------
    // RIGHT COLUMN
    // -----------------------------
    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(11);
    doc.text("Price breakdown", rightX, rightY);

    rightY += 14;
    doc.line(rightX, rightY, rightX + columnWidth, rightY);
    rightY += 12;

    const {
      nightlyPrice,
      nights,
      basePrice,
      discount,
      taxes,
      otherFees,
      total,
      currency,
    } = pricing;

    const curr = currency || "$";
    const fmt = (v) => `${curr}${v.toFixed(2)}`;
    const priceRightX = rightX + columnWidth;

    const addPriceRow = (label, value, muted = false) => {
      doc.setFont(FONT_FAMILY, "normal");
      doc.setFontSize(10);
      doc.setTextColor(
        muted ? textMuted.r : textMain.r,
        muted ? textMuted.g : textMain.g,
        muted ? textMuted.b : textMain.b
      );
      doc.text(label, rightX, rightY);
      doc.text(value, priceRightX, rightY, { align: "right" });
      rightY += 18;
    };

    if (nightlyPrice && nights) {
      addPriceRow(
        `Nightly × ${nights} night${nights > 1 ? "s" : ""}`,
        fmt(nightlyPrice * nights),
        true
      );
    }

    if (basePrice) addPriceRow("Base price", fmt(basePrice), true);
    if (discount) addPriceRow("Discount", `- ${fmt(discount)}`, true);
    if (taxes) addPriceRow("Taxes", fmt(taxes), true);
    if (otherFees) addPriceRow("Other fees", fmt(otherFees), true);

    // Divider before total
    rightY += 4;
    doc.line(rightX, rightY, rightX + columnWidth, rightY);
    rightY += 12;

    // Total pill
    doc.setFillColor(243, 250, 252);
    doc.roundedRect(rightX, rightY, columnWidth, 30, 10, 10, "F");

    doc.setFont(FONT_FAMILY, "bold");
    doc.setFontSize(11);
    doc.setTextColor(textMain.r, textMain.g, textMain.b);
    doc.text("Total paid", rightX + 10, rightY + 20);

    if (total !== undefined) {
      doc.setTextColor(brand.r, brand.g, brand.b);
      doc.text(fmt(total), rightX + columnWidth - 10, rightY + 20, {
        align: "right",
      });
    }

    // -----------------------------
    // FOOTER
    // -----------------------------
    const footerY = pageHeight - margin;
    doc.setFont(FONT_FAMILY, "normal");
    doc.setFontSize(9);
    doc.setTextColor(textMuted.r, textMuted.g, textMuted.b);

    doc.text(
      "This receipt confirms your booking and payment. For assistance, contact support@bnbnet.app.",
      margin,
      footerY
    );

    doc.save(`bnbnet-receipt-${sessionId || "booking"}.pdf`);
  } catch (err) {
    console.error("Failed to generate receipt PDF:", err);
  }
}
