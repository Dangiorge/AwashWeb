'use client';

import { useState } from 'react';

export default function HtmlEditor({ value, onChange, title }) {
  return (
    <div className="space-y-2">
      <label className="font-semibold">{title}</label>
      <textarea
        className="w-full h-48 border rounded p-2 font-mono"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="<p>This is your HTML content</p>"
      />
    </div>
  );
}
