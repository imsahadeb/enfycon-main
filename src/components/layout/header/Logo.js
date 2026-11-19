"use client";

import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";

const Logo = () => {
	return (
		<div className="site_logo">
			<Link className="logo" href="/">
				<Image
					src={siteConfig.logoLight}
					alt="Alcalix"
					width={260}
					height={56}
					className="brand-logo-img"
					priority={true}
				/>
			</Link>
		</div>
	);
};

export default Logo;
