import React from 'react';
import './MatchResults.css';

export default function MatchResults({ history }) {
  if (!history || history.length === 0) {
    return (
      <div className="match-results-wrapper">
        <h2 className="section-title"><span className="text-red">RECENT</span> <span className="text-white">MATCHES</span></h2>
        <div className="no-data-msg">
          <p className="helper-text" style={{textAlign: 'center', padding: '3rem 0'}}>No matches recorded yet. Use the Generator Hub to add matches.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="match-results-wrapper">
      <h2 className="section-title"><span className="text-red">RECENT</span> <span className="text-white">MATCHES</span></h2>

      <div className="results-list">
        {history.map((match) => {
          const t1 = match.team1;
          const t2 = match.team2;
          if (!t1 || !t2) return null;

          return (
            <div key={match.id} className="result-card surface-container-high glass-panel">
              <div className="result-body">
                {/* Team 1 */}
                <div className="result-team result-team-left">
                  <div className="result-team-info">
                    {t1.logo && <img src={t1.logo} alt={t1.name} className="result-logo ghost-border" />}
                    <div className="result-team-details">
                      <h3 className="display-font">{t1.name}</h3>
                      <span className="result-team-short">{t1.short}</span>
                    </div>
                  </div>
                  <div className="badge-slot">
                    {match.score1 > match.score2 && (
                      <div className="win-badge chamfer label-md">VICTORY</div>
                    )}
                  </div>
                  <div className="result-stats-row">
                    <div className="result-stat surface-container-lowest">
                      <span className="result-stat-label label-md">KILLS</span>
                      <span className="result-stat-value">{match.team1Stats?.kills || 0}</span>
                    </div>
                    <div className="result-stat surface-container-lowest result-stat-hl">
                      <span className="result-stat-label label-md">GOLD</span>
                      <span className="result-stat-value">{match.team1Stats?.gold || '0K'}</span>
                    </div>
                  </div>
                  <div className="result-mvp label-md">
                    MVP: <span className="mvp-name">{match.team1Stats?.mvp || '-'}</span>
                  </div>
                </div>

                {/* Score */}
                <div className="result-score-center">
                  <div className="result-score-display hero-gradient-text">
                    {match.score1} - {match.score2}
                  </div>
                  <div className="result-vs display-font">VS</div>
                </div>

                {/* Team 2 */}
                <div className="result-team result-team-right">
                  <div className="result-team-info result-reverse">
                    <div className="result-team-details text-right">
                      <h3 className="display-font">{t2.name}</h3>
                      <span className="result-team-short">{t2.short}</span>
                    </div>
                    {t2.logo && <img src={t2.logo} alt={t2.name} className="result-logo ghost-border" />}
                  </div>
                  <div className="badge-slot badge-slot-right">
                    {match.score2 > match.score1 && (
                      <div className="win-badge chamfer label-md">VICTORY</div>
                    )}
                  </div>
                  <div className="result-stats-row justify-end">
                    <div className="result-stat surface-container-lowest result-stat-hl-right">
                      <span className="result-stat-label label-md">GOLD</span>
                      <span className="result-stat-value">{match.team2Stats?.gold || '0K'}</span>
                    </div>
                    <div className="result-stat surface-container-lowest">
                      <span className="result-stat-label label-md">KILLS</span>
                      <span className="result-stat-value">{match.team2Stats?.kills || 0}</span>
                    </div>
                  </div>
                  <div className="result-mvp label-md text-right">
                    MVP: <span className="mvp-name">{match.team2Stats?.mvp || '-'}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
