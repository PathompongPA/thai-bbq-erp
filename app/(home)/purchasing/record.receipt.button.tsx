"use client";

import { action_init_state } from "@/action";
import { recordPurchaseReceipt } from "@/action/purchasing.action";
import { Alert, Button, Stack, TextField } from "@mui/material";
import { useActionState } from "react";

type Props = {
  orderItemId: number;
  remainingQuantity: number;
};

export default function RecordReceiptButton({
  orderItemId,
  remainingQuantity,
}: Props) {
  const [state, formAction, pending] = useActionState(
    recordPurchaseReceipt,
    action_init_state,
  );

  if (remainingQuantity <= 0) return null;

  return (
    <Stack spacing={1}>
      <form action={formAction}>
        <input
          type="hidden"
          name="purchasing_order_item_id"
          value={orderItemId}
        />
        <Stack direction="row" spacing={1}>
          <TextField
            name="quantity"
            type="number"
            label="จำนวนที่รับ"
            size="small"
            required
            slotProps={{
              htmlInput: {
                min: 1,
                max: remainingQuantity,
                step: 1,
              },
            }}
          />
          <Button type="submit" variant="contained" disabled={pending}>
            บันทึกรับสินค้า
          </Button>
        </Stack>
      </form>
      {state.error != null && (
        <Alert severity="error">{String(state.error)}</Alert>
      )}
    </Stack>
  );
}
