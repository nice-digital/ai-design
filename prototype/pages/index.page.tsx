import type { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useRef, useState, type KeyboardEvent } from "react";

import { CandidateRegisters } from "../components/CandidateList";
import { Ledger } from "../components/Ledger";
import {
	getCandidateRegisters,
	getDesigns,
	getSketchbooks,
	getSketches,
	type CandidateRegister,
	type Item,
	type Sketchbook
} from "../lib/workspace";

interface HomeProps {
	designs: Item[];
	sketches: Item[];
	sketchbooks: Sketchbook[];
	candidates: { total: number; proposed: number; projects: string[] };
	registers: CandidateRegister[];
	/** Name of something just deleted from its page */
	deleted: string;
	/** Which tab is open */
	view: View;
}

const views = ["designs", "patterns", "sketches", "candidates"] as const;
type View = (typeof views)[number];

export const getServerSideProps: GetServerSideProps<HomeProps> = async ({ query }) => {
	const registers = getCandidateRegisters();
	const all = registers.flatMap((register) => register.candidates);
	return {
		props: {
			designs: getDesigns(),
			sketches: getSketches(),
			sketchbooks: getSketchbooks(),
			registers,
			view: views.find((v) => v === query.view) ?? "designs",
			deleted: typeof query.deleted === "string" ? query.deleted.slice(0, 80) : "",
			candidates: {
				total: all.length,
				proposed: all.filter((c) => c.triage === "candidate").length,
				projects: registers.map((register) => register.projectName)
			}
		}
	};
};

const matches = (item: Item, text: string) =>
	`${item.title} ${item.description}`.toLowerCase().includes(text.trim().toLowerCase());

const needsAttention = (item: Item) => ["failed", "stale"].includes(item.status.state);
/** Rules pass, or nothing run yet, but the browser checks have not run */
const notFullyChecked = (item: Item) => ["partly", "unchecked"].includes(item.status.state);

type Show = "all" | "attention" | "unchecked";

