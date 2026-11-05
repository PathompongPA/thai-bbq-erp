"use client"

import { Action_Form, action_init_state } from "@/action"
import { useActionState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"

export interface Form_Action_Type {
    action: Action_Form
    children?: React.ReactNode
}

export default function FormAction({ action, children }: Form_Action_Type) {
    const router = useRouter()
    const [state, formAction, pending] = useActionState(action, action_init_state)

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
        <form action={formAction}>
            <fieldset disabled={pending} style={{ border: 0, padding: 0, margin: 0 }}>
                {children}
            </fieldset>
        </form>
    )
}
