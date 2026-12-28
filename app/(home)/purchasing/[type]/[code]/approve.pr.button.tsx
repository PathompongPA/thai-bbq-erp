"use client";

import { action_init_state } from "@/action";
import {
  create_purchasing,
  reviewPurchasesRequest,
} from "@/action/purchasing.action";
import { Alert, Button, Stack } from "@mui/material";
import Link from "next/link";
import { useActionState } from "react";

type Props = {
  requestId: number;
  statusId: number | null;
  canManage: boolean;
  orders: {
    id: number;
    code: string | null;
    supplier: { name: string } | null;
  }[];
};

export default function ApprovePrButton({
  requestId,
  statusId,
  canManage,
  orders,
}: Props) {
  const [reviewState, reviewAction, reviewPending] = useActionState(
    reviewPurchasesRequest,
    action_init_state,
  );
  const [orderState, orderAction, orderPending] = useActionState(
    create_purchasing,
    action_init_state,
  );

  return (
    <Stack spacing={1} sx={{ mt: 2 }}>
      {canManage && statusId === 1 && (
        <form action={reviewAction}>
          <input type="hidden" name="purchases_request_id" value={requestId} />
          <Stack direction="row" spacing={1}>
            <Button
              type="submit"
              name="decision"
              value="approve"
              variant="contained"
              disabled={reviewPending}
            >
              อนุมัติคำขอซื้อ
            </Button>
            <Button
              type="submit"
              name="decision"
              value="reject"
              color="error"
              variant="outlined"
              disabled={reviewPending}
            >
              ปฏิเสธคำขอซื้อ
            </Button>
          </Stack>
        </form>
      )}

      {canManage && statusId === 2 && orders.length === 0 && (
        <form action={orderAction}>
          <input type="hidden" name="purchases_request_id" value={requestId} />
          <Button type="submit" variant="contained" disabled={orderPending}>
            สร้างใบสั่งซื้อแยกตามผู้จำหน่าย
          </Button>
        </form>
      )}

      {orders.map(
        (order) =>
          order.code && (
            <Button
              key={order.id}
              component={Link}
              href={`/purchasing/order/${order.code}`}
              variant="outlined"
              sx={{ alignSelf: "flex-start" }}
            >
              {`ใบสั่งซื้อ ${order.code} - ${order.supplier?.name ?? "-"}`}
            </Button>
          ),
      )}

      {!canManage && (statusId === 1 || (statusId === 2 && orders.length === 0)) && (
        <Alert severity="info">
          ต้องมี role admin, owner หรือ purchasing_manager เพื่อดำเนินการต่อ
        </Alert>
      )}
      {reviewState.error != null && (
        <Alert severity="error">{String(reviewState.error)}</Alert>
      )}
      {orderState.error != null && (
        <Alert severity="error">{String(orderState.error)}</Alert>
      )}
    </Stack>
  );
}
