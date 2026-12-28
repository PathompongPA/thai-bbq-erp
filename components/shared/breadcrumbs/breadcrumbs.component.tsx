
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Breadcrumbs,
    Link as MuiLink,
    Typography,
} from "@mui/material";

function formatSegment(segment: string) {
    return decodeURIComponent(segment)
        // .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function AutoBreadcrumbs() {
    const pathname = usePathname();

    const segments = pathname.split("/").filter(Boolean);

    return (
        <Breadcrumbs
            aria-label="breadcrumb"
        >
            <MuiLink
                variant="caption"
                component={Link}
                href="/"
                color="primary"
                underline="always"
            >
                Home
            </MuiLink>

            {segments.map((segment, index) => {
                const href = "/" + segments.slice(0, index + 1).join("/");
                const linkHref =
                    segments[0] === "purchasing" &&
                    index === 1 &&
                    (segment === "request" || segment === "order")
                        ? `/purchasing?type=${segment}`
                        : href;
                const isLast = index === segments.length - 1;
                const label = formatSegment(segment);

                return isLast ? (
                    <Typography key={href} color="text.disable" variant="caption">
                        {label}
                    </Typography>
                ) : (
                    <MuiLink
                        key={href}
                        component={Link}
                        href={linkHref}
                        color="primary"
                        underline="always"
                        variant="caption"
                    >
                        {label}
                    </MuiLink>
                );
            })}
        </Breadcrumbs>
    );
}
