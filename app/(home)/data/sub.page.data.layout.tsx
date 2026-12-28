import { SvgIconComponent } from "@mui/icons-material"
import { Box, Stack, Typography } from "@mui/material"
import React from "react"

export type Sub_page_data_type = {
    title: string
    subtitle: string
    children?: React.ReactNode
    buttonCreate?: React.ReactNode
    Icon?: SvgIconComponent
}
export default function LayoutSubPageData({ buttonCreate, children, title, subtitle, Icon }: Sub_page_data_type) {
    return (
        <Box
            component={Stack}
            sx={{
                gap: 2,
                position: "sticky",
                height: "100%",
                minHeight: 0,
                top: 0,
            }}
        >
            <Stack
                direction={"row"}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Stack
                    direction={"row"}
                    spacing={2}
                    sx={{ alignItems: "center" }}
                >
                    {Icon &&
                        <Stack sx={{ padding: 4, bgcolor: "main.primary", borderRadius: 4 }}>
                            <Icon fontSize="large" />
                        </Stack>
                    }

                    <Stack spacing={1}>
                        <Typography variant="h5" >
                            {title}
                        </Typography>
                        <Typography
                            variant="subtitle2"
                            color="textDisabled"
                        >
                            {subtitle}
                        </Typography>
                    </Stack>
                </Stack>

                <Stack>

                    {buttonCreate}
                </Stack>

            </Stack>

            <Stack
                sx={{
                    height: "100%",
                    minHeight: 0,
                }}
                spacing={2}
            >
                {children}
            </Stack>

        </Box>
    )

};
