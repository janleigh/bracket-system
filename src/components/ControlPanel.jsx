import React from "react";
import "./ControlPanel.css";

export default function ControlPanel({
	teams,
	setTeams,
	bracketData,
	setBracketData,
	matchHistory,
	setMatchHistory,
	qualifiedSpots,
	setQualifiedSpots,
	onExport,
	onReset,
	activeView,
	isHubOpen,
	setIsHubOpen,
}) {
	const handleTeamChange = (teamId, field, value) => {
		const newTeams = teams.map((t) =>
			t.id === teamId ? { ...t, [field]: value } : t,
		);
		setTeams(newTeams);
	};

	// Find a team object by ID from the teams array
	const findTeam = (id) => teams.find((t) => t.id === parseInt(id)) || null;

	const handleBracketTeamAssign = (roundIndex, matchIndex, slot, teamId) => {
		const newBracket = JSON.parse(JSON.stringify(bracketData));
		const match = newBracket.rounds[roundIndex].matches[matchIndex];
		match[slot] = teamId ? findTeam(teamId) : null;
		// Clear winner if team changed
		match.winner = null;
		setBracketData(newBracket);
	};

	const handleBracketScore = (roundIndex, matchIndex, field, value) => {
		const newBracket = JSON.parse(JSON.stringify(bracketData));
		const match = newBracket.rounds[roundIndex].matches[matchIndex];
		match[field] = value === "" ? null : parseInt(value) || 0;
		setBracketData(newBracket);
	};

	const handleBracketWin = (roundIndex, matchIndex, winnerTeam) => {
		const newBracket = JSON.parse(JSON.stringify(bracketData));
		const match = newBracket.rounds[roundIndex].matches[matchIndex];
		match.winner = winnerTeam;

		// Advance to next round
		if (roundIndex < newBracket.rounds.length - 1) {
			const nextMatchIndex = Math.floor(matchIndex / 2);
			const isTeam1 = matchIndex % 2 === 0;
			const nextMatch =
				newBracket.rounds[roundIndex + 1].matches[nextMatchIndex];
			if (isTeam1) {
				nextMatch.t1 = winnerTeam;
			} else {
				nextMatch.t2 = winnerTeam;
			}
		}

		setBracketData(newBracket);
	};

	// Add a new blank match to history
	const handleAddMatch = () => {
		const newMatch = {
			id: Date.now(),
			team1: teams[0] || null,
			team2: teams[1] || null,
			score1: 0,
			score2: 0,
			team1Stats: { kills: 0, gold: "0K", towers: 0, mvp: "" },
			team2Stats: { kills: 0, gold: "0K", towers: 0, mvp: "" },
			status: "FINISHED",
			time: "",
		};
		setMatchHistory([...matchHistory, newMatch]);
	};

	const handleRemoveMatch = (matchId) => {
		setMatchHistory(matchHistory.filter((m) => m.id !== matchId));
	};

	const handleSyncFromHistory = () => {
		const newTeams = teams.map((t) => ({ ...t, wins: 0, losses: 0 }));
		matchHistory.forEach((match) => {
			if (match.team1 && match.team2) {
				if (match.score1 > match.score2) {
					const t1 = newTeams.find((t) => t.id === match.team1.id);
					const t2 = newTeams.find((t) => t.id === match.team2.id);
					if (t1) t1.wins += 1;
					if (t2) t2.losses += 1;
				} else if (match.score2 > match.score1) {
					const t1 = newTeams.find((t) => t.id === match.team1.id);
					const t2 = newTeams.find((t) => t.id === match.team2.id);
					if (t1) t1.losses += 1;
					if (t2) t2.wins += 1;
				}
			}
		});
		setTeams(newTeams);
	};

	const handleAutoGenerateBracket = () => {
		const newBracket = JSON.parse(JSON.stringify(bracketData));
		const topTeams = [...teams]
			.sort((a, b) => {
				if (b.wins !== a.wins) return b.wins - a.wins;
				return a.losses - b.losses;
			})
			.slice(0, qualifiedSpots);

		if (newBracket.rounds.length > 0) {
			if (
				newBracket.rounds[0].matches.length >= 2 &&
				topTeams.length >= 4
			) {
				newBracket.rounds[0].matches[0].t1 = topTeams[0];
				newBracket.rounds[0].matches[0].t2 = topTeams[3];
				newBracket.rounds[0].matches[1].t1 = topTeams[1];
				newBracket.rounds[0].matches[1].t2 = topTeams[2];
			} else {
				let teamIdx = 0;
				for (let match of newBracket.rounds[0].matches) {
					match.t1 = topTeams[teamIdx++] || null;
					match.t2 = topTeams[teamIdx++] || null;
				}
			}

			newBracket.rounds.forEach((round, rIdx) => {
				round.matches.forEach((match) => {
					match.s1 = null;
					match.s2 = null;
					match.winner = null;
					if (rIdx > 0) {
						match.t1 = null;
						match.t2 = null;
					}
				});
			});
		}
		setBracketData(newBracket);
	};

	// Sort teams by wins and losses for standings editor
	const sortedTeams = [...teams].sort((a, b) => {
		if (b.wins !== a.wins) return b.wins - a.wins;
		return a.losses - b.losses;
	});

	let currentRank = 1;
	const rankedTeamsForEditor = sortedTeams.map((team, index, arr) => {
		if (index > 0) {
			const prevTeam = arr[index - 1];
			if (
				team.wins !== prevTeam.wins ||
				team.losses !== prevTeam.losses
			) {
				currentRank = index + 1;
			}
		}
		return { ...team, rank: currentRank };
	});

	// Filter teams that have a name for dropdowns
	const namedTeams = teams.filter((t) => t.name && t.name.trim() !== "");

	if (!isHubOpen) {
		return (
			<button
				className="hub-toggle-btn surface-container-highest"
				onClick={() => setIsHubOpen(true)}
			>
				HUB &#9664;
			</button>
		);
	}

	return (
		<div className="control-panel surface-container-high">
			<div className="control-header">
				<h2 className="display-font text-gold">GENERATOR HUB</h2>
				<div style={{ display: "flex", gap: "0.5rem" }}>
					<button
						onClick={onExport}
						className="btn-primary chamfer export-btn"
					>
						Export PNG
					</button>
					<button
						onClick={() => setIsHubOpen(false)}
						className="btn-secondary"
						style={{ padding: "0.5rem" }}
					>
						✕
					</button>
				</div>
			</div>

			<div className="control-content">
				{activeView === "teams" && (
					<div className="form-section">
						<p className="helper-text">
							Edit your teams directly in the main area.
						</p>
						<button
							onClick={onReset}
							className="btn-secondary"
							style={{
								marginTop: "1rem",
								fontSize: "0.8rem",
								color: "var(--primary)",
							}}
						>
							⚠ Reset All Data
						</button>
					</div>
				)}

				{activeView === "bracket" && (
					<div className="form-section">
						<h3 className="section-title-sm">Tournament Bracket</h3>
						<p className="helper-text">
							Assign teams, set scores, and click a team to
							advance the winner.
						</p>
						<button
							onClick={handleAutoGenerateBracket}
							className="btn-secondary"
							style={{ marginBottom: "1rem", width: "100%" }}
						>
							Auto-Generate from Standings
						</button>
						{bracketData.rounds.map((round, rIndex) => {
							const boLabel = rIndex === 0 ? "Bo3" : "Bo5";
							return (
								<div
									key={rIndex}
									className="bracket-edit-round"
								>
									<h4 className="label-md text-gold">
										{round.title}{" "}
										<span
											style={{
												color: "var(--on-surface-variant)",
												fontWeight: 400,
											}}
										>
											({boLabel})
										</span>
									</h4>
									{round.matches.map((match, mIndex) => (
										<div
											key={match.id}
											className="bracket-match-editor surface-container-lowest"
										>
											<div className="bracket-match-row">
												<select
													className="input-field"
													value={match.t1?.id || ""}
													onChange={(e) =>
														handleBracketTeamAssign(
															rIndex,
															mIndex,
															"t1",
															e.target.value,
														)
													}
													style={{ flex: 1 }}
												>
													<option value="">
														— Select Team —
													</option>
													{namedTeams.map((t) => (
														<option
															key={t.id}
															value={t.id}
														>
															{t.short || t.name}
														</option>
													))}
												</select>
												<input
													type="number"
													className="input-field score-input"
													value={
														match.s1 !== null
															? match.s1
															: ""
													}
													onChange={(e) =>
														handleBracketScore(
															rIndex,
															mIndex,
															"s1",
															e.target.value,
														)
													}
													placeholder="-"
													disabled={!match.t1}
													min="0"
												/>
												<button
													className={`btn-secondary win-btn ${match.winner?.id === match.t1?.id ? "active" : ""}`}
													onClick={() =>
														match.t1 &&
														handleBracketWin(
															rIndex,
															mIndex,
															match.t1,
														)
													}
													disabled={!match.t1}
													title="Set as winner"
												>
													W
												</button>
											</div>
											<div className="bracket-match-row">
												<select
													className="input-field"
													value={match.t2?.id || ""}
													onChange={(e) =>
														handleBracketTeamAssign(
															rIndex,
															mIndex,
															"t2",
															e.target.value,
														)
													}
													style={{ flex: 1 }}
												>
													<option value="">
														— Select Team —
													</option>
													{namedTeams.map((t) => (
														<option
															key={t.id}
															value={t.id}
														>
															{t.short || t.name}
														</option>
													))}
												</select>
												<input
													type="number"
													className="input-field score-input"
													value={
														match.s2 !== null
															? match.s2
															: ""
													}
													onChange={(e) =>
														handleBracketScore(
															rIndex,
															mIndex,
															"s2",
															e.target.value,
														)
													}
													placeholder="-"
													disabled={!match.t2}
													min="0"
												/>
												<button
													className={`btn-secondary win-btn ${match.winner?.id === match.t2?.id ? "active" : ""}`}
													onClick={() =>
														match.t2 &&
														handleBracketWin(
															rIndex,
															mIndex,
															match.t2,
														)
													}
													disabled={!match.t2}
													title="Set as winner"
												>
													W
												</button>
											</div>
										</div>
									))}
								</div>
							);
						})}
					</div>
				)}

				{activeView === "standings" && (
					<div className="form-section">
						<h3 className="section-title-sm">
							Edit Round Robin Standings
						</h3>
						<div
							style={{
								marginBottom: "1rem",
								display: "flex",
								alignItems: "center",
								gap: "0.5rem",
							}}
						>
							<label className="label-md">Qualified Spots:</label>
							<input
								type="number"
								className="input-field short-input"
								value={qualifiedSpots}
								onChange={(e) =>
									setQualifiedSpots(
										parseInt(e.target.value) || 0,
									)
								}
								min="0"
								max={teams.length}
							/>
						</div>
						<p className="helper-text">
							Teams are shown in current ranking order.
						</p>
						<button
							onClick={handleSyncFromHistory}
							className="btn-secondary"
							style={{ marginBottom: "1rem", width: "100%" }}
						>
							Sync W/L from Match History
						</button>
						{rankedTeamsForEditor
							.filter((t) => t.name)
							.map((team) => (
								<div key={team.id} className="team-edit-row">
									<span
										className="label-md"
										style={{
											minWidth: "25px",
											color:
												team.rank <= qualifiedSpots
													? "var(--gold)"
													: "var(--on-surface-variant)",
										}}
									>
										{team.rank}
									</span>
									<span
										className="label-md"
										style={{ minWidth: "45px" }}
									>
										{team.short}
									</span>
									<div
										className="flex-row"
										style={{ flex: 1 }}
									>
										<div
											className="flex-col"
											style={{ gap: "0.2rem" }}
										>
											<label style={{ fontSize: "10px" }}>
												W
											</label>
											<input
												type="number"
												className="input-field short-input"
												value={team.wins}
												onChange={(e) =>
													handleTeamChange(
														team.id,
														"wins",
														parseInt(
															e.target.value,
														) || 0,
													)
												}
											/>
										</div>
										<div
											className="flex-col"
											style={{ gap: "0.2rem" }}
										>
											<label style={{ fontSize: "10px" }}>
												L
											</label>
											<input
												type="number"
												className="input-field short-input"
												value={team.losses}
												onChange={(e) =>
													handleTeamChange(
														team.id,
														"losses",
														parseInt(
															e.target.value,
														) || 0,
													)
												}
											/>
										</div>
									</div>
								</div>
							))}
					</div>
				)}

				{activeView === "results" && (
					<div className="form-section">
						<h3 className="section-title-sm">
							Edit Recent Matches
						</h3>
						<button
							onClick={handleAddMatch}
							className="btn-primary chamfer"
							style={{ marginBottom: "1rem", width: "100%" }}
						>
							+ Add Match
						</button>
						{matchHistory.map((match, mIndex) => {
							const handleHistoryChange = (field, value) => {
								const newHistory = [...matchHistory];
								if (field === "team1" || field === "team2") {
									const selectedTeam = findTeam(value);
									newHistory[mIndex] = {
										...newHistory[mIndex],
										[field]: selectedTeam,
									};
								} else if (
									field === "score1" ||
									field === "score2"
								) {
									newHistory[mIndex] = {
										...newHistory[mIndex],
										[field]: parseInt(value) || 0,
									};
								} else if (field.includes(".")) {
									const [parent, child] = field.split(".");
									newHistory[mIndex] = {
										...newHistory[mIndex],
										[parent]: {
											...newHistory[mIndex][parent],
											[child]: value,
										},
									};
								} else {
									newHistory[mIndex] = {
										...newHistory[mIndex],
										[field]: value,
									};
								}
								setMatchHistory(newHistory);
							};

							return (
								<div
									key={match.id}
									className="match-edit-block surface-container-lowest"
								>
									<div className="match-edit-header">
										<span
											className="label-md"
											style={{
												color: "var(--on-surface-variant)",
											}}
										>
											#{mIndex + 1}
										</span>
										{/* <input className="input-field" value={match.time || ''} onChange={(e) => handleHistoryChange('time', e.target.value)} placeholder="Time" style={{flex: 1}} /> */}
										<button
											onClick={() =>
												handleRemoveMatch(match.id)
											}
											className="btn-secondary"
											style={{
												padding: "0.25rem 0.5rem",
												fontSize: "0.75rem",
												color: "var(--primary)",
											}}
										>
											✕
										</button>
									</div>
									<div className="match-edit-teams">
										<div
											className="flex-col"
											style={{ flex: 1 }}
										>
											<select
												className="input-field"
												value={match.team1?.id || ""}
												onChange={(e) =>
													handleHistoryChange(
														"team1",
														e.target.value,
													)
												}
											>
												<option value="">
													Select Team
												</option>
												{namedTeams.map((t) => (
													<option
														key={t.id}
														value={t.id}
													>
														{t.name}
													</option>
												))}
											</select>
											<input
												type="number"
												className="input-field"
												value={match.score1}
												onChange={(e) =>
													handleHistoryChange(
														"score1",
														e.target.value,
													)
												}
												placeholder="Score"
											/>
											<input
												type="number"
												className="input-field"
												value={
													match.team1Stats?.kills || 0
												}
												onChange={(e) =>
													handleHistoryChange(
														"team1Stats.kills",
														parseInt(
															e.target.value,
														) || 0,
													)
												}
												placeholder="Kills"
											/>
											<input
												className="input-field"
												value={
													match.team1Stats?.gold || ""
												}
												onChange={(e) =>
													handleHistoryChange(
														"team1Stats.gold",
														e.target.value,
													)
												}
												placeholder="Gold"
											/>
											<input
												className="input-field"
												value={
													match.team1Stats?.mvp || ""
												}
												onChange={(e) =>
													handleHistoryChange(
														"team1Stats.mvp",
														e.target.value,
													)
												}
												placeholder="MVP"
											/>
										</div>
										<span
											className="vs-txt"
											style={{ alignSelf: "center" }}
										>
											VS
										</span>
										<div
											className="flex-col"
											style={{ flex: 1 }}
										>
											<select
												className="input-field"
												value={match.team2?.id || ""}
												onChange={(e) =>
													handleHistoryChange(
														"team2",
														e.target.value,
													)
												}
											>
												<option value="">
													Select Team
												</option>
												{namedTeams.map((t) => (
													<option
														key={t.id}
														value={t.id}
													>
														{t.name}
													</option>
												))}
											</select>
											<input
												type="number"
												className="input-field"
												value={match.score2}
												onChange={(e) =>
													handleHistoryChange(
														"score2",
														e.target.value,
													)
												}
												placeholder="Score"
											/>
											<input
												type="number"
												className="input-field"
												value={
													match.team2Stats?.kills || 0
												}
												onChange={(e) =>
													handleHistoryChange(
														"team2Stats.kills",
														parseInt(
															e.target.value,
														) || 0,
													)
												}
												placeholder="Kills"
											/>
											<input
												className="input-field"
												value={
													match.team2Stats?.gold || ""
												}
												onChange={(e) =>
													handleHistoryChange(
														"team2Stats.gold",
														e.target.value,
													)
												}
												placeholder="Gold"
											/>
											<input
												className="input-field"
												value={
													match.team2Stats?.mvp || ""
												}
												onChange={(e) =>
													handleHistoryChange(
														"team2Stats.mvp",
														e.target.value,
													)
												}
												placeholder="MVP"
											/>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}
