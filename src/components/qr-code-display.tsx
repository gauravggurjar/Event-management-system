'use client';

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface QRCodeDisplayProps {
  value: string;
  size?: number;
}

export function QRCodeDisplay({ value, size = 160 }: QRCodeDisplayProps) {
  return (
    <div className="p-3 bg-white rounded-2xl shadow-xl border border-slate-200 inline-block">
      <QRCodeSVG
        value={value}
        size={size}
        bgColor="#ffffff"
        fgColor="#0f172a"
        level="H"
        includeMargin={false}
      />
    </div>
  );
}
