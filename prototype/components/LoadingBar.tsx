import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

/** Wait this long before showing the bar, so quick pages do not flicker */
const SHOW_AFTER = 150;
/** Tell screen reader users only when the wait is noticeable */
const ANNOUNCE_AFTER = 1000;
/** Show the written label only for waits long enough to wonder about */
const LABEL_AFTER = 2000;
/** After this, reassure people that nothing is stuck */
const STILL_AFTER = 8000;

const STILL_MESSAGE = "Still loading. A page can take a while the first time it opens.";

/**
 * Shows that a click has registered: the cursor changes at once, then a slim bar
 * runs along the top of the window while the next page loads. It moves quickly at
 * first and slows towards the end, then completes and fades when the page arrives.
 * Links, forms and page changes are covered; tab switches on the home page are not
 * (they are instant). The bar sits in the browser's top layer, so it never moves or
 * covers the page in normal flow and needs no stacking order.
 */
export const LoadingBar = () => {
	const router = useRouter();
	const barRef = useRef<HTMLDivElement>(null);
	const fillRef = useRef<HTMLSpanElement>(null);
	const [label, setLabel] = useState("Loading");
	const [showLabel, setShowLabel] = useState(false);
	const [announcement, setAnnouncement] = useState("");

	useEffect(() => {
		const bar = barRef.current;
		const fill = fillRef.current;
		if (!bar || !fill) return;
		// React 18 does not know the popover attribute, so set it here
		bar.setAttribute("popover", "manual");
		const canPop = "showPopover" in bar;
		const isOpen = () => canPop && bar.matches(":popover-open");
		const stillMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

		let busy = false;
		let timers: number[] = [];
		let progress: Animation | null = null;
		let finishing: Animation[] = [];

		const clearTimers = () => {
			timers.forEach((id) => window.clearTimeout(id));
			timers = [];
		};

		const reset = () => {
			progress?.cancel();
			finishing.forEach((animation) => animation.cancel());
			progress = null;
			finishing = [];
			if (isOpen()) bar.hidePopover();
			setShowLabel(false);
		};

		const show = () => {
			if (!canPop || isOpen()) return;
			bar.showPopover();
			if (stillMotion()) return;
			// Quick start, long slow tail: never quite reaches the end on its own
			progress = fill.animate(
				[
					{ transform: "scaleX(0)" },
					{ transform: "scaleX(0.3)", offset: 0.05 },
					{ transform: "scaleX(0.6)", offset: 0.25 },
					{ transform: "scaleX(0.92)" }
				],
				{ duration: 20000, easing: "cubic-bezier(0.1, 0.5, 0.3, 1)", fill: "forwards" }
			);
		};

		const stop = () => {
			if (!busy) return;
			busy = false;
			clearTimers();
			document.documentElement.removeAttribute("data-ws-loading");
			setAnnouncement("");
			if (!isOpen() || stillMotion()) {
				reset();
				return;
			}
			// Run to the end from wherever it got to, then fade away
			const from = getComputedStyle(fill).transform;
			progress?.cancel();
			progress = null;
			const complete = fill.animate([{ transform: from }, { transform: "scaleX(1)" }], {
				duration: 200,
				easing: "ease-out",
				fill: "forwards"
			});
			const fade = bar.animate([{ opacity: 1 }, { opacity: 0 }], {
				delay: 180,
				duration: 250,
				easing: "ease-in",
				fill: "forwards"
			});
			finishing = [complete, fade];
			fade.finished.then(reset).catch(() => undefined);
		};

		const start = (message = "Loading") => {
			if (busy) return;
			reset();
			busy = true;
			setLabel(message);
			// Immediate feedback: the cursor shows something is happening
			document.documentElement.setAttribute("data-ws-loading", "");
			timers.push(
				window.setTimeout(show, SHOW_AFTER),
				window.setTimeout(() => setAnnouncement(message), ANNOUNCE_AFTER),
				window.setTimeout(() => setShowLabel(true), LABEL_AFTER),
				window.setTimeout(() => {
					setLabel(STILL_MESSAGE);
					setAnnouncement(STILL_MESSAGE);
				}, STILL_AFTER)
			);
		};

		const onRouteStart = (_url: string, { shallow }: { shallow: boolean }) => {
			if (!shallow) start();
		};

		// Plain links that are not handled by the router (screenshots, API pages)
		const onClick = (event: MouseEvent) => {
			if (event.defaultPrevented || event.button !== 0) return;
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			const link = (event.target as Element | null)?.closest?.("a[href]");
			if (!(link instanceof HTMLAnchorElement)) return;
			if (link.target && link.target !== "_self") return;
			if (link.hasAttribute("download")) return;
			const url = new URL(link.href, window.location.href);
			if (url.origin !== window.location.origin) return;
			// Jumping within the same page loads nothing
			if (url.pathname === window.location.pathname && url.search === window.location.search) return;
			start();
		};

		// Forms post a full page; one can name its own wait in data-loading-message
		const onSubmit = (event: SubmitEvent) => {
			const form = event.target;
			if (!(form instanceof HTMLFormElement) || event.defaultPrevented) return;
			if (busy) {
				// A second press would send it twice
				event.preventDefault();
				return;
			}
			start(form.dataset.loadingMessage || "Loading");
		};

		// Coming back with the browser's back button can restore a page mid-load
		const onPageShow = (event: PageTransitionEvent) => {
			if (!event.persisted) return;
			busy = false;
			clearTimers();
			document.documentElement.removeAttribute("data-ws-loading");
			setAnnouncement("");
			reset();
		};

		router.events.on("routeChangeStart", onRouteStart);
		router.events.on("routeChangeComplete", stop);
		router.events.on("routeChangeError", stop);
		document.addEventListener("click", onClick);
		document.addEventListener("submit", onSubmit);
		window.addEventListener("pageshow", onPageShow);

		return () => {
			router.events.off("routeChangeStart", onRouteStart);
			router.events.off("routeChangeComplete", stop);
			router.events.off("routeChangeError", stop);
			document.removeEventListener("click", onClick);
			document.removeEventListener("submit", onSubmit);
			window.removeEventListener("pageshow", onPageShow);
			clearTimers();
			document.documentElement.removeAttribute("data-ws-loading");
			reset();
		};
	}, [router.events]);

	return (
		<>
			<div ref={barRef} className="ws-loading" aria-hidden="true">
				<span ref={fillRef} className="ws-loading__fill" />
				<span className={`ws-loading__label${showLabel ? " ws-loading__label--shown" : ""}`}>
					{label}
				</span>
			</div>
			<p className="visually-hidden" role="status">
				{announcement}
			</p>
		</>
	);
};
