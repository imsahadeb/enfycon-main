"use client";

import { useEffect, useState } from "react";

const useIsSticky = (threshold = 40, enabled = true) => {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		if (!enabled) {
			setIsScrolled(false);
			return;
		}

		const handleScroll = () => {
			const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
			setIsScrolled(scrollTop > threshold);
		};

		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [threshold, enabled]);

	return isScrolled;
};

export default useIsSticky;
