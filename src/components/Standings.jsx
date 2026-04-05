import React from "react";
import "./Standings.css";

export default function Standings({ teams, qualifiedCount = 4 }) {
	// Sort teams primarily by wins (descending), then by losses (ascending)
	const sortedTeams = [...teams].sort((a, b) => {
		if (b.wins !== a.wins) return b.wins - a.wins;
		return a.losses - b.losses;
	});

	let currentRank = 1;
	const rankedTeams = sortedTeams.map((team, index, arr) => {
		if (index > 0) {
			const prevTeam = arr[index - 1];
			if (
				team.wins !== prevTeam.wins ||
				team.losses !== prevTeam.losses
			) {
				currentRank = index + 1;
			}
		}
		const isTie = arr.some(
			(t, i) =>
				i !== index && t.wins === team.wins && t.losses === team.losses,
		);
		return { ...team, rank: currentRank, isTie };
	});

	return (
		<div className="standings-wrapper">
			<h2 className="section-title">
				<span className="text-red">ROUND-ROBIN</span>{" "}
				<span className="text-white">STANDINGS</span>
			</h2>

			<div className="standings-table surface-container-lowest">
				<div className="table-header surface-container-highest ghost-border">
					<div className="col-rank">#</div>
					<div className="col-team">TEAM</div>
					<div className="col-record">W</div>
					<div className="col-pts text-red">L</div>
				</div>

				<div className="table-body">
					{rankedTeams.map((team, index) => {
						const isQualified = team.rank <= qualifiedCount;
						return (
							<div
								key={team.id}
								className={`table-row surface-container ${isQualified ? "qualified" : ""}`}
							>
								{/* Qualification accent lines */}
								{isQualified && (
									<div className="qual-accent"></div>
								)}
								{isQualified && (
									<div className="qual-shard"></div>
								)}

								<div className="col-rank display-font">
									{team.rank}
								</div>

								<div className="col-team">
									<div className="team-logo-box surface-container-high">
										<img
											src={team.logo}
											alt={team.short}
											className="team-logo-img"
										/>
									</div>
									<div className="team-names">
										<span className="team-short text-white display-font">
											{team.short}
											{team.isTie && (
												<span
													className="text-red label-sm"
													style={{
														marginLeft: "0.5rem",
														letterSpacing: "normal",
														fontSize: "0.65rem",
													}}
												>
													TIEBREAKER NEEDED
												</span>
											)}
										</span>
										<span className="team-full label-sm">
											{team.name}
										</span>
									</div>
								</div>

								<div className="col-record">
									<span className="record-txt display-font">
										{team.wins}
									</span>
								</div>

								<div className="col-pts">
									<span className="pts-txt display-font text-red">
										{team.losses}
									</span>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
