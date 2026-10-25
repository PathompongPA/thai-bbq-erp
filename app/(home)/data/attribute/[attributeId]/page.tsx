import { getAttribute } from "@/action/attribute.action"
import HeaderSession from "@/components/shared/session/header.session.component"
import Session from "@/components/shared/session/session.component"
import { Box } from "@mui/material"
import CreateAttributeValueButton from "./create.attribute.value.component"
import AttributeValues from "./list.attribute.value.component"
import { getAttributeValues } from "@/action/attribute.value.action"
import EditAttributeButton from "./edit.attbuite.button"

type prop = {
    params: Promise<{
        attributeId: number
    }>
}
export default async function AttributeDetailPage({ params }: prop) {
    const { attributeId } = await params
    const attribute = await getAttribute(Number(attributeId))
    const attributeValues = await getAttributeValues(Number(attributeId))

    const title = `${attribute?.name ?? " - "}`
    const subtitle = `${attribute?.code ?? " - "}`
    const titleSession = `${attributeValues.length} รายการ`
    return (
        <Box>
            <HeaderSession
                title={title}
                subTitle={subtitle}
                button={
                    <EditAttributeButton
                        attribute={attribute}
                    />}
            />
            <Session
                title={titleSession}
                button={
                    <CreateAttributeValueButton
                        attributeId={attributeId}
                        attribute={attribute}
                    />
                } >
                <AttributeValues
                    attributeValues={attributeValues}
                />
            </Session>
        </Box>
    )
};
