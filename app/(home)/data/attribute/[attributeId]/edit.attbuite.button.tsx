import { Attribute_Type, editAttribute } from "@/action/attribute.action";
import ButtonDialogForm from "@/components/shared/button/button.dialog.create.component";
import { TextField } from "@mui/material";

type prop = {
    attribute: Attribute_Type | null

}
export default function EditAttributeButton({ attribute }: prop) {
    return (
        <ButtonDialogForm
            title="แก้ไขข้อมูล"
            variant="update"
            onSubmit={editAttribute}
        >
            <TextField name="attributeId" value={attribute?.id} hidden />
            <TextField name="name" label="ชื่อคุณสมบัติ" defaultValue={attribute?.name} />
            <TextField name="code" label="ชื้่อย่อ" defaultValue={attribute?.code} />
        </ButtonDialogForm>
    )

};
