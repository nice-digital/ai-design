import Link from "next/link";

import type { Item } from "../lib/workspace";
import { StatusMark, formatDate } from "./StatusMark";

/**
 * One compact row per sketch, pattern or design: name, one line of description,
 * result, and two actions. Everything else sits behind "More detail".
 */
export const Ledger = ({
	items,
	empty,
	level = 3
}: {
	items: Item[];
	empty: string;
	/** Heading level for each row title, so the page outline stays in order */
	level?: 3 | 4;
}) => {
	const Heading = `h${level}` as const;
	return items.length === 0 ? (
		<p className="ws-empty">{empty}</p>
	) : (
		<ul className="ws-ledger">
			{items.map((item) => {
				const latest = item.decisions[0];
				const hasMore =
					Boolean(item.prompt) ||
					Boolean(latest) ||
					Boolean(item.source) ||
					item.experimental.length > 0 ||
					(item.type === "pattern" && item.parts.length > 0) ||
					item.status.state === "partly";
				return (
					<li className="ws-entry" key={`${item.kind}-${item.slug}`}>
						<div className="ws-entry__main">
							<Heading className="ws-entry__title">
								<Link href={item.url}>{item.title}</Link>
							</Heading>
							{item.description && <p className="ws-entry__description">{item.description}</p>}
							<p className="ws-entry__meta">
								<StatusMark status={item.status} compact />
								{item.kind === "sketch" && (
									<span className="ws-entry__fact">
										{item.stage === "ready" ? "Ready to use in designs" : "Not yet usable in designs"}
									</span>
								)}
								{item.experimental.length > 0 && (
									<span className="ws-entry__fact">Uses sketches not yet in the design system</span>
								)}
							</p>

							{hasMore && (
								<details className="ws-more">
									<summary>
										More detail
										<span className="visually-hidden">: {item.title}</span>
									</summary>
									<div className="ws-more__body">
										{item.status.state === "partly" && (
											<p className="ws-entry__fact">
												Passes the rules, not yet tested in a browser.
											</p>
										)}
										{item.kind === "sketch" && item.hasHandover && (
											<p className="ws-entry__fact">Packaged for the design system team.</p>
										)}
										{item.type === "pattern" && item.parts.length > 0 && (
											<p className="ws-entry__fact">
												Made from:{" "}
												{item.parts.map((part, index) => (
													<span key={part.href}>
														{index > 0 && ", "}
														{part.from === "design-system" ? (
															<a href={part.href}>{part.name}</a>
														) : (
															<>
																<Link href={part.href}>{part.name}</Link> (sketch)
															</>
														)}
													</span>
												))}
											</p>
										)}
										{item.experimental.length > 0 && (
											<p className="ws-entry__fact">
												Uses {item.experimental.length === 1 ? "a component" : "components"} not yet
												in the design system: {item.experimental.join(", ")}.
											</p>
										)}
										{item.source && (
											<p className="ws-entry__fact">Brought in from {item.source.split(":")[0]}.</p>
										)}
										{item.prompt && (
											<>
												<span className="ws-label">The request that made this</span>
												<blockquote className="ws-more__quote">{item.prompt}</blockquote>
											</>
										)}
										{latest && (
											<p className="ws-entry__decision">
												<span className="ws-label">Latest decision</span> {latest.decision}{" "}
												<span className="ws-entry__when">
													{latest.who}, {formatDate(latest.date)}
												</span>
											</p>
										)}
									</div>
								</details>
							)}
						</div>

						<div className="ws-entry__side">
							<Link className="ws-button ws-button--dark ws-entry__open" href={item.url}>
								Open
								<span className="visually-hidden"> {item.title}</span>
							</Link>
							<Link className="ws-entry__more" href={`/workspace/${item.kind}/${item.slug}`}>
								Checks and decisions
								<span className="visually-hidden"> for {item.title}</span>
							</Link>
							{item.figma && (
								<a className="ws-entry__more" href={item.figma}>
									See in Figma
									<span className="visually-hidden">: {item.title}</span>
								</a>
							)}
						</div>
					</li>
				);
			})}
		</ul>
	);
};
