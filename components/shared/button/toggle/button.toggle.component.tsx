"use client"

import { Box, Button } from "@mui/material"
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ButtonToggleStatusType = {
    title: string
    value: string
    searchName?: "status"
    searchValue?: string
}

export default function ButtonToggleSearchParam({ searchName = "status", searchValue, title, value }: ButtonToggleStatusType) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const values = searchParams.getAll(searchName);
    const selected = values.includes(value);

    const isActive = values.length === 0 || searchValue === value

    const handleToggle = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (selected) {
            params.delete(searchName);
        } else {
            params.set(searchName, value);
        }
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, {
            scroll: false,
        });
    };

    return (
        <Box>
            <Button
                variant={isActive ? "contained" : "outlined"}
                onClick={handleToggle}>{title}</Button>
        </Box>
    )

};
