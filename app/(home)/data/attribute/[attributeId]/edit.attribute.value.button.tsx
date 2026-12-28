import { updateAttributeValue } from "@/action/attribute.value.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { Prisma } from "@/generated/prisma/client";
import { TextField } from "@mui/material";
type prop = {
    attributeValue: Prisma.AttributeValueGetPayload<{
        include: {
            attribute: true
        }
    }>
}
export default function EditAttributeValueButton({ attributeValue }: prop) {
    return (
        <ButtonDialogForm
            title="แก้ไขข้อมูล"
            variant="update"
            onSubmit={updateAttributeValue}>
            <TextField name="attributeValueId" hidden value={attributeValue.id} />
            <TextField name="value" defaultValue={attributeValue.value} />
            <TextField name="code" defaultValue={attributeValue.code} />
        </ButtonDialogForm>

    )
};
