import { ScrollSmoother } from "@/libs/gsap.config";
import { usePathname, useRouter } from "next/navigation";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import useActiveLink from "@/hooks/useActiveLink";
import getNavItems from "@/libs/getNavItems";
import Image from "next/image";
import Link from "next/link";

const Navbar = ({ headerType, isStickyHeader }) => {
	const pathname = usePathname();
	const router = useRouter();
	const makeActiveLink = useActiveLink();
	const navItems = getNavItems();
	const homeNav = makeActiveLink(navItems.find((item) => item.id === 1));
	const aboutNav = makeActiveLink(navItems.find((item) => item.id === 2));
	const serviceNav = makeActiveLink(navItems.find((item) => item.id === 3));
	const industriesNav = makeActiveLink(navItems.find((item) => item.id === 4));
	const companyNav = makeActiveLink(navItems.find((item) => item.id === 6));
	const contactNav = makeActiveLink(navItems.find((item) => item.id === 7));
	const blogsNav = makeActiveLink(navItems.find((item) => item.id === 8));
	const handleScroll = (e, href) => {
		e.preventDefault();
		const [path, hash] = href.split("#");

		if (pathname === path) {
			const target = document.getElementById(hash);
			const smoother = ScrollSmoother.get();
			if (smoother && target) {
				smoother.scrollTo(target, true, "top 100");
			}
		} else {
			router.push(href);
		}
	};

	return (
		<div className="menu-area d-none d-lg-inline-flex align-items-center">
			<nav id="mobile-menu" className="mainmenu">
				<ul>
					{/* About Us */}
					<li className={aboutNav?.isActive ? "active current-menu-ancestor" : ""}>
						<Link href={aboutNav?.path ? aboutNav?.path : "/about"}>
							{aboutNav?.name ? aboutNav?.name : "About us"}
						</Link>
					</li>
					{/* Services */}
					<li
						className={`has-dropdown ${serviceNav?.isActive ? "current-menu-ancestor" : ""
							}`}
					>
						<Link href={serviceNav?.path ? serviceNav?.path : "#"}>
							{serviceNav?.name}
						</Link>
						<ul className="sub-menu mega-menu mega-menu-pages">
							<li>
								<div className="mega-menu-wrapper">
									{serviceNav?.submenu?.length
										? serviceNav?.submenu?.map((category, idx) => (
											<div key={idx} className="mega-menu-pages-single mega-menu-service-col">
												<div className="mega-menu-pages-single-inner">
													<h6 className="mega-menu-title">
														{category?.name}
													</h6>
													<div className="mega-menu-list">
														{category?.items?.length
															? category?.items?.map((item, idx2) => (
																<Link
																	key={idx2}
																	href={item?.path ? item?.path : "/"}
																	className="mega-menu-service-single"
																>
																	<span className="mega-menu-service-icon">
																		<i
																			className={item?.icon ? item?.icon : "tji-service-1"}
																		></i>
																	</span>
																	<span className="mega-menu-service-title">
																		{item?.name}
																	</span>
																	<span className="mega-menu-service-nav">
																		<i className="tji-arrow-right-long"></i>
																		<i className="tji-arrow-right-long"></i>
																	</span>
																</Link>
															))
															: ""}
													</div>
												</div>
											</div>
										))
										: ""}
								</div>
							</li>
						</ul>
					</li>

					{/* Industries */}
					<li
						className={`has-dropdown ${industriesNav?.isActive ? "current-menu-ancestor" : ""
							}`}
					>
						<Link href={industriesNav?.path ? industriesNav?.path : "#"}>
							{industriesNav?.name}
						</Link>
						<ul className="sub-menu mega-menu mega-menu-pages" style={{ width: "auto" }}>
							<li>
								<div className="mega-menu-wrapper">
									<div className="mega-menu-pages-single mega-menu-service-col" style={{ borderInlineStart: "none", width: "100%" }}>
										<div className="mega-menu-pages-single-inner" style={{ padding: "10px 20px" }}>
											<div className="mega-menu-list" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px 50px" }}>
												{industriesNav?.submenu?.length
													? industriesNav?.submenu?.map((item, idx) => (
														<Link
															key={idx}
															href={item?.path ? item?.path : "/"}
															className="mega-menu-service-single"
														>
															<span className="mega-menu-service-icon">
																<i
																	className={
																		item?.icon ? item?.icon : "tji-industry"
																	}
																></i>
															</span>
															<span className="mega-menu-service-title">
																{item?.name
																	? item?.name
																	: "Industry"}
															</span>
															<span className="mega-menu-service-nav">
																<i className="tji-arrow-right-long"></i>
																<i className="tji-arrow-right-long"></i>
															</span>
														</Link>
													))
													: ""}
											</div>
										</div>
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* Company */}
					<li
						className={`has-dropdown ${companyNav?.isActive ? "current-menu-ancestor" : ""
							}`}
						style={{ position: "relative" }}
					>
						<Link href={companyNav?.path ? companyNav?.path : "#"}>
							{companyNav?.name ? companyNav?.name : "Company"}
						</Link>
						<ul className="sub-menu mega-menu mega-menu-pages" style={{ width: "auto", left: "50%", transform: "translateX(-50%)" }}>
							<li>
								<div className="mega-menu-wrapper">
									<div className="mega-menu-pages-single mega-menu-service-col" style={{ borderInlineStart: "none" }}>
										<div className="mega-menu-pages-single-inner">
											<div className="mega-menu-list">
												{companyNav?.submenu?.length
													? companyNav?.submenu?.map((item, idx) => (
														<Link
															key={idx}
															href={item?.path ? item?.path : "/"}
															className="mega-menu-service-single"
															style={{ borderBottom: idx < companyNav?.submenu?.length - 1 ? "1px solid var(--tj-color-border-1)" : "none" }}
														>
															<span className="mega-menu-service-icon">
																<i
																	className={item?.icon ? item?.icon : "tji-service-1"}
																></i>
															</span>
															<span className="mega-menu-service-title">
																{item?.name}
															</span>
															<span className="mega-menu-service-nav">
																<i className="tji-arrow-right-long"></i>
																<i className="tji-arrow-right-long"></i>
															</span>
														</Link>
													))
													: ""}
											</div>
										</div>
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* Blogs */}
					<li
						className={`${blogsNav?.isActive ? "current-menu-ancestor" : ""
							}`}
					>
						<Link href={blogsNav?.path ? blogsNav?.path : "#"}>
							{blogsNav?.name}
						</Link>
					</li>
				</ul>
			</nav>
		</div>
	);
};

export default Navbar;
