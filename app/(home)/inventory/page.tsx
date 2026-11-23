import Session from "@/components/shared/session/session.component";
import LayoutSubPageData from "../data/sub.page.data.layout";

export default function InventoryPage() {
    const title = "ระบบสั่งซื้อ"
    const subtitle = "a;sdfkjas;ldkfj"
    return (
        <LayoutSubPageData
            title={title}
            subtitle={subtitle}
        >
            <Session title=""></Session>
        </LayoutSubPageData>
    )

};
