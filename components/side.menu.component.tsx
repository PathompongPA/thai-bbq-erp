"use client";

import {
    Box,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    Stack,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import FactoryIcon from "@mui/icons-material/Factory";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

import Link from "next/link";

type Props = {
    open: boolean;
    onClose: () => void;
    onToggle: () => void;
};

const SIDEBAR_WIDTH = 250;

const items = [
    { title: "ทดสอบ", subtitle: "Demo", link: "/demo", icon: DashboardIcon },
    { title: "แดชบอร์ด", subtitle: "Dashboard", link: "/", icon: DashboardIcon },
    { title: "มาสเตอร์เดต้า", subtitle: "MasterData", link: "/data", icon: AccountTreeIcon },
    { title: "คลังสินค้า", subtitle: "Warehouse", link: "/warehouse", icon: WarehouseIcon },
    { title: "สั่งผลิต", subtitle: "Manufacturing", link: "/manufacturing", icon: FactoryIcon },
    { title: "สั่งซื้อ", subtitle: "Purchasing", link: "/purchasing?type=request", icon: ShoppingBagIcon },
    { title: "บัญชี", subtitle: "Account", link: "/account", icon: AccountBalanceWalletIcon },
];

export default function SideMenu({ open, onToggle }: Props) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const menu = (
        <List sx={{ paddingX: 0 }}   >
            {items.map((item, key) => (
                <Tooltip key={key} title={item.title}>
                    <ListItemButton
                        component={Link}
                        href={item.link}
                        sx={{ padding: 2 }}
                    >
                        <Stack direction={"row"} spacing={1.5} sx={{ alignItems: "center" }}>
                            <ListItemIcon >
                                <item.icon fontSize="medium" />
                            </ListItemIcon>
                            <Stack>
                                <Typography variant="subtitle2">{item.title}</Typography>
                                <Typography variant="caption" color="textDisabled">{item.subtitle}</Typography>
                            </Stack>
                        </Stack>
                    </ListItemButton>
                </Tooltip>
            ))}
        </List>
    );

    if (isMobile) {
        return (
            <Drawer
                anchor="left"
                open={!open}
                onToggle={onToggle}
                onClick={onToggle}
                ModalProps={{
                    keepMounted: false,
                }}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: SIDEBAR_WIDTH,
                        maxWidth: "70vw",
                        boxSizing: "border-box",
                    },
                }}
            >
                {menu}
            </Drawer>
        );
    }

    return (
        <Box
            component="aside"
            sx={{
                padding: 0,
                width: open ? SIDEBAR_WIDTH : 0,
                flex: "0 0 auto",
                overflow: "hidden",
                transition: theme.transitions.create("width", {
                    duration: theme.transitions.duration.standard,
                }),
            }}
        >
            <Box
                sx={{
                    width: SIDEBAR_WIDTH,
                    height: "100%",
                    boxSizing: "border-box",
                    borderRight: open ? 1 : 0,
                    borderColor: "divider",
                    overflowY: "auto",
                    visibility: open ? "visible" : "hidden",
                    padding: 0,
                    paddingTop: 8,
                }}

            >
                {menu}
            </Box>
        </Box>
    );
}
