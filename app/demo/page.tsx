import { Box } from "@mui/material";
import BasicTabs from "./demo.component";

export default function DemoPage() {
    return (
        <Box

            sx={{
                minHeight: "100vh",
                color: "text.primary",
                padding: 4
            }}
        >
            <BasicTabs
                paramKey="some"
                tabs={
                    [
                        { label: "Tab 1", value: "Tab 1 Content" },
                        { label: "Tab 2", value: "Tab 2 Content" }
                    ]
                }

            />
        </Box>
    )

};
