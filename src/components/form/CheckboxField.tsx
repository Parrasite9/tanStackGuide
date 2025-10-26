import { useFieldContext } from "../../form/contexts";

export default function CheckboxField({ label }: { label: string }) {
	const field = useFieldContext<boolean>();
	return (
		<label>
			<input
				type="checkbox"
				checked={!!field.state.value}
				onChange={(e) => field.handleChange(e.target.checked)}
				onBlur={field.handleBlur}
			/>
			<span className="text-sm">{label}</span>
			{!field.state.meta.isValid && (
				<span className="ml-2 text-sm text-red-600">
					{field.state.meta.errors.join(", ")}
				</span>
			)}
		</label>
	);
}
