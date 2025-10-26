import React from "react";
import { useFieldContext } from "../../form/contexts";

type Gender = "male" | "female" | "other";

export default function SelectField({
	label,
	listChoice,
}: {
	label: string;
	placeholder: string;
	listChoice: string[];
}) {
	const field = useFieldContext<Gender>();

	return (
		<label className="mb-4 block">
			<div className="mb-1 text-sm font-medium">{label}</div>
			<select
				className={`w-full rounded-md border px-3 py-2
					${!field.state.meta.isValid ? "border-red-500" : "border-slate-300"}`}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value as Gender)}
				onBlur={field.handleBlur}
			>
				{listChoice.map((choice) => (
					<option value={choice}>{choice}</option>
				))}
			</select>
			<p className="mt-1 text-sm text-red-600">
				{field.state.meta.errors.join(", ")}
			</p>
		</label>
	);
}
