import React from "react";

export default function ScoreStat({ label, value }) {
    return (
        <div className="score-stat">
            <div className="score-value">{value}</div>
            <div className="score-label">{label}</div>
        </div>
    );
}