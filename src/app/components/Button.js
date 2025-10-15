// components/AIcon30.jsx
'use client';

import React from 'react';

// Replace this SVG with your actual icon
export default function AIcon30({ className = '', color = '#000' }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill={color}
            className={className}
        >
            <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3z" />
        </svg>
    );
}
