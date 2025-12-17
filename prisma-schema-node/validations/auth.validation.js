import Joi from "joi";

/**
 * REGISTER VALIDATION
 */
export const registerSchema = Joi.object({
  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(6)
    .required(),

  role: Joi.string()
    .valid("ADMIN", "DOCTOR", "PATIENT","USER")
    .optional(),
});

/**
 * LOGIN VALIDATION
 */
export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .required(),
});
