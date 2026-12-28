"use client";

import {
    createContext,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import {
    CssBaseline,
    ThemeProvider,
} from "@mui/material";

import type { } from "@mui/x-date-pickers/themeAugmentation";
import { createTheme } from "@mui/material/styles";

import dayjs from "dayjs";
import "dayjs/locale/th";
import buddhistEra from "dayjs/plugin/buddhistEra";
dayjs.extend(buddhistEra);

type ThemeMode = "light" | "dark";

type ThemeModeContextType = {
    mode: ThemeMode;
    toggleMode: () => void;
};

const ThemeModeContext = createContext<ThemeModeContextType>({
    mode: "dark",
    toggleMode: () => { },
});

export const useThemeMode = () => useContext(ThemeModeContext);

export default function ThemeRegistry({
    children,
}: {
    children: ReactNode;
}) {
    const [mode, setMode] = useState<ThemeMode>("dark");

    const toggleMode = () => {
        setMode((prev) => (prev === "light" ? "dark" : "light"));
    };
    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    primary: {
                        main: mode === "dark" ? "#CC6821" : "#CC4A00",
                    },
                    secondary: {
                        main: mode === "dark" ? "#2E2823" : "#F5F5F5"
                    },
                    background: {
                        default: mode === "dark" ? "#171615" : "#ffffff",
                        paper: mode === "dark" ? "#1f1e1e" : "#ffffff",
                    },
                    text: {
                        primary: mode === "dark" ? "#ffffff" : "#212121",
                        secondary: mode === "dark" ? "#BDBDBD" : "#666666",
                    },
                    divider: mode === "dark" ? "#383838" : "#F7F7F7",
                },
                components: {
                    MuiListItemButton: {
                        styleOverrides: {
                            root: {
                                borderRadius: 4,
                            },
                        },
                    },
                    MuiCheckbox: {
                        styleOverrides: {
                            root: {
                            },
                        },
                    },
                    MuiTableCell: {
                        styleOverrides: {
                            root: {
                                borderBottom: 'none',
                            },
                        },
                    },
                    MuiPickerPopper: {
                        styleOverrides: {
                            paper: {
                                cursor: "pointer",
                                borderRadius: 16,
                                overflow: "hidden",
                            },
                        },
                    },

                    MuiDateCalendar: {
                        styleOverrides: {
                            root: {
                                borderRadius: 16,
                            },
                        },
                    },
                    MuiPickersOutlinedInput: {
                        styleOverrides: {
                            root: {
                                borderRadius: 24,
                            },
                        },
                    },
                    MuiOutlinedInput: {
                        styleOverrides: {
                            root: {
                                borderRadius: 24,
                            },
                        },
                    },

                    MuiTextField: {
                        styleOverrides: {
                            root: {
                                borderRadius: 16
                            }
                        }
                    },
                    MuiDialog: {
                        styleOverrides: {
                            paper: {
                                borderRadius: 17
                            }
                        }
                    },
                    MuiDivider: {
                        styleOverrides: {
                            root: ({ theme }) => ({
                                color: theme.palette.mode === "dark" ? "#383838" : "#ededed",
                                borderColor: theme.palette.mode === "dark"
                                    ? "#383838"
                                    : "#ededed",
                            }),
                        }
                    },
                    MuiTypography: {
                        styleOverrides: {
                            root: {

                            }
                        }
                    },
                    MuiButton: {
                        styleOverrides: {
                            root: {
                                borderRadius: 24
                            }
                        }
                    },
                    MuiFilledInput: {
                        styleOverrides: {
                            root: {
                                borderRadius: 8
                            }
                        }
                    },
                    MuiCssBaseline: {
                        styleOverrides: {
                            html: {
                                width: "100%",
                                minHeight: "100%",
                            },
                            body: {
                                margin: 0,
                                width: "100%",
                                minHeight: "100vh",
                                backgroundColor:
                                    mode === "dark" ? "#171615" : "#ffffff",
                                color: mode === "dark" ? "#ffffff" : "#212121",
                            },
                            "#__next": {
                                minHeight: "100vh",
                            },
                        },
                    },
                },
            }),
        [mode]
    );

    const contextValue = useMemo(
        () => ({
            mode,
            toggleMode,
        }),
        [mode]
    );

    return (
        <ThemeModeContext.Provider value={contextValue}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeModeContext.Provider>
    );
}
