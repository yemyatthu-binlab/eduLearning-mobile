import * as yup from "yup";

const schema = yup.object({
  firstName: yup.string().required("* First Name is required"),
  lastName: yup.string().required("* Last Name is required"),
  username: yup.string().required("* Username is required"),
  email: yup.string().email("* Invalid email").required("Email is required"),
  currentPassword: yup.string().test({
    name: "require-current-password",
    test: function (value) {
      const { newPassword, repeatPassword } = this.parent;
      const anyPasswordFieldFilled = value || newPassword || repeatPassword;

      if (anyPasswordFieldFilled && !value) {
        return this.createError({
          message: "* Current password is required",
        });
      }
      return true;
    },
  }),

  newPassword: yup.string().test({
    name: "require-new-password",
    test: function (value) {
      const { currentPassword, repeatPassword } = this.parent;
      const anyPasswordFieldFilled = currentPassword || value || repeatPassword;

      if (anyPasswordFieldFilled) {
        if (!value) {
          return this.createError({
            message: "* New password is required",
          });
        }
        if (value.length < 6) {
          return this.createError({
            message: "* Password must be at least 6 characters",
          });
        }
      }
      return true;
    },
  }),

  repeatPassword: yup.string().test({
    name: "require-repeat-password",
    test: function (value) {
      const { currentPassword, newPassword } = this.parent;
      const anyPasswordFieldFilled = currentPassword || newPassword || value;

      if (anyPasswordFieldFilled) {
        if (!value) {
          return this.createError({
            message: "* Repeat new password is required",
          });
        }
        if (value !== this.parent.newPassword) {
          return this.createError({
            message: "* Passwords must match",
          });
        }
      }
      return true;
    },
  }),
});

export default schema;
export type ProfileSchemaType = yup.InferType<typeof schema>;
