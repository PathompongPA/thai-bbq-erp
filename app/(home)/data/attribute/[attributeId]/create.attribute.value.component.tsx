import { createAttributeValue } from "@/action/attribute.value.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Prisma } from "@/generated/prisma/client";
import { TextField } from "@mui/material";

type prop = {
    attributeId: number,
    attribute: Prisma.AttributeGetPayload<{
        include: {
            variantAttribute: true,
            item_attribute: true,
            attributeValue: true
        }

    }> | null
}

export default function CreateAttributeValueButton({ attributeId, attribute }: prop) {
    return (
        <ButtonDialogForm onSubmit={createAttributeValue}>
            <TextField name="attributeId" value={attributeId} hidden />
            <TextField name="value" label={attribute?.name} />
            <TextField name="code" label="ตัวย่อ" />
        </ButtonDialogForm>
    )

};
