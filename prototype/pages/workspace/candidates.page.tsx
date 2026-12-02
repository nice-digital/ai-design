import type { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";

import { CandidateRegisters } from "../../components/CandidateList";
import { getCandidateRegisters, type CandidateRegister } from "../../lib/workspace";

interface Props {
	registers: CandidateRegister[];
	/** Result of pressing "Scan again" */
	scanned: "" | "1" | "offline" | "failed";
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ query }) => ({
	props: {
		registers: getCandidateRegisters(),
		scanned: ["1", "offline", "failed"].includes(String(query.scanned)) ? (String(query.scanned) as Props["scanned"]) : ""
	}
});

const daysSince = (iso: string) => Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);

export default function CandidatesPage({ registers, scanned }: Props) {
	const total = registers.reduce((sum, register) => sum + register.candidates.length, 0);
	const oldest = Math.max(0, ...registers.map((register) => daysSince(register.scannedAt)));

	return (
		<>
			<Head>
				<title>Candidates from other projects | NICE design workspace</title>
			</Head>

			<header className="ws-masthead ws-masthead--item">
				<div className="ws-masthead__inner">
					<p className="ws-masthead__kicker">
						<Link href="/">Design workspace</Link> / Candidates
					</p>
					<h1 className="ws-masthead__title">Candidates from other projects</h1>
					<p className="ws-masthead__lead">
						{total} components already built elsewhere at NICE that are not in the design system.
						The scan reads the code; whether something belongs in the design system is the
						team’s call.
					</p>
				</div>
			</header>

			<div className="ws-page ws-page--item">
				{scanned === "1" && (
					<p className="ws-notice" role="status">
						Scanned again from the latest code. What the team has decided about each component
						is unchanged.
					</p>
				)}
				{scanned === "offline" && (
					<p className="ws-notice ws-notice--error" role="alert">
						At least one project could not be reached, so its list is from the copy fetched
						earlier. Check the connection and try again.
					</p>
				)}
				{scanned === "failed" && (
					<p className="ws-notice ws-notice--error" role="alert">
						The scan did not finish. Ask Kiro to “scan for candidates again” and it will say why.
					</p>
				)}

				<form className="ws-confirm__actions" method="post" action="/api/candidates"
					data-loading-message="Scanning. This can take a minute or two."
				>
					<button type="submit" className="ws-button ws-button--dark">
						Scan again
					</button>
					<span>
						{registers.length === 0
							? "Fetches each project from git and lists its components."
							: `Last scanned ${oldest === 0 ? "today" : oldest === 1 ? "yesterday" : `${oldest} days ago`}. Scanning fetches the latest code and can take a minute or two.`}
					</span>
				</form>

				<p className="ws-empty">
					To act on one, ask Kiro: “put Testimonial forward as a candidate, because…”, “rule out
					ProductCard”, or “bring Testimonial in from the website as a sketch”.
				</p>

				<CandidateRegisters registers={registers} />

				{registers.length === 0 && (
					<p className="ws-empty">Nothing has been scanned yet.</p>
				)}
			</div>
		</>
	);
}
