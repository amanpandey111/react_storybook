import type { Meta, StoryObj } from "@storybook/react";
import RegisterForm from "./RegisterForm";
import { fn } from 'storybook/test'; // Correct import for mocking functions
import { userEvent, within } from '@storybook/test';

const meta = {
    title: "Forms/RegisterForm",
    component: RegisterForm,
    parameters: {
        layout: "centered",
    },
    // Define argTypes for interactive controls in Storybook UI
    argTypes: {
        fname: { control: 'text' },
        fdescription: { control: 'text' },
        onSubmit: { action: 'form submitted' }, // This connects `fn()` to the Actions panel
    },
    // Set the default mock for onSubmit globally for all stories in this file
    args: {
        onSubmit: fn(),
    }
} satisfies Meta<typeof RegisterForm>;

export default meta;

type Story = StoryObj<typeof meta>;

// Story 1: Default Empty Form
export const DefaultForm: Story = {
    args: {
        fname: "Sign Up",
        fdescription: "Please fill the form to create an account",
    },
};

// Story 2: Form with Validation Errors (on submit)
export const FormWithValidationErrors: Story = {
    args: {
        ...DefaultForm.args,
    },
    play: async ({ canvasElement}) => {
        const canvas = within(canvasElement);

        const submitButton = canvas.getByRole('button', { name: /Sign Up/i });
        await userEvent.click(submitButton);

    },

};

// Story 3: Form with Invalid Email
export const FormWithInvalidEmail: Story = {
    args: {
        ...DefaultForm.args,
    },
    play: async ({ canvasElement}) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByPlaceholderText('First Name'), 'Jane');
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'), 'invalid-email'); // Invalid email
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'), 'password123');
        await userEvent.type(canvas.getByPlaceholderText('Re-enter Password'), 'password123');

        const submitButton = canvas.getByRole('button', { name: /Sign Up/i });
        await userEvent.click(submitButton);
    },
};

// Story 4: Form with Mismatched Passwords
export const FormWithMismatchedPasswords: Story = {
    args: {
        ...DefaultForm.args,
    },
    play: async ({ canvasElement}) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByPlaceholderText('First Name'), 'Jane');
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'), 'jane@example.com');
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'), 'password123');
        await userEvent.type(canvas.getByPlaceholderText('Re-enter Password'), 'mismatched'); // Mismatched password

        const submitButton = canvas.getByRole('button', { name: /Sign Up/i });
        await userEvent.click(submitButton);
    },
};

// Story 5: Successful Form Submission
export const FormSubmittedSuccessfully: Story = {
    args: {
        ...DefaultForm.args,
    },
    play: async ({ canvasElement}) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByPlaceholderText('First Name'), 'Johny');
        await userEvent.type(canvas.getByPlaceholderText('Last Name'), 'Doe');
        await userEvent.type(canvas.getByPlaceholderText('Enter Email'), 'john.doe@example.com');
        await userEvent.type(canvas.getByPlaceholderText('Enter Password'), 'strongpassword');
        await userEvent.type(canvas.getByPlaceholderText('Re-enter Password'), 'strongpassword');

        const submitButton = canvas.getByRole('button', { name: /Sign Up/i });
        await userEvent.click(submitButton);
    },
};