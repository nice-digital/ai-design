import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";

/** Wait this long before showing the bar, so quick pages do not flicker */
const SHOW_AFTER = 150;
/** Tell screen reader users only when the wait is noticeable */
const ANNOUNCE_AFTER = 1000;
/** After this, reassure people that nothing is stuck */
const STILL_AFTER = 8000;

const STILL_MESSAGE = "Still loading. A page can take a while the first time it opens.";

/**
 * Shows that a click has registered: the cursor changes at once, then a thin bar
 * with a short label appears at the top of the window while the next page loads.
 * Covers links, the tabs' address changes are ignored (they are instant), and forms.
 * The bar sits in the browser's top layer, so it never pushes or covers the page in
 * normal flow and needs no stacking order.
 */
export const LoadingBar = () => {
	const router = useRouter();
	const barRef = useRef<HTMLDivElement>(null);
	const timers = useRef<number[]>([]);
	const busy = useRef(false);
	const [label, setLabel] = useState("Loading");
	const [announcement, setAnnouncement] = useState("");

	useEffect(() => {
		const bar = barRef.current;
		// React 18 does not know the popover attribute, so set it here
		bar?.setAttribute("popover", "manual");
		const canPop = Boolean(bar && "showPopover" in bar);

		const clearTimers = () => {
			timers.current.forEach((id) => window.clearTimeout(id));
			timers.current = [];
		};

		const stop = () => {
			busy.current = false;
			clearTimers();
			document.documentElement.removeAttribute("data-ws-loading");
			setAnnouncement("");
			if (canPop && bar?.matches(":popover-open")) bar.hidePopover();
		};

		const start = (message = "Loading") => {
			if (busy.current) return;
			busy.current = true;
			setLabel(message);
			// Immediate feedback: the cursor shows something is happening
			document.documentElement.setAttribute("data-ws-loading", "");
			timers.current.push(
				window.setTimeout(() => {
					if (canPop && bar && !bar.matches(":popover-open")) bar.showPopover();
				}, SHOW_AFTER),
				window.setTimeout(() => setAnnouncement(message), ANNOUNCE_AFTER),
				window.setTimeout(() => {
					setLabel(STILL_MESSAGE);
					setAnnouncement(STILL_MESSAGE);
				}, STILL_AFTER)
			);
		};

		const onRouteStart = (_url: string, { shallow }: { shallow: boolean }) => {
			if (!shallow) start();
		};

		// Plain links that leave the app (screenshots, design system pages)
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
			if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
			start();
		};

		// Forms post a full page; one can name its own wait in data-loading-message
		const onSubmit = (event: SubmitEvent) => {
			const form = event.target;
			if (!(form instanceof HTMLFormElement) || event.defaultPrevented) return;
			if (busy.current) {
				// A second press would send it twice
				event.preventDefault();
				return;
			}
			start(form.dataset.loadingMessage || "Loading");
		};

		// Coming back with the browser's back button can restore a page mid-load
		const onPageShow = (event: PageTransitionEvent) => {
			if (event.persisted) stop();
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
			stop();
		};
	}, [router.events]);

	return (
		<>
			<div ref={barRef} className="ws-loading" aria-hidden="true">
				<span className="ws-loading__track">
					<span className="ws-loading__sweep" />
				</span>
				<span className="ws-loading__label">{label}</span>
			</div>
			<p className="visually-hidden" role="status">
				{announcement}
			</p>
		</>
	);
};
