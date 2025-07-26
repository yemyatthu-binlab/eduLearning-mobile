import * as yup from "yup";

const changePasswordSchema = yup.object({
  currentPassword: yup.string().required("Current password is required."),
  newPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .required("New password is required."),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords must match.")
    .required("Please confirm your new password."),
});

export default changePasswordSchema;
export type ChangePasswordSchemaType = yup.InferType<
  typeof changePasswordSchema
>;
