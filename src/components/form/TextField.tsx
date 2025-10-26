import { useFieldContext } from "../../form/contexts";

export default function TextField({
	label,
	placeholder,
}: {
	label: string;
	placeholder?: string;
}) {
	const field = useFieldContext<string>();

	return (
		<label className="mb-4 block">
			<div className="mb-1 text-sm font-medium">{label}</div>
			<input
				className={`w-full rounded-md border px-3 py-2 outline-none focus:ring
				${
					!field.state.meta.isValid
						? "border-red-500 ring-red-200"
						: "border-slate-300 focus:border-slate-400"
				}`}
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
				onBlur={field.handleBlur}
				placeholder={placeholder}
			/>
			{!field.state.meta.isValid && (
				<p className="mt-1 text-sm text-red-600">
					{field.state.meta.errors.join(", ")}
				</p>
			)}
		</label>
	);
}
