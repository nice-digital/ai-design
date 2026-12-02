import Link from "next/link";

import type { Candidate, CandidateRegister } from "../lib/workspace";
import { formatDate } from "./StatusMark";

const groups: { suggestion: string; title: string; intro: string }[] = [
	{
		suggestion: "Looks separable",
		title: "Look separable",
		intro: "No ties to the project’s own data. The easiest to bring into the design system."
	},
	{
		suggestion: "Needs untangling",
		title: "Need untangling",
		intro:
			"A reusable layout or behaviour mixed with content fields or other components. The reusable part has to be separated out first."
	},
	{
		suggestion: "Tied to the website",
		title: "Tied to the project",
		intro:
			"Depend on data feeds or several of the project’s services. Usually better left where they are."
	}
];

const Row = ({ candidate, level }: { candidate: Candidate; level: 3 | 4 }) => {
	const Heading = `h${level}` as const;
	return (
		<li className="ws-candidate">
			<div>
				<Heading className="ws-candidate__name">{candidate.name}</Heading>
				<p className="ws-candidate__path">{candidate.path}</p>
			</div>
			<p className="ws-candidate__found">
				{candidate.why}.{" "}
				{candidate.usedIn === 0
					? "Not used anywhere else"
					: `Used in ${candidate.usedIn} ${candidate.usedIn === 1 ? "place" : "places"}`}
				{candidate.rawValues > 0 &&
					`. ${candidate.rawValues} style ${candidate.rawValues === 1 ? "value" : "values"} to convert to tokens`}
				{candidate.similarTo && `. Compare with the design system’s ${candidate.similarTo}`}.
			</p>
			<p className="ws-candidate__view">
				{candidate.triage === "candidate" && <strong>Put forward by the team</strong>}
				{candidate.triage === "not-suitable" && <strong>Ruled out by the team</strong>}
				{candidate.triage === "undecided" && <span>Not looked at yet</span>}
				{candidate.note && <span className="ws-candidate__note">{candidate.note}</span>}
				{candidate.sketch && (
					<Link href={`/workspace/sketch/${candidate.sketch}`}>Sketched as {candidate.sketch}</Link>
				)}
			</p>
		</li>
	);
};

/** Every scanned project, with its components grouped by how easy they are to bring in */
export const CandidateRegisters = ({
	registers,
	level = 2
}: {
	registers: CandidateRegister[];
	/** Heading level for each project name. Component names sit one level below */
	level?: 2 | 3;
}) => {
	const Heading = `h${level}` as const;
	return (
		<>
			{registers.map((register) => (
				<section
					className="ws-section"
					key={register.project}
					aria-labelledby={`${register.project}-heading`}
				>
					<div className="ws-section__head">
						<Heading id={`${register.project}-heading`}>{register.projectName}</Heading>
						<p>
							{register.candidates.length} components, read from git on{" "}
							{formatDate(register.scannedAt)}
							{register.commit && ` (version ${register.commit.split(" ")[0]})`}.
						</p>
					</div>

					{register.changes && (
						<p className="ws-empty">
							Changed since the scan of {formatDate(register.changes.since)}:
							{register.changes.added.length > 0 && ` new: ${register.changes.added.join(", ")}.`}
							{register.changes.removed.length > 0 &&
								` No longer in the project: ${register.changes.removed.join(", ")}.`}
						</p>
					)}

					{groups.map((group) => {
						const rows = register.candidates.filter((c) => c.suggestion === group.suggestion);
						if (rows.length === 0) return null;
						return (
							<details
								className="ws-fold"
								key={group.suggestion}
								open={group.suggestion === "Looks separable"}
							>
								<summary>
									<span className="ws-fold__title">
										{group.title} ({rows.length})
									</span>
									<span className="ws-fold__intro">{group.intro}</span>
								</summary>
								<ul className="ws-candidates">
									{rows.map((candidate) => (
										<Row key={candidate.path} candidate={candidate} level={level === 2 ? 3 : 4} />
									))}
								</ul>
							</details>
						);
					})}
				</section>
			))}
		</>
	);
};
