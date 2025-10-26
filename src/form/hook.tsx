import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./contexts";
import CheckboxField from "../components/form/CheckboxField";
import SelectField from "../components/form/SelectField";
import NumberField from "../components/form/NumberField";
import TextField from "../components/form/TextField";
import SubmitButton from "../components/form/SubmitButton";

export const { useAppForm, withForm } = createFormHook({
	fieldContext,
	formContext,
	fieldComponents: {
		TextField,
		NumberField,
		SelectField,
		CheckboxField,
	},
	formComponents: {
		SubmitButton,
	},
});
