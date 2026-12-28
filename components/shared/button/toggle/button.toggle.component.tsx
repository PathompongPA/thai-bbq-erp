"use client"

import { Manufacturing_Status_value } from "@/app/(home)/manufacturing/page";
import { Box, Button } from "@mui/material"
import type { SvgIconComponent } from "@mui/icons-material"
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ButtonToggleStatusType = {
    title: string
    value: Manufacturing_Status_value | string
    searchName?: "status" | "type" | "filter" | "category" | "priority" | "query" | "order" | "search" | "page" | "id" | "tab" | "material"
    searchValue?: string
    icon?: SvgIconComponent
}

export default function ButtonToggleSearchParam({ searchName = "status", searchValue, title, value, icon: Icon }: ButtonToggleStatusType) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const values = searchParams.getAll(searchName);
    const selected = values.includes(value ?? "padding");

    const isActive = values.length === 0 || searchValue === value

    const handleToggle = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (!selected) {
            params.set(searchName, value ?? "padding");
        }
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, {
            scroll: false,
        });
    };

    return (
        <Box sx={{ width: "fit-content" }}>
            <Button
                variant="contained"
                color={isActive ? "primary" : "inherit"}
                sx={{
                    opacity: isActive ? 1 : .3,
                    textWrap: 'nowrap',
                }}
                onClick={handleToggle}
            >
                {Icon && <Icon sx={{ mr: 1 }} fontSize="small" />}
                {title}
            </Button>
        </Box>
    )

};
