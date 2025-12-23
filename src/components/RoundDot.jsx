import React from 'react';


export default function RoundDot({ idx, seats, activeIndex, onClick }) {
    const isOpen = seats > 0;
    const isActive = idx === activeIndex;
    return (
        <div
            className={`round-dot ${isOpen ? 'open' : 'closed'} ${isActive ? 'active' : ''}`} onClick={() => onClick(idx)}
        >
            {idx + 1}
        </div>
    );
}