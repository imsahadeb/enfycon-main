const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.alcalix.com").replace(/\/$/, "");
const SITE_NAME = "Alcalix Systems Inc.";
const DEFAULT_TITLE = "Alcalix Systems Inc. | U.S. IT & Non-IT Staffing Solutions";
const DEFAULT_DESCRIPTION = "Alcalix Systems Inc. provides U.S. IT and Non-IT staffing solutions.";
const DEFAULT_OG_IMAGE = "/images/alcalix-og.jpg";

const DEFAULT_ICONS = {
    icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/logo/app-icons/favicon.svg", type: "image/svg+xml" },
        { url: "/logo/app-icons/png/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/logo/app-icons/png/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
        { url: "/logo/app-icons/png/apple-touch-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
};

export function constructMetadata({
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    image = DEFAULT_OG_IMAGE,
    icons = DEFAULT_ICONS,
    noIndex = false,
    canonicalUrl,
    type = "website",
    keywords = [],
} = {}) {
    const resolvedImage = image || DEFAULT_OG_IMAGE;
    const isDefaultImage = resolvedImage === DEFAULT_OG_IMAGE || resolvedImage === "/images/alcalix-og.png" || resolvedImage === "/images/og-image.jpg" || resolvedImage === "/images/og-image.png";

    return {
        title,
        description,
        applicationName: SITE_NAME,
        metadataBase: new URL(SITE_URL),
        openGraph: {
            title,
            description,
            url: canonicalUrl || "/",
            siteName: SITE_NAME,
            locale: "en_US",
            type,
            images: [
                {
                    url: resolvedImage,
                    ...(isDefaultImage ? { width: 1200, height: 630 } : {}),
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [resolvedImage],
            site: "@AlcalixInc",
            creator: "@AlcalixInc",
        },
        icons,
        manifest: "/manifest.webmanifest",
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                  },
              }
            : {
                  robots: {
                      index: true,
                      follow: true,
                  },
              }),
        ...(canonicalUrl && {
            alternates: {
                canonical: canonicalUrl,
            },
        }),
        keywords: keywords.length > 0 ? keywords : extractKeywords(`${title} ${description}`),
    };
}

const BASE_KEYWORDS = [
    "Alcalix",
    "Alcalix Systems Inc",
    "U.S. IT Staffing",
    "Non-IT Staffing",
    "Workforce Solutions",
    "Contract Staffing",
    "Direct Hire",
];

function extractKeywords(text) {
    if (!text) return BASE_KEYWORDS;

    const stopWords = new Set([
        "and", "the", "in", "of", "to", "a", "is", "for", "on", "with", "as", "by", "at", "an", "be", "this", "that", "from", "or", "alcalix",
        "empowering", "revolutionizing", "transforming", "enhancing", "streamlining", "modernizing", "delivering", "leveraging", "providing", "driving", "accelerating", "optimizing", "navigating", "focusing", "using", "helping", "building", "creating", "ensure", "offer"
    ]);

    const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter((word) => word.length > 3 && !stopWords.has(word));

    const lowerBaseKeywords = BASE_KEYWORDS.map((k) => k.toLowerCase());
    const uniqueKeywords = Array.from(new Set([...words, ...lowerBaseKeywords]));
    return uniqueKeywords.slice(0, 20);
}

export async function generateDynamicMetadata({
    params,
    items,
    resourceName = "Item",
    idParser = (id) => id,
    titleField = "title",
    descField = "desc",
    imageField = "image",
    keywordContext = "",
    idParamName = "id",
    basePath = "",
    canonicalBuilder,
}) {
    const resolvedParams = await params;
    const id = resolvedParams[idParamName];
    const parsedId = idParser(id);
    const item = items?.find(({ id: itemId }) => itemId === parsedId);

    if (!item) {
        return constructMetadata({
            title: `${resourceName} Not Found | Alcalix Systems Inc.`,
            description: `The requested ${resourceName.toLowerCase()} could not be found.`,
            noIndex: true,
        });
    }

    let keywordsText = "";
    if (typeof keywordContext === "function") {
        keywordsText = keywordContext(item);
    } else if (keywordContext) {
        keywordsText = keywordContext;
    } else {
        keywordsText = `${item[titleField]} ${item[descField]}`;
    }

    const computedCanonical = canonicalBuilder
        ? canonicalBuilder(resolvedParams, item)
        : item.canonicalUrl || (basePath ? `${basePath}/${id}` : undefined);

    return constructMetadata({
        title: item.metaTitle || `${item[titleField]} | Alcalix Systems Inc.`,
        description: item.metaDescription || item[descField] || `${resourceName} details for ${item[titleField]}`,
        image: item[imageField] || item.img || DEFAULT_OG_IMAGE,
        keywords: item.keywords && item.keywords.length > 0 ? item.keywords : extractKeywords(keywordsText),
        canonicalUrl: computedCanonical,
    });
}
