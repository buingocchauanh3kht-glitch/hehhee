import { Letter, formatVietnameseDate } from '../types/letter';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/);
    if (words.length === 1 && words[0] === '') {
      lines.push('');
      continue;
    }

    let current = '';
    for (const word of words) {
      const testLine = current ? `${current} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = testLine;
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawBow(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale = 1): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Tails
  ctx.fillStyle = '#F48FB1';
  ctx.strokeStyle = '#C2185B';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.quadraticCurveTo(-22, 24, -44, 38);
  ctx.lineTo(-34, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.quadraticCurveTo(22, 24, 44, 38);
  ctx.lineTo(34, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left loop
  ctx.fillStyle = '#FCE4EC';
  ctx.beginPath();
  ctx.moveTo(-4, -2);
  ctx.bezierCurveTo(-24, -30, -56, -24, -52, -4);
  ctx.bezierCurveTo(-48, 16, -20, 14, -4, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right loop
  ctx.beginPath();
  ctx.moveTo(4, -2);
  ctx.bezierCurveTo(24, -30, 56, -24, 52, -4);
  ctx.bezierCurveTo(48, 16, 20, 14, 4, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Knot
  ctx.fillStyle = '#F48FB1';
  drawRoundedRect(ctx, -9, -9, 18, 18, 7);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawWaxSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sealType: Letter['seal']
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Scalloped circle
  ctx.fillStyle = '#C2185B';
  ctx.beginPath();
  const points = 16;
  for (let i = 0; i <= points * 4; i++) {
    const angle = (i / (points * 4)) * Math.PI * 2;
    const radius = 38 + Math.sin(angle * points) * 3.5;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#AD1457';
  ctx.beginPath();
  ctx.arc(0, 0, 29, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(252, 228, 236, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#FCE4EC';
  ctx.strokeStyle = '#FCE4EC';
  ctx.lineWidth = 2.2;

  if (sealType === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, 11);
    ctx.bezierCurveTo(-16, 0, -14, -14, -5, -14);
    ctx.bezierCurveTo(-1, -14, 0, -10, 0, -8);
    ctx.bezierCurveTo(0, -10, 1, -14, 5, -14);
    ctx.bezierCurveTo(14, -14, 16, 0, 0, 11);
    ctx.fill();
  } else if (sealType === 'letter') {
    ctx.strokeRect(-14, -9, 28, 18);
    ctx.beginPath();
    ctx.moveTo(-14, -9);
    ctx.lineTo(0, 2);
    ctx.lineTo(14, -9);
    ctx.stroke();
  } else if (sealType === 'flower') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 9, Math.sin(a) * 9, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#C2185B';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bow
    ctx.beginPath();
    ctx.ellipse(-8, -2, 7, 5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(8, -2, 7, 5, 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, 2);
    ctx.lineTo(-9, 12);
    ctx.moveTo(3, 2);
    ctx.lineTo(9, 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -1, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export async function exportLetterAsImage(letter: Letter): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer warm cream background
  ctx.fillStyle = '#FFF9FA';
  ctx.fillRect(0, 0, width, height);

  // Subtle polka dots
  ctx.fillStyle = 'rgba(244, 143, 177, 0.18)';
  for (let x = 24; x < width; x += 36) {
    for (let y = 24; y < height; y += 36) {
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Main letter card
  const cardX = 88;
  const cardY = 104;
  const cardW = width - 176;
  const cardH = height - 208;

  ctx.save();
  ctx.shadowColor = 'rgba(244, 143, 177, 0.32)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 14;

  const cardBg =
    letter.stationery === 'silk-pink'
      ? '#FCE4EC'
      : letter.stationery === 'cream-lace'
      ? '#FFFFFF'
      : '#FFF6F8';

  ctx.fillStyle = cardBg;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fill();
  ctx.restore();

  // Inner dashed stitching border
  ctx.save();
  ctx.strokeStyle = '#F48FB1';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([10, 8]);
  drawRoundedRect(ctx, cardX + 24, cardY + 24, cardW - 48, cardH - 48, 18);
  ctx.stroke();
  ctx.restore();

  // Stationery ruled lines for silk-pink
  if (letter.stationery === 'silk-pink') {
    ctx.strokeStyle = 'rgba(244, 143, 177, 0.24)';
    ctx.lineWidth = 1.4;
    for (let ly = cardY + 310; ly < cardY + cardH - 220; ly += 48) {
      ctx.beginPath();
      ctx.moveTo(cardX + 76, ly);
      ctx.lineTo(cardX + cardW - 76, ly);
      ctx.stroke();
    }
  }

  // Top silk ribbon bow
  drawBow(ctx, width / 2, cardY + 6, 1.05);

  // Brand header inside card
  ctx.fillStyle = '#AD1457';
  ctx.font = 'italic 600 26px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Whispering Ribbon', width / 2, cardY + 106);

  // Salutation
  ctx.textAlign = 'left';
  ctx.fillStyle = '#8D6E63';
  ctx.font = '500 22px "Quicksand", sans-serif';
  ctx.fillText('Gửi tới,', cardX + 80, cardY + 186);

  ctx.fillStyle = '#5D4037';
  ctx.font = 'italic 700 48px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(letter.recipient, cardX + 80, cardY + 244);

  // Divider hairline
  ctx.strokeStyle = 'rgba(244, 143, 177, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 80, cardY + 272);
  ctx.lineTo(cardX + cardW - 80, cardY + 272);
  ctx.stroke();

  // Letter body
  ctx.fillStyle = '#5D4037';
  ctx.font = '500 30px "Quicksand", sans-serif';
  const lines = wrapText(ctx, letter.content, cardW - 160);
  let textY = cardY + 344;
  for (const line of lines.slice(0, 12)) {
    ctx.fillText(line, cardX + 80, textY);
    textY += 48;
  }

  // Signature & date
  const sigY = cardY + cardH - 134;
  ctx.fillStyle = '#8D6E63';
  ctx.font = '500 21px "Quicksand", sans-serif';
  ctx.fillText(formatVietnameseDate(letter.createdAt), cardX + 80, sigY);

  ctx.fillStyle = '#C2185B';
  ctx.font = 'italic 600 38px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`— ${letter.senderAlias || 'Người bí mật'}`, cardX + 80, sigY + 48);

  // Wax seal on bottom right
  drawWaxSeal(ctx, cardX + cardW - 130, sigY + 12, letter.seal);

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeName = letter.recipient
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u1EF9]+/gi, '-')
    .replace(/^-|-$/g, '') || 'la-thu';
  link.download = `whispering-ribbon-${safeName}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
