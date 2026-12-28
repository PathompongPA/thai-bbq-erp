"use client"

import { useState } from "react"

export default function useDialog(default_open: boolean = false) {
    const [open, setOpen] = useState(default_open)
    const on =
    {
        toggle: () => setOpen(!open),
        close: () => setOpen(false),
        open: () => setOpen(true)
    }
    return { isOpen: open, on }
};
