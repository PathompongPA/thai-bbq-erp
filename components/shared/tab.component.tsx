
"use client";

import * as React from "react";
import { Box, Tabs, Tab } from "@mui/material";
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

export default function BasicTabs({
    paramKey,
    tabs,
}: BasicTabsProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Default เป็น all โดยไม่ต้องมี Tab all
    const currentValue = searchParams.get(paramKey) ?? "all";

    const handleChange = (
        event: React.SyntheticEvent,
        newValue: string
    ) => {
        const params = new URLSearchParams(searchParams.toString());

        // กด Tab เดิมซ้ำ = กลับไป all
        if (currentValue === newValue) {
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
                value={currentValue === "all" ? false : currentValue}
                onChange={handleChange}
                aria-label="basic tabs"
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
                    />
                ))}
            </Tabs>
        </Box>
    );
}
