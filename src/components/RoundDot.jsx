import React from 'react';


export default function RoundDot({ idx, seats, activeIndex }) {
    const isOpen = seats > 0;
    const isActive = idx === activeIndex;
    return (
        <div
        className={`round-dot ${isOpen ? 'open' : 'closed'} ${isActive ? 'active' : ''}`}
        >
        {idx + 1}
        </div>
    );
}