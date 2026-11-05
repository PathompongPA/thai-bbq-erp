
'use client';

import { useId, useState, type ReactNode } from 'react';

import {
    IconButton,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    type IconButtonProps,
    type MenuProps,
    type MenuItemProps,
} from '@mui/material';

import MoreVertIcon from '@mui/icons-material/MoreVert';

export interface OverflowMenuAction {
    id: string;
    label: ReactNode;
    icon?: ReactNode;

    onClick?: () => void;
    href?: string;

    disabled?: boolean;
    divider?: boolean;
    danger?: boolean;

    closeOnClick?: boolean;

    menuItemProps?: Omit<MenuItemProps, 'onClick' | 'children'>;
}

interface OverflowMenuProps {
    actions: OverflowMenuAction[];

    icon?: ReactNode;
    ariaLabel?: string;

    disabled?: boolean;

    size?: IconButtonProps['size'];

    buttonProps?: Omit<IconButtonProps, 'onClick' | 'children'>;
    menuProps?: Omit<MenuProps, 'open' | 'anchorEl' | 'onClose' | 'children'>;

    onOpen?: () => void;
    onClose?: () => void;
}

export default function OverflowMenu({
    actions,
    icon = <MoreVertIcon />,
    ariaLabel = 'More actions',
    disabled = false,
    size = 'small',
    buttonProps,
    menuProps,
    onOpen,
    onClose,
}: OverflowMenuProps) {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const menuId = useId();

    const open = Boolean(anchorEl);

    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
        onOpen?.();
    };

    const handleClose = () => {
        setAnchorEl(null);
        onClose?.();
    };

    const handleAction = (action: OverflowMenuAction) => {
        if (action.closeOnClick !== false) {
            handleClose();
        }

        action.onClick?.();
    };

    return (
        <>
            <IconButton
                {...buttonProps}
                size={size}
                disabled={disabled || actions.length === 0}
                onClick={handleOpen}
                aria-label={ariaLabel}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="menu"
                aria-expanded={open}
            >
                {icon}
            </IconButton>

            <Menu
                {...menuProps}
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
            >
                {actions.map((action) => (
                    <MenuItem
                        key={action.id}
                        {...action.menuItemProps}
                        disabled={action.disabled}
                        divider={action.divider}
                        component={action.href ? 'a' : 'li'}
                        href={action.href}
                        onClick={() => handleAction(action)}
                        sx={[
                            action.danger
                                ? {
                                    color: 'error.main',
                                    '& .MuiListItemIcon-root': {
                                        color: 'error.main',
                                    },
                                }
                                : {},
                            ...(Array.isArray(action.menuItemProps?.sx)
                                ? action.menuItemProps.sx
                                : [action.menuItemProps?.sx]),
                        ]}
                    >
                        {action.icon && (
                            <ListItemIcon>
                                {action.icon}
                            </ListItemIcon>
                        )}

                        <ListItemText>
                            {action.label}
                        </ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}
