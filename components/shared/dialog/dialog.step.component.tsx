/**
 * Create a reusable MultiStepDialog component using React, TypeScript, and MUI.
 *
 * Requirements:
 *
 * 1. Dialog Structure
 * - Use MUI Dialog as the main container.
 * - Support configurable dialog title and description.
 * - Use MUI Stepper to display the current step and progress.
 * - Support responsive layouts.
 *
 * 2. Step Management
 * - Support multiple configurable steps.
 * - Each step should have a label, optional description, and content.
 * - Display only the content of the current active step.
 * - Provide Next and Back navigation buttons.
 * - Prevent moving to the next step if the current step validation fails.
 * - Allow users to go back and edit previous steps.
 * - Preserve all entered data when navigating between steps.
 *
 * 3. Form Data Management
 * - Maintain a shared form data state across all steps.
 * - Use generic TypeScript types to support different data structures.
 * - Allow each step to define its own validation function.
 * - Avoid using any.
 *
 * 4. Submission
 * - The final step should display a Submit button instead of Next.
 * - Execute the provided async action function only when Submit is clicked.
 * - Pass all collected form data to the action function.
 * - Support loading, success, and error states.
 * - Prevent duplicate submissions while the action is running.
 * - Do not execute the action when navigating between steps.
 *
 * 5. Dialog Behavior
 * - Support controlled open and onClose props.
 * - Reset the active step and form data when the dialog is reopened.
 * - Allow optional initialData.
 * - Prevent accidental closing during submission.
 *
 * 6. Component API
 * - open: boolean
 * - onClose: () => void
 * - title: string
 * - description?: string
 * - initialData: Generic form data
 * - steps: Array of step configurations
 * - action: (data) => Promise<void>
 * - onSuccess?: () => void
 *
 * 7. Code Structure
 * - Separate reusable dialog logic from business-specific step components.
 * - Use reusable TypeScript interfaces and generic types.
 * - Keep the component flexible and easy to extend.
 * - Follow existing project coding conventions.
 * - Reuse existing MUI components and dependencies.
 *
 * Before implementation, inspect the existing project structure
 * and follow its current component patterns.
 */
import { Step, StepLabel, Stepper } from "@mui/material"

type DialogStepProps = {
    steps: string[]
    activeStep: number
}
export default function DialogStep({ steps, activeStep }: DialogStepProps) {
    const totalSteps = steps.length
    const isLastStep = activeStep === totalSteps - 1
    return (
        <Stepper activeStep={activeStep}>
            {steps.map((label, index) => (
                <Step key={index}>
                    <StepLabel>{label}</StepLabel>
                </Step>
            ))}
        </Stepper>
    )
}