import z from "zod";
import { useAppForm } from "../../form/hook";

const userSchema = z.object({
	name: z.string().min(1, "Name is required"),
	age: z.number().int().positive().optional(),
	gender: z.enum(["male", "female", "other"]),
	terms: z.boolean().refine((e) => e, { message: "You must accept the terms" }),
});

const defaultValues: z.input<typeof userSchema> = {
	name: "",
	age: undefined,
	gender: "male",
	terms: false,
};

const genderOptions = ["male", "female", "other"];

export default function ProfileForm() {
	const form = useAppForm({
		defaultValues,
		validators: { onChange: userSchema },
		onSubmit: ({ value }) => {
			console.log("[SUBMIT OK]", value); // ✅ fires only when valid
			alert(JSON.stringify(value, null, 2));
		},
	});

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				form.handleSubmit();
			}}
			className="mx-auto max-w-md space-y-2 p-6"
		>
			<h2 className="mb-2 text-xl font-semibold">Profiles</h2>

			<form.AppField name="name">
				{(field) => <field.TextField label="Name" placeholder="Full Name" />}
			</form.AppField>

			<form.AppField name="age">
				{(field) => (
					<field.NumberField label="Age" placeholder="How old are you?" />
				)}
			</form.AppField>

			<form.AppField name="gender">
				{(field) => (
					<field.SelectField
						label="Gender"
						placeholder="Select Gender"
						listChoice={genderOptions}
					/>
				)}
			</form.AppField>

			<form.AppField name="terms">
				{(field) => (
					<field.CheckboxField label="Do You Accept the Terms & Conditions" />
				)}
			</form.AppField>

			<form.AppForm>
				<form.SubmitButton label="Submit" />
			</form.AppForm>
		</form>
	);
}
