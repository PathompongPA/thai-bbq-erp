import AutoBreadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs.component";
import { Stack } from "@mui/material";
import { ReactNode } from "react";

export default function LayoutManufacturing({ children }: { children: ReactNode }) {
    return (
        <Stack sx={{ padding: 2, height: "100%" }} spacing={2}>
            <AutoBreadcrumbs />
            {children}
        </Stack>
    )

};
