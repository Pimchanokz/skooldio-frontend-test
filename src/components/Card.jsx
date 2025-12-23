import React from "react";
import RoundDot from './RoundDot';
import ScoreStat from './ScoreStat';
import { ReactComponent as EditScoreIcon } from "../assets/icons/edit-score.svg";
import MedalIcon from "../assets/icons/medal.svg";
import SharedButton from "../assets/icons/shared-button.svg";
import { FaUser } from "react-icons/fa";

const formatNumber = (n) => new Intl.NumberFormat('th-TH').format(Math.round(n));

export default function Card({ program, activeIndex, onRoundChange }) {

    if (!program) return null;

    return (
        <div className="card-container">

            <div className="card-header ">
                <div className="logo-wrap">
                    <img src={program.logo} alt="logo" />
                </div>
                <div className="title">
                    <div className="faculty">{program.facultyName}</div>
                    <h1>{program.name}</h1>
                    <div className="dept">{program.universityName}</div>
                </div>
                <div className="fav">❤</div>
            </div>

            <hr />

            <div className="rounds ">
                <div className="rounds-label">รอบที่เปิด</div>
                <div className="rounds-dots">
                    {program.rounds.map((s, i) => (
                        <RoundDot
                            key={i}
                            idx={i}
                            seats={s}
                            activeIndex={activeIndex}
                            onClick={onRoundChange}
                        />
                    ))}

                </div>
            </div>

            <div className="round-header ">
                <div className="round-title">
                    รอบที่ 4 : Admission
                </div>

                <button className="edit-score-btn">
                    แก้ไขคะแนน
                    <EditScoreIcon className="icon" />
                </button>

            </div>


            <div className="score-panel ">
                <img src={MedalIcon} alt="medal" />

                <div className="your-score">
                    <div className="small">คะแนนของคุณคือ</div>
                    <div className="big">23,453</div>
                </div>
            </div>

            <div className="stats ">
                <ScoreStat label="คะแนนต่ำสุด 62" value={program.scoreStat ? formatNumber(program.scoreStat.lowest) : '-'} />
                <div className="divider" />
                <ScoreStat label="คะแนนเฉลี่ย 62" value={program.scoreStat ? formatNumber(program.scoreStat.average || 0) : '-'} />
                <div className="divider" />
                <ScoreStat label="คะแนนสูงสุด 62" value={program.scoreStat ? formatNumber(program.scoreStat.highest) : '-'} />
            </div>

            <hr />

            <div className="more "> ▸ ดูสัดส่วนคะแนน</div>

            <hr />

            <div className="footer">
                <div className="likes">
                    <FaUser color="#9b9b9b" style={{ marginRight: 6 }} />
                    {program.likes} คนที่สนใจ
                </div>
                <img src={SharedButton} alt="share" />
            </div>
        </div>
    );
}