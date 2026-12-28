"use client"

import React, { useActionState, useEffect, useRef, useState } from "react";
import { Form_Action_Type } from "./form.action.component";
import { Box, Button, ButtonProps, Dialog, DialogActions, DialogContent, DialogProps, DialogTitle } from "@mui/material";
import { action_init_state } from "@/action";
import { useRouter } from "next/navigation"

interface Form_Confirm extends Form_Action_Type {
    title?: string
    message?: string
    buttonName?: string
    buttonIcon?: React.ReactNode
    buttonVariant?: ButtonProps["variant"]
    size?: DialogProps["maxWidth"]
}

export default function FormConfirm({ action, children, buttonVariant = "contained", buttonIcon, size = "md", buttonName = "ยืนยัน", title = "ยืนยัน", message, }: Form_Confirm) {

    const [state, formAction, padding] = useActionState(action, action_init_state)
    const formRef = useRef<HTMLFormElement>(null)
    const [open, setOpen] = useState(false)
    const [confirmed, setConfirmed] = useState(false)

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        if (!confirmed) {
            event.preventDefault()
            setOpen(true)
        }
    }

    const handleConfirm = () => {
        setConfirmed(true)
        setOpen(false)

        requestAnimationFrame(() => {
            formRef.current?.requestSubmit()
        })
    }

    const router = useRouter()
    const previousState = useRef(state)

    useEffect(() => {
        if (state !== previousState.current) {
            previousState.current = state

            if (state.success) {
                router.refresh()
            }
        }
    }, [state, router])

    return (
        <Box >
            <Button
                onClick={() => setOpen(true)}
                startIcon={buttonIcon}
                variant={buttonVariant}
                disabled={padding}
            >
                {buttonName}
            </Button>
            <Dialog open={open} onClose={() => setOpen(!open)} maxWidth={size} fullWidth>
                <DialogTitle >{buttonIcon} {title}</DialogTitle>
                <DialogContent >
                    {message}
                    <form
                        ref={formRef}
                        action={formAction}
                        onSubmit={handleSubmit}
                    >
                        {children}
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => { setOpen(false) }} >ยกเลิก</Button>
                    <Button disabled={padding} loading={padding} onClick={handleConfirm} variant="contained" type="submit" >ตกลง</Button>
                </DialogActions>
            </Dialog>
        </Box>
    )

};
