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
					alt="Alcalix System Inc."
					width={198}
					height={48}
					className="brand-logo-img"
					priority={true}
				/>
			</Link>
		</div>
	);
};

export default Logo;
