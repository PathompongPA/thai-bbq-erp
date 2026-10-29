
"use client";

import {
    action_init_state,
    Action_State_interface,
} from "@/action";

import {
    Backdrop,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    Stack,
} from "@mui/material";

import React, { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type Props = {
    title: string;
    children?: React.ReactNode;
    isOpen: boolean;
    onSubmit: (
        state: Action_State_interface,
        formdata: FormData
    ) => Promise<Action_State_interface>;
    onToggle?: () => void;
    onClose?: () => void;
};

export default function DialogForm({
    title,
    children,
    isOpen,
    onSubmit,
    onClose,
}: Props) {
    const router = useRouter();

    const [state, formAction, isPending] = useActionState(
        onSubmit,
        action_init_state
    );

    const previousState = useRef(state);
    const closeRef = useRef(onClose);

    useEffect(() => {
        closeRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const previous = previousState.current;
        previousState.current = state;

        if (
            isOpen &&
            state.success &&
            state !== previous
        ) {
            closeRef.current?.();
            router.refresh();
        }
    }, [state, isOpen, router]);

    const errorMessage =
        state.error != null ? String(state.error) : "";

    return (
        <Dialog
            open={isOpen}
            onClose={isPending ? undefined : onClose}
            maxWidth="md"
            fullWidth
        >
            <form action={formAction}>
                <DialogTitle>{title}</DialogTitle>

                <DialogContent sx={{ overflow: "auto" }}>
                    <Stack spacing={2} sx={{ py: 1 }}>
                        {children}
                    </Stack>

                    {errorMessage && !state.success && (
                        <FormControl error fullWidth>
                            <FormHelperText>
                                {errorMessage}
                            </FormHelperText>
                        </FormControl>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button
                        type="button"
                        onClick={onClose}
                        disabled={isPending}
                    >
                        ยกเลิก
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isPending}
                    >
                        {isPending ? (
                            <CircularProgress
                                size={22}
                                color="inherit"
                            />
                        ) : (
                            "บันทึก"
                        )}
                    </Button>
                </DialogActions>

                <Backdrop
                    open={isPending}
                    sx={{
                        position: "absolute",
                        inset: 0,
                        zIndex: (theme) =>
                            theme.zIndex.modal + 1,
                    }}
                >
                    <CircularProgress color="inherit" />
                </Backdrop>
            </form>
        </Dialog>
    );
}
