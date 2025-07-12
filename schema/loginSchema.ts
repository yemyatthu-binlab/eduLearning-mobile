import * as yup from "yup";

const loginSchema = yup.object().shape({
  username: yup.string().required("! Username is required!"),
  password: yup.string().required("! Password required!"),
});

export default loginSchema;

export type LoginFormData = yup.InferType<typeof loginSchema>;
