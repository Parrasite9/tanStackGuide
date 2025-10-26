import { useFormContext } from "../../form/contexts";

export default function SubmitButton({ label = "Submit" }: { label?: string }) {
	const form = useFormContext();

	return (
		<form.Subscribe selector={(s) => s.isSubmitting}>
			{(isSubmitting) => (
				<button
					className="inline-flex items-center rounded-md border border-slate-900 bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-70"
					type="submit"
					disabled={isSubmitting}
				>
					{isSubmitting ? "Submitting..." : label}
				</button>
			)}
		</form.Subscribe>
	);
}
