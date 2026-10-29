import { Box } from "@mui/material"

type prop = {
    params: Promise<{
        variantId: number
    }>
}
export default async function MaterialVariantPage({ params }: prop) {
    const { variantId } = await params

    return (
        <Box>{variantId}</Box>
    )

};
