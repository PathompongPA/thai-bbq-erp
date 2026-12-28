"use client";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { thTH } from "@mui/x-date-pickers/locales";
import "dayjs/locale/th";

export default function DatePickerProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale="th"
            localeText={
                thTH.components.MuiLocalizationProvider
                    .defaultProps.localeText
            }
        >
            {children}
        </LocalizationProvider>
    );
}