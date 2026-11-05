import { Prisma } from "@/generated/prisma/client";
import { Grid, Stack, Typography } from "@mui/material";
import EditAttributeValueButton from "./edit.attribute.value.button";
import ChipToggleActive from "@/components/shared/button/chip/chip.toggle.active.button";
import { toggleActiveAttributeValue } from "@/action/attribute.value.action";
import EmptyResult from "@/components/shared/search/empty.result.search.component";
type prop = {
    attributeValues: Prisma.AttributeValueGetPayload<{
        include: {
            attribute: true
        }
    }>[] | null
}
export default function AttributeValues({ attributeValues }: prop) {
    return (
        <Grid container columns={{ xs: 2, md: 5 }} spacing={1} sx={{ width: "100%" }}>
            {attributeValues?.length === 0 ?
                <EmptyResult /> :
                attributeValues?.map((_attributeValue, key) => {
                    const isActive = _attributeValue.isActive
                    return (
                        <Grid size={1} container columns={1} key={key}
                            sx={{
                                bgcolor: isActive ? "divider" : 'action.main',
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                                padding: 2
                            }}>
                            <Grid size={1}>
                                <Typography variant="h6" color={isActive ? "textPrimary" : "textDisabled"}> {_attributeValue.value} </Typography>
                                <Typography variant="subtitle2" color="textDisabled">({_attributeValue.code}) </Typography>
                            </Grid>
                            <Grid size={1} spacing={1}>
                                <Stack spacing={1}>
                                    <EditAttributeValueButton attributeValue={_attributeValue} />
                                    <ChipToggleActive
                                        id={Number(_attributeValue.id)}
                                        name={"attributeValueId"}
                                        isActive={_attributeValue.isActive}
                                        onSubmit={toggleActiveAttributeValue}
                                    />
                                </Stack>
                            </Grid>
                        </Grid>
                    )
                })}
        </Grid>
    )

};
