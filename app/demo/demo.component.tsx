"use client";

import * as React from "react";
import {
    Box,
    Tabs,
    Tab,
} from "@mui/material";
import {
    usePathname,
    useRouter,
    useSearchParams,
} from "next/navigation";

interface TabItem {
    label: string;
    value: string;
}

interface BasicTabsProps {
    paramKey: string;
    tabs: TabItem[];
}

export default function Demo({
    paramKey,
    tabs,
}: BasicTabsProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Default เป็น all
    const currentValue = searchParams.get(paramKey) || "all";

    const handleChange = (
        event: React.SyntheticEvent,
        newValue: string
    ) => {
        const params = new URLSearchParams(searchParams.toString());

        if (currentValue === newValue) {
            // กดซ้ำ กลับไป all
            params.delete(paramKey);
        } else if (newValue === "all") {
            params.delete(paramKey);
        } else {
            params.set(paramKey, newValue);
        }

        const queryString = params.toString();

        router.replace(
            queryString
                ? `${pathname}?${queryString}`
                : pathname,
            { scroll: false }
        );
    };

    return (
        <Box sx={{ width: "100%" }}>
            <Tabs
                value={currentValue}
                onChange={handleChange}
                aria-label="status tabs"
                variant="scrollable"
                sx={{
                    paddingBottom: 2,
                    "& .MuiTabs-indicator": {
                        height: 2,
                    },
                }}
            >
                {tabs.map((tab) => (
                    <Tab
                        key={tab.value}
                        label={tab.label}
                        value={tab.value}
                        disableRipple
                        sx={{
                            textTransform: "none",
                            fontWeight: 500,
                            minHeight: 48,
                        }}
                    />
                ))}
            </Tabs>
        </Box>
    );
}
