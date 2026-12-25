const backToTopButton = document.querySelector(".back-to-top");

if (backToTopButton) {
	const SHOW_AFTER = 400;
	const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	function updateVisibility() {
		const isVisible = window.scrollY > SHOW_AFTER;
		backToTopButton.classList.toggle("is-visible", isVisible);
		backToTopButton.setAttribute("aria-hidden", String(!isVisible));
		backToTopButton.tabIndex = isVisible ? 0 : -1;
	}

	backToTopButton.addEventListener("click", () => {
		window.scrollTo({
			top: 0,
			behavior: prefersReducedMotion ? "auto" : "smooth",
		});
	});

	window.addEventListener("scroll", updateVisibility, { passive: true });
	updateVisibility();
}
