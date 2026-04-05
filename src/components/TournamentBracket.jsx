import React from 'react';
import './TournamentBracket.css';

export default function TournamentBracket({ bracketData }) {
  if (!bracketData || !bracketData.rounds) return null;

  const sf = bracketData.rounds[0].matches; // 2 semi-final matches
  const gf = bracketData.rounds[1].matches[0]; // 1 grand final

  const renderNode = (match, boLabel) => {
    if (!match) return null;
    return (
      <div className={`match-node ${match.active ? 'active-match' : ''}`}>
        {boLabel && <div className="bo-label label-md">{boLabel}</div>}
        <div className={`team-row ${match.winner && match.winner.id === match.t1?.id ? 'winner' : ''}`}>
          <div className="team-name-cell">
            {match.t1 ? match.t1.short : "TBD"}
          </div>
          <div className="team-score-cell">
            {match.t1 ? (match.s1 !== null ? match.s1 : "-") : ""}
          </div>
        </div>
        <div className={`team-row ${match.winner && match.winner.id === match.t2?.id ? 'winner' : ''}`}>
          <div className="team-name-cell">
            {match.t2 ? match.t2.short : "TBD"}
          </div>
          <div className="team-score-cell">
            {match.t2 ? (match.s2 !== null ? match.s2 : "-") : ""}
          </div>
        </div>
        {match.active && <div className="active-shard"></div>}
      </div>
    );
  };

  return (
    <div className="bracket-wrapper">
      <h2 className="section-title"><span className="text-red">TOURNAMENT</span> <span className="text-white">BRACKET</span></h2>

      <div className="bracket-container">
        {/* Header Row */}
        <div className="bracket-headers">
          <div className="round-title label-md">SEMI-FINALS</div>
          <div className="round-title label-md">GRAND FINAL</div>
        </div>

        {/* Simple 2-column tree: Semis → Final */}
        <div className="bracket-tree-simple">
          <div className="semis-column">
            <div className="semi-slot semi-top">
              {renderNode(sf[0], "Bo3")}
            </div>
            <div className="semi-slot semi-bottom">
              {renderNode(sf[1], "Bo3")}
            </div>
          </div>
          <div className="final-column">
            <div className="final-slot">
              {renderNode(gf, "Bo5")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
