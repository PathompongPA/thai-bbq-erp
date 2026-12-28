import { getCurrentUser } from "@/action/auth";
import {
  canManagePurchases,
  canReceivePurchases,
  get_purchases_requests_by_code,
  get_purchasing_order_by_code,
} from "@/action/purchasing.action";
import { notFound } from "next/navigation";
import dayjs from "dayjs";
import Link from "next/link";
import {
  Alert,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";
import Session from "@/components/shared/session/session.component";
import SubSession from "@/components/shared/session/sub.session.component";
import ApproveStatus from "../../approve.status";
import ReceiveStatus from "../../receive.staus";
import ApprovePrButton from "./approve.pr.button";
import RecordReceiptButton from "../../record.receipt.button";

type Props = {
  params: Promise<{ type: string; code: string }>;
};

export default async function PurchasingDetailPage({ params }: Props) {
  const { type, code } = await params;

  if (type === "request") {
    const request = await get_purchases_requests_by_code(code);
    if (!request) notFound();

    const user = await getCurrentUser();
    const canManage = user ? await canManagePurchases(user.id) : false;
    const statusId = request.approve_StatusId;

    return (
      <Stack spacing={2}>
        <Stack>
          <Typography variant="h5">{`ใบขอซื้อ ${request.code ?? ""}`}</Typography>
          <Typography color="text.secondary">
            {request.purchaseRequestPurpose?.title ?? "-"}
          </Typography>
          <ApproveStatus approve_id={statusId ?? 0} />
        </Stack>

        <Session columns={{ md: 2 }}>
          <SubSession title="ข้อมูลทั่วไป">
            <DetailRow
              label="สถานะ"
              value={request.approveStatus?.name ?? "-"}
            />
            <DetailRow
              label="ผู้เสนอ"
              value={`${request.userCreate?.name ?? ""} ${request.userCreate?.lastName ?? ""}`.trim() || "-"}
            />
            <DetailRow
              label="วันที่สร้าง"
              value={dayjs(request.createdAt).format("DD/MM/YYYY")}
            />
            <DetailRow
              label="วันที่ต้องการ"
              value={
                request.plantDate
                  ? dayjs(request.plantDate).format("DD/MM/YYYY")
                  : "-"
              }
            />
            <DetailRow label="รายการ" value={`${request.net_product ?? 0}`} />
            <DetailRow label="จำนวนรวม" value={`${request.net_quantity ?? 0}`} />
            <DetailRow
              label="ยอดรวม"
              value={`${Number(request.net_price ?? 0).toLocaleString()} บาท`}
            />
            {request.approveAt && (
              <DetailRow
                label="วันที่พิจารณา"
                value={dayjs(request.approveAt).format("DD/MM/YYYY")}
              />
            )}
          </SubSession>

          <SubSession title="รายการสินค้า">
            <Stack spacing={1}>
              {request.item.map((item) => (
                <Stack key={item.id}>
                  <DetailRow
                    label={`${item.itemVariant?.sku ?? "-"} ${item.itemVariant?.item?.name ?? "-"}`}
                    value={`${item.quantity} ${item.itemVariant?.item?.unit?.symbol ?? ""} × ${Number(item.price ?? 0).toLocaleString()} บาท`}
                  />
                </Stack>
              ))}
            </Stack>
          </SubSession>
        </Session>

        <ApprovePrButton
          requestId={request.id}
          statusId={statusId}
          canManage={canManage}
          orders={request.purchasingOrders}
        />
      </Stack>
    );
  }

  if (type === "order") {
    const order = await get_purchasing_order_by_code(code);
    if (!order) notFound();

    const user = await getCurrentUser();
    const canReceive = user ? await canReceivePurchases(user.id) : false;

    return (
      <Stack spacing={2}>
        <Stack>
          <Typography variant="h5">{`ใบสั่งซื้อ ${order.code ?? ""}`}</Typography>
          <Typography color="text.secondary">
            {order.supplier?.name ?? "ไม่มีผู้จำหน่าย"}
          </Typography>
          <ReceiveStatus receive_status_id={order.receive_StatusId ?? 0} />
        </Stack>

        <Session columns={{ md: 2 }}>
          <SubSession title="ข้อมูลทั่วไป">
            <DetailRow
              label="วันที่สร้าง"
              value={dayjs(order.createdAt).format("DD/MM/YYYY")}
            />
            <DetailRow
              label="คำขอต้นทาง"
              value={
                order.purchasesRequest?.code ? (
                  <Link
                    href={`/purchasing/request/${order.purchasesRequest.code}`}
                  >
                    {order.purchasesRequest.code}
                  </Link>
                ) : (
                  "-"
                )
              }
            />
            <DetailRow label="จำนวนรายการ" value={`${order.net_item ?? 0}`} />
            <DetailRow
              label="จำนวนรวม"
              value={`${order.net_quantity ?? 0}`}
            />
            <DetailRow
              label="ยอดรวม"
              value={`${Number(order.net_price ?? 0).toLocaleString()} บาท`}
            />
            <DetailRow
              label="รับแล้ว"
              value={`${order.net_receive_percent ?? 0}%`}
            />
          </SubSession>

          <SubSession title="รายการสินค้า">
            <Stack spacing={2}>
              {order.purchasing_Item.map((item) => {
                const received = item.purchasing_receiving.reduce(
                  (total, receipt) => total + receipt.quantity,
                  0,
                );
                const remaining = Math.max(0, item.plantQuantity - received);

                return (
                  <Stack key={item.id} spacing={1}>
                    <DetailRow
                      label={`${item.itemVariant?.sku ?? "-"} ${item.itemVariant?.item?.name ?? "-"}`}
                      value={`${item.plantQuantity} ${item.itemVariant?.item?.unit?.symbol ?? ""} × ${Number(item.price).toLocaleString()} บาท`}
                    />
                    <DetailRow
                      label="รับแล้ว / คงเหลือ"
                      value={`${received} / ${remaining}`}
                    />
                    {item.purchasing_receiving.length > 0 && (
                      <Stack spacing={0.5} sx={{ pl: 2 }}>
                        {item.purchasing_receiving.map((receipt) => (
                          <Typography
                            key={receipt.id}
                            variant="caption"
                            color="text.secondary"
                          >
                            {`${dayjs(receipt.createdAt).format("DD/MM/YYYY HH:mm")} รับ ${receipt.quantity}`}
                          </Typography>
                        ))}
                      </Stack>
                    )}
                    {canReceive && !order.complete && remaining > 0 && (
                      <RecordReceiptButton
                        orderItemId={item.id}
                        remainingQuantity={remaining}
                      />
                    )}
                    <Divider />
                  </Stack>
                );
              })}
            </Stack>
          </SubSession>
        </Session>
        {!canReceive && !order.complete && (
          <Alert severity="info">
            ต้องมี role admin, owner, purchasing_manager, warehouse_manager
            หรือ warehouse_staff เพื่อบันทึกรับสินค้า
          </Alert>
        )}
      </Stack>
    );
  }

  notFound();
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between" }}>
      <Typography color="text.secondary">{label}</Typography>
      {typeof value === "string" ? <Typography>{value}</Typography> : value}
    </Stack>
  );
}
