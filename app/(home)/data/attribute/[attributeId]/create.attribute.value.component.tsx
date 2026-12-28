import { Attribute_Type } from "@/action/attribute.action";
import { createAttributeValue } from "@/action/attribute.value.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { TextField } from "@mui/material";

type prop = {
    attributeId: number,
    attribute: Attribute_Type | null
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
