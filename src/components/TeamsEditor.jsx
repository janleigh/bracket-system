import React from "react";
import "./TeamsEditor.css";

export default function TeamsEditor({ teams, setTeams }) {
	const handleChange = (teamId, field, value) => {
		const newTeams = teams.map((t) =>
			t.id === teamId ? { ...t, [field]: value } : t,
		);
		setTeams(newTeams);
	};

	const handleAddTeam = () => {
		const newId =
			teams.length > 0 ? Math.max(...teams.map((t) => t.id)) + 1 : 1;
		setTeams([
			...teams,
			{ id: newId, name: "", short: "", logo: "", wins: 0, losses: 0 },
		]);
	};

	const handleRemoveTeam = (teamId) => {
		setTeams(teams.filter((t) => t.id !== teamId));
	};

	return (
		<div className="teams-editor-wrapper">
			<h2 className="section-title">
				<span className="text-red">TEAMS</span>{" "}
				<span className="text-white">DATABASE</span>
			</h2>

			<div style={{ marginBottom: "1rem" }}>
				<button onClick={handleAddTeam} className="btn-primary chamfer">
					+ Add Team
				</button>
			</div>

			<div className="teams-grid">
				{teams.map((team, index) => (
					<div key={team.id} className="team-card surface-container">
						<div
							className="team-card-header surface-container-highest"
							style={{ position: "relative" }}
						>
							<span className="team-number display-font text-gold">
								#{index + 1}
							</span>
							<button
								onClick={() => handleRemoveTeam(team.id)}
								className="btn-secondary"
								style={{
									position: "absolute",
									top: "0.5rem",
									right: "0.5rem",
									padding: "0.25rem 0.5rem",
									fontSize: "0.75rem",
									color: "var(--primary)",
								}}
								title="Remove Team"
							>
								✕
							</button>
							<div className="team-card-logo-area">
								{team.logo ? (
									<img
										src={team.logo}
										alt={team.short || "Team"}
										className="team-card-logo"
									/>
								) : (
									<div className="team-card-logo-placeholder">
										<span className="label-md">
											{team.short || "?"}
										</span>
									</div>
								)}
							</div>
						</div>

						<div className="team-card-body">
							<div className="team-field">
								<label className="team-field-label label-md">
									Team Name
								</label>
								<input
									className="input-field"
									value={team.name}
									onChange={(e) =>
										handleChange(
											team.id,
											"name",
											e.target.value,
										)
									}
									placeholder="Enter team name"
								/>
							</div>

							<div className="team-field">
								<label className="team-field-label label-md">
									Tag
								</label>
								<input
									className="input-field"
									value={team.short}
									onChange={(e) =>
										handleChange(
											team.id,
											"short",
											e.target.value,
										)
									}
									placeholder="e.g. NEO"
								/>
							</div>

							<div className="team-field">
								<label className="team-field-label label-md">
									Logo URL
								</label>
								<input
									className="input-field"
									value={team.logo}
									onChange={(e) =>
										handleChange(
											team.id,
											"logo",
											e.target.value,
										)
									}
									placeholder="Paste image URL"
								/>
							</div>

							<div className="team-stats-row">
								<div className="team-field team-field-sm">
									<label className="team-field-label label-md">
										W
									</label>
									<input
										type="number"
										className="input-field"
										value={team.wins}
										onChange={(e) =>
											handleChange(
												team.id,
												"wins",
												parseInt(e.target.value) || 0,
											)
										}
										min="0"
									/>
								</div>
								<div className="team-field team-field-sm">
									<label className="team-field-label label-md">
										L
									</label>
									<input
										type="number"
										className="input-field"
										value={team.losses}
										onChange={(e) =>
											handleChange(
												team.id,
												"losses",
												parseInt(e.target.value) || 0,
											)
										}
										min="0"
									/>
								</div>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
