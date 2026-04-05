import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import "./App.css";
import TournamentBracket from "./components/TournamentBracket";
import MatchResults from "./components/MatchResults";
import ControlPanel from "./components/ControlPanel";
import SidebarNav from "./components/SidebarNav";
import Standings from "./components/Standings";
import TeamsEditor from "./components/TeamsEditor";

import {
	bracketData as defaultBracket,
	matchHistory as defaultHistory,
	teamsData as defaultTeams,
} from "./data/mockData";

const STORAGE_KEY = "mlbb-tournament-data";

function loadState() {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved) return JSON.parse(saved);
	} catch (e) {
		console.warn("Failed to load saved data:", e);
	}
	return null;
}

function App() {
	const saved = loadState();

	const [teams, setTeams] = useState(saved?.teams || defaultTeams);
	const [bracketData, setBracketData] = useState(
		saved?.bracketData || defaultBracket,
	);
	const [matchHistory, setMatchHistory] = useState(
		saved?.matchHistory || defaultHistory,
	);
	const [qualifiedSpots, setQualifiedSpots] = useState(
		saved?.qualifiedSpots || 4,
	);

	const [activeView, setActiveView] = useState("teams");
	const [isHubOpen, setIsHubOpen] = useState(true);

	const captureRef = useRef(null);

	// Persist to localStorage on every state change
	useEffect(() => {
		try {
			localStorage.setItem(
				STORAGE_KEY,
				JSON.stringify({
					teams,
					bracketData,
					matchHistory,
					qualifiedSpots,
				}),
			);
		} catch (e) {
			console.warn("Failed to save data:", e);
		}
	}, [teams, bracketData, matchHistory, qualifiedSpots]);

	const handleExport = async () => {
		if (!captureRef.current) return;
		try {
			const canvas = await html2canvas(captureRef.current, {
				backgroundColor: "#111111",
				scale: 2,
				useCORS: true,
				allowTaint: true,
				logging: false,
			});
			const link = document.createElement("a");
			link.download = `mlbb-generator-${activeView}.png`;
			link.href = canvas.toDataURL("image/png");
			link.click();
		} catch (err) {
			console.error("Export failed:", err);
		}
	};

	const handleResetData = () => {
		if (
			window.confirm("Reset ALL tournament data? This cannot be undone.")
		) {
			setTeams(defaultTeams);
			setBracketData(defaultBracket);
			setMatchHistory(defaultHistory);
			setQualifiedSpots(4);
			localStorage.removeItem(STORAGE_KEY);
		}
	};

	return (
		<div className={`app-canvas ${isHubOpen ? "hub-open" : ""}`}>
			<div className="main-bg"></div>

			{/* Left Navigation */}
			<SidebarNav activeView={activeView} setActiveView={setActiveView} />

			{/* Right Sidebar Editor */}
			<ControlPanel
				teams={teams}
				setTeams={setTeams}
				bracketData={bracketData}
				setBracketData={setBracketData}
				matchHistory={matchHistory}
				setMatchHistory={setMatchHistory}
				qualifiedSpots={qualifiedSpots}
				setQualifiedSpots={setQualifiedSpots}
				onExport={handleExport}
				onReset={handleResetData}
				activeView={activeView}
				isHubOpen={isHubOpen}
				setIsHubOpen={setIsHubOpen}
			/>

			{/* Main Centered content */}
			<div className="center-stage">
				{activeView === "teams" ? (
					<div className="editor-container">
						<TeamsEditor teams={teams} setTeams={setTeams} />
					</div>
				) : (
					<div className="poster-container" ref={captureRef}>
						<header className="hero-header">
							<div className="header-eyebrow label-md">
								ITE DEPARTMENT PRESENTS
							</div>
							<h1 className="header-title display-lg text-gold">
								MOBILE LEGENDS
								<br />
								<span className="header-subtitle text-white">
									BANG BANG
								</span>
							</h1>
							<div className="header-badge chamfer">
								<span className="text-white display-font">
									TOURNAMENT - SEASON 4
								</span>
							</div>
						</header>

						<main className="main-content">
							{activeView === "standings" && (
								<section className="standings-section">
									<Standings
										teams={teams}
										qualifiedCount={qualifiedSpots}
									/>
								</section>
							)}

							{activeView === "bracket" && (
								<section className="bracket-section">
									<TournamentBracket
										bracketData={bracketData}
									/>
								</section>
							)}

							{activeView === "results" && (
								<section className="results-section">
									<MatchResults history={matchHistory} />
								</section>
							)}
						</main>
					</div>
				)}
			</div>
		</div>
	);
}

export default App;
