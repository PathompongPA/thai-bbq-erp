import { Manufacturing_Operation_Status } from "@/generated/prisma/client"
import { Step, StepConnector, StepLabel, Stepper, Typography } from "@mui/material"
interface Operation_Status_Stepper_Type {
    activeIndex: number
    operations: Manufacturing_Operation_Status[]
}

export default function OperationStatusStepper({ activeIndex, operations }: Operation_Status_Stepper_Type) {

    return (
        <Stepper
            activeStep={activeIndex}
            alternativeLabel
            connector={<StepConnector />}
            sx={{
                width: "100%",
                paddingY: 2,

                "& .MuiStepIcon-root": {
                    fontSize: {
                        xs: 26, md: 32
                    },
                },

                "& .MuiStepConnector-line": {
                    border: 0,
                    height: 3,
                    borderRadius: 4,
                    backgroundColor: "divider",
                },

                "& .MuiStepConnector-root.Mui-active .MuiStepConnector-line": {
                    background: `
                                linear-gradient(
                                    90deg,
                                    var(--mui-palette-divider, #666) 0%,
                                    var(--mui-palette-primary-main, #FF8800) 100%,
                                    var(--mui-palette-divider, #666) 80%
                                )
                            `,
                    backgroundSize: "200% 100%",
                    animation: "stepLine 1s linear infinite",
                },

                "& .MuiStepConnector-root.Mui-completed .MuiStepConnector-line": {
                    background: "var(--mui-palette-primary-main, #FF8800)",
                },

                "@keyframes stepLine": {
                    "0%": {
                        backgroundPosition: "100% 0",
                    },
                    "100%": {
                        backgroundPosition: "-100% 0",
                    },
                },
            }}
        >
            {operations.map((_operation, key) => (
                <Step key={key} completed={key <= activeIndex} >
                    <StepLabel>
                        <Typography variant="subtitle2">
                            {_operation.name}
                        </Typography>

                        <Typography variant="caption">
                            ({_operation.name_en})
                        </Typography>
                    </StepLabel>
                </Step>
            ))}
        </Stepper>
    )
};