export default function Home({
	designs,
	sketches,
	sketchbooks,
	candidates,
	registers,
	deleted,
	view: initialView
}: HomeProps) {
	const router = useRouter();
	const [view, setView] = useState<View>(initialView);
	const [text, setText] = useState("");
	const [show, setShow] = useState<Show>("all");
	const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

	const patterns = sketches.filter((item) => item.type === "pattern");
	const components = sketches.filter((item) => item.type !== "pattern");
	const everything = [...designs, ...sketches];
	const needWork = everything.filter(needsAttention).length;
	const notChecked = everything.filter(notFullyChecked).length;

	const keep = (item: Item) =>
		matches(item, text) &&
		(show === "all" ||
			(show === "attention" && needsAttention(item)) ||
			(show === "unchecked" && notFullyChecked(item)));
	const shown = {
		designs: designs.filter(keep),
		patterns: patterns.filter(keep),
		sketches: components.filter(keep)
	};
	const filtering = text.trim() !== "" || show !== "all";

	const inBook = (id: string) => shown.sketches.filter((item) => item.sketchbook === id);
	const loose = shown.sketches.filter(
		(item) => !sketchbooks.some((book) => book.id === item.sketchbook)
	);
	const emptyBooks = sketchbooks.filter(
		(book) => components.every((item) => item.sketchbook !== book.id)
	);

	const tabs: { id: View; label: string; count: number | null }[] = [
		{ id: "designs", label: "Designs", count: filtering ? shown.designs.length : designs.length },
		{ id: "patterns", label: "Patterns", count: filtering ? shown.patterns.length : patterns.length },
		{ id: "sketches", label: "Sketches", count: filtering ? shown.sketches.length : components.length },
		{ id: "candidates", label: "Candidates", count: null }
	];

	const choose = (next: View, focus = false) => {
		setView(next);
		// Keep the open tab in the address so it can be shared and survives a refresh
		router.replace({ pathname: "/", query: next === "designs" ? {} : { view: next } }, undefined, {
			shallow: true,
			scroll: false
		});
		if (focus) tabRefs.current[next]?.focus();
	};

	const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		const last = tabs.length - 1;
		const target =
			event.key === "ArrowRight"
				? index === last ? 0 : index + 1
				: event.key === "ArrowLeft"
				? index === 0 ? last : index - 1
				: event.key === "Home"
				? 0
				: event.key === "End"
				? last
				: -1;
		if (target < 0) return;
		event.preventDefault();
		choose(tabs[target].id, true);
	};

	const total = view === "candidates" ? 0 : shown[view].length;

	return (
		<>
			<Head>
				<title>NICE design workspace</title>
			</Head>

			<header className="ws-masthead">
				<div className="ws-masthead__inner">
					<p className="ws-masthead__kicker">NICE Design System</p>
					<h1 className="ws-masthead__title">Design workspace</h1>
					<p className="ws-masthead__lead">
						Sketches, patterns and designs built in code from the design system. Describe what
						you want in Kiro; look at the result here.
					</p>
				</div>
			</header>

			<div className="ws-page">
				{deleted && (
					<p className="ws-notice" role="status">
						Deleted: {deleted}.
					</p>
				)}

				<div className="ws-tabs" role="tablist" aria-label="What to look at">
					{tabs.map((tab, index) => (
						<button
							key={tab.id}
							ref={(el) => {
								tabRefs.current[tab.id] = el;
							}}
							type="button"
							role="tab"
							id={`tab-${tab.id}`}
							aria-selected={view === tab.id}
							aria-controls={`panel-${tab.id}`}
							tabIndex={view === tab.id ? 0 : -1}
							className="ws-tabs__tab"
							onClick={() => choose(tab.id)}
							onKeyDown={(event) => onTabKey(event, index)}
						>
							{tab.label}
							{tab.count !== null && <span className="ws-tabs__count">{tab.count}</span>}
						</button>
					))}
				</div>

				{view !== "candidates" && (
					<div className="ws-filter">
						<div className="ws-filter__field">
							<label htmlFor="ws-filter-text">Filter {view} by name or description</label>
							<input
								id="ws-filter-text"
								type="search"
								value={text}
								onChange={(event) => setText(event.target.value)}
								autoComplete="off"
							/>
						</div>
						<fieldset className="ws-filter__show">
							<legend>Show</legend>
							<div className="ws-filter__options">
								{(
									[
										["all", "Everything"],
										["attention", `Needs attention (${needWork})`],
										["unchecked", `Not fully checked (${notChecked})`]
									] as const
								).map(([value, label]) => (
									<div className="ws-filter__check" key={value}>
										<input
											id={`ws-show-${value}`}
											type="radio"
											name="ws-show"
											value={value}
											checked={show === value}
											onChange={() => setShow(value)}
										/>
										<label htmlFor={`ws-show-${value}`}>{label}</label>
									</div>
								))}
							</div>
						</fieldset>
						<p className="ws-filter__count" role="status">
							{filtering
								? `Showing ${total} of ${
										view === "designs" ? designs.length : view === "patterns" ? patterns.length : components.length
								  }`
								: ""}
							{filtering && (
								<>
									{" "}
									<button
										type="button"
										className="ws-linkbutton"
										onClick={() => {
											setText("");
											setShow("all");
										}}
									>
										Clear filters
									</button>
								</>
							)}
						</p>
					</div>
				)}

				<div role="tabpanel" id={`panel-${view}`} aria-labelledby={`tab-${view}`} tabIndex={0} className="ws-panel">
					<h2 className="visually-hidden">{tabs.find((tab) => tab.id === view)?.label}</h2>
					{view === "designs" && (
						<>
							<p className="ws-panel__intro">
								Pages and flows built only from the design system and ready sketches.
							</p>
							<Ledger
								items={shown.designs}
								empty={
									filtering
										? "No designs match."
										: "No designs yet. In Kiro, try: “Design a page that lists guidance with filters”."
								}
							/>
						</>
					)}

					{view === "patterns" && (
						<>
							<p className="ws-panel__intro">
								Larger pieces composed from several components, reusable across designs.
							</p>
							<Ledger
								items={shown.patterns}
								empty={
									filtering
										? "No patterns match."
										: "No patterns yet. In Kiro, try: “Make a pattern for a search box with filters and a results summary”."
								}
							/>
						</>
					)}

					{view === "sketches" && (
						<>
							<p className="ws-panel__intro">Ideas for components the design system does not have yet.</p>
							{sketchbooks.map((book) => {
								const inThis = inBook(book.id);
								if (inThis.length === 0) return null;
								return (
									<div className="ws-book" key={book.id}>
										<div className="ws-book__head">
											<h3>
												<Link href={`/workspace/sketchbook/${book.id}`}>{book.name}</Link>
											</h3>
											<p>
												Sketchbook, {inThis.length} {inThis.length === 1 ? "sketch" : "sketches"}
												{book.description && `. ${book.description}`}
											</p>
										</div>
										<Ledger items={inThis} empty="" level={4} />
									</div>
								);
							})}
							{(loose.length > 0 || (sketchbooks.length === 0 && !filtering)) && (
								<div className="ws-book">
									{sketchbooks.length > 0 && (
										<div className="ws-book__head">
											<h3>Not in a sketchbook</h3>
										</div>
									)}
									<Ledger
										level={sketchbooks.length > 0 ? 4 : 3}
										items={loose}
										empty="No sketches yet. In Kiro, try: “Sketch a toggle for turning email alerts on and off”."
									/>
								</div>
							)}
							{filtering && shown.sketches.length === 0 && <p className="ws-empty">No sketches match.</p>}
							{!filtering && emptyBooks.length > 0 && (
								<p className="ws-empty">
									Empty sketchbooks:{" "}
									{emptyBooks.map((book, index) => (
										<span key={book.id}>
											{index > 0 && ", "}
											<Link href={`/workspace/sketchbook/${book.id}`}>{book.name}</Link>
										</span>
									))}
									.
								</p>
							)}
						</>
					)}

					{view === "candidates" && (
						<>
							<p className="ws-panel__intro">
								Components already built elsewhere at NICE that could join the design system.
							</p>
							{candidates.total === 0 ? (
								<p className="ws-empty">
									Nothing scanned yet. In Kiro, try: “What in the website could go into the design
									system?”
								</p>
							) : (
								<>
									<p className="ws-empty">
										{candidates.total} components found in {candidates.projects.join(" and ")},{" "}
										{candidates.proposed} put forward by the team so far. To scan again, use the{" "}
										<Link href="/workspace/candidates">candidates page</Link>.
									</p>
									<CandidateRegisters registers={registers} level={3} />
								</>
							)}
						</>
					)}
				</div>
			</div>
		</>
	);
}
