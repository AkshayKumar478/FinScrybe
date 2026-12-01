
// COMPANY REGISTRATION MESSAGES


export enum CompanyRegistrationMessage {
  REGISTRATION_SUCCESS = "Company registered successfully",
  REGISTRATION_FAILED = "Company registration failed",
  REGISTRATION_NOT_FOUND = "Registration not found or registration has expired.",
  REGISTRATION_EMAIL_ALREADY_VERIFIED = "Registration email has already been verified.",

  COMPANY_REGISTRATION_TRANSACTION_INCOMPLETE = "Company registration transaction did not complete",
  REGISTRATION_VERIFICATION_TOKEN_REQUIRED = "Registration verification token is required",

  COMPANY_ALREADY_EXISTS = "Company already exists",
  GSTIN_ALREADY_REGISTERED = "GSTIN is already registered",
  COMPANY_ID_REQUIRED = "Company id is required",
  COMPANY_NOT_FOUND = "Company not found",
  EMAIL_ALREADY_EXISTS = "Email already exists",
  PHONE_ALREADY_EXISTS = "Phone number already exists",   
  COMPANY_OR_COMPANY_ADMIN_EXISTS= "Company or company admin already exists",


  REGISTRATION_STARTED_MESSAGE="Registration started. Please verify your email using the OTP sent to your email address.",
  REGISTRATION_TOKEN_iNVALID="Invalid registration verification token",
  VERIFICATION_EMAIL_SUBJECT = "Verify your FinScrybe registration",
  RESEND_OTP_EMAIL_SUBJECT = "Your new FinScrybe verification OTP",

}

export enum CompanyValidation {
  COMPANY_NAME_REQUIRED = "Company name is required",
  COMPANY_PHONE_REQUIRED = "Company phone is required",
  COMPANY_ADMIN_PHONE_REQUIRED = "Company admin phone number is required",
  INDUSTRY_REQUIRED="Industry is required",
  COMPANY_VALID_EMAIL = "A valid company email is required",
  GSTIN_REQUIRED = "GSTIN is required",
  GSTIN_INVALID = "Enter a valid 15-character GSTIN",
  EMAIL_ALREADY_EXISTS = "Email already exists",
  PHONE_ALREADY_EXISTS = "Phone number already exists",   
  COMPANY_OR_COMPANY_ADMIN_EXISTS= "Company or company admin already exists",
  
   

}

//Otp verification messages
export enum OtpVerificationMessage{
 ATTEMPTS_EXCEEDED="Maximum OTP verification attempts exceeded.",
 OTP_EXPIRED="OTP has expired. Please request a new OTP.",
 INVALID_OTP="Invalid OTP.",
 OTP_MUST_BE_SIX_DIGITS="OTP must contain 6 digits",
 OTP_RESENT_MESSAGE= "A new OTP has been sent to your email"
}

export enum EmailVerification{
   EMAIL_VERIFIED_MESSAGE="Email verified successfully. You can now complete your registration.",
   VERIFY_EMAIL_MESSAGE="Please verify your email before completing registration.",
   EMAIL_AlREADY_VERIFIED_MESSAGE="Email has already been verified."


}


// SUPER ADMIN MESSAGES


export enum SuperAdminMessage {
  
  LOGIN_SUCCESS = "Super admin login successful",
  LOGIN_FAILED = "Super admin login failed",
  INVALID_CREDENTIALS = "Invalid email or password",
  NOT_FOUND = "Super admin not found",

  AUTHENTICATED_USER_NOT_FOUND ="Authenticated Admin no longer exists",
  LOGOUT_SUCCESS = "Super admin logout successful",
  LOGOUT_FAILED = "Super admin logout failed",
}



// COMPANY ADMIN MESSAGES


export enum CompanyAdminMessage {
  
  COMPANY_ADMIN_FULL_NAME = "Admin full name is required",
  COMPANY_ADMIN_ID_REQUIRED = "Company admin id is required",
  LOGIN_SUCCESS = "Company admin login successful",
  LOGIN_FAILED = "Company admin login failed",
  INVALID_CREDENTIALS = "Invalid email or password",
  VALID_EMAIL_REQUIRED = "A valid admin email is required",
  PASSWORD_REQUIRED = "Password is required",
  NOT_FOUND = "Company admin not found",
  COMPANY_ADMIN_EMAIL_ALREADY_REGISTERED = "Company  admin email already registered",
  COMPANY_ADMIN_NOT_LINKED = "Company admin is not linked to a company",
  ACCOUNT_INACTIVE = "Company admin account is inactive",
  

  COMPANY_ASSOCIAtION_NOT_fOUND="Company association not found",
  LOGOUT_SUCCESS = "Company admin logout successful",
  LOGOUT_FAILED = "Company admin logout failed",

}

export enum InvitationMessages{
  
  INVITATION_NOT_FOUND="Invitation not found",
  INVALID_OR_EXPIRED_INVITATION="Invitation is invalid or expired",
  ONLY_PENDING_INVITATIONS_CAN_BE_RESENT="Only pending invitations can be resent",
  iNVITATION_NO_LONGER_PENDING="Invitation is no longer pending",
  iNVALID_INVITATION_tOKEN="Invalid invitation token",
  VALID_EMAIL_REQUIRED = "Please provide a valid email address",
  DEPARTMENT_REQUIRED = "Department is required",
  INVALID_INVITATION_ID = "Invalid invitation ID",
  TOKEN_REQUIRED = "Invitation token is required",
  FULL_NAME_REQUIRED = "Full name is required",
  PASSWORD_TOO_SHORT = "Password must be at least 6 characters",
  PHONE_NUMBER_REQUIRED = "Phone number is required",
  CANNOT_CANCEL_WITH_STATUS = "Cannot cancel an invitation with status {status}",
 
}


// ACCOUNTANT MESSAGES


export enum AccountantMessage {
  
  LOGIN_SUCCESS = "Accountant login successful",
  LOGIN_FAILED = "Accountant login failed",
  INVALID_CREDENTIALS = "Invalid email or password",
  NOT_FOUND = "Accountant not found",

  ACCOUNT_INACTIVE = "Accountant account is inactive",

  
  LOGOUT_SUCCESS = "Accountant logout successful",
  LOGOUT_FAILED = "Accountant logout failed",


  INVITATION_SENT = "Accountant invitation sent successfully",
  INVITATION_FAILED = "Failed to send accountant invitation",

  INVITATION_ACCEPTED = "Accountant invitation accepted successfully",
  INVITATION_ACCEPT_FAILED =
    "Failed to accept accountant invitation",

  INVITATION_NOT_FOUND = "Accountant invitation not found",
  INVALID_INVITATION = "Invalid accountant invitation",
  INVITATION_EXPIRED = "Accountant invitation has expired",

  INVITATION_ALREADY_ACCEPTED =
     "Accountant invitation has already been accepted",
  INVITATION_ALREADY_EXISTS =
    "Accountant invitation already exists",
  EMAIL_HAS_PENDING_INVITATION_FROM_ANOTHER_COMPANY="Email has a pending invitation from another company ",  
  ACCOUNTANT_BELONGS_TO_ANOTHER_COMPANY="Accountant belongs to another company ",  

  ACCOUNTANT_ALREADY_EXISTS = "An accountant with this email already exists",
  ACCOUNT_CREATION_FAILED = "Accountant account creation failed",
  ACCOUNTANT_ID_REQUIRED = "Accountant id is required",
  FULL_NAME_REQUIRED = "Full name is required",
  PASSWORD_REQUIRED = "Password is required",
  PHONE_NUMBER_REQUIRED = "Phone number is required",
  ACCOUNTANT_COMPANY_NOT_LINKED = "Accountant is not linked to a company",
  ACCOUNTANT_EMAIL_ALREADY_EXISTS="Accountant Email Already exists",
  ACCOUNTANT_EMAIL_SUBJECT="Accountant Invitation",
  ACCOUNTANT_INACTIVE= "Your accountant account has been deactivated",
}



// JWT MESSAGES


export enum JwtMessage {
  ACCESS_TOKEN_REQUIRED = "Access token is required",
  INVALID_ACCESS_TOKEN = "Invalid access token",
  ACCESS_TOKEN_EXPIRED = "Access token has expired",

  REFRESH_TOKEN_REQUIRED = "Refresh token is required",
  INVALID_REFRESH_TOKEN = "Invalid refresh token",
  REFRESH_TOKEN_EXPIRED = "Refresh token has expired",
  Token_REFRESHED="Token Refreshed",

  INVALID_OR_EXPIRED_ACCESS_TOKEN =
    "Invalid or expired access token",
      
  INVALID_OR_EXPIRED_REFRESH_TOKEN =
    "Invalid or expired refresh token",
     INVALID_OR_EXPIRED_TOKEN =
    "Invalid or expired token",

  AUTHENTICATED_USER_NOT_FOUND ="Authenticated user no longer exists",
  AUTHENTICATION_REQUIRED ="Authentication Require",
}


// VALIDATION MESSAGES


export enum ValidationMessage {
  FAILED = "Validation failed",
  INVALID_DATA = "Invalid data provided",

  REQUIRED_FIELD = "Required field is required",
  INVALID_EMAIL = "Invalid email address",
  INVALID_PHONE = "Invalid phone number",
  INVALID_PASSWORD = "Invalid password",
  PASSWORD_MUST_CONTAIN = "Password minimum 8 characters is required",
  

  PASSWORD_MISMATCH = "Passwords do not match",
  TOKEN_REQUIRED = "Token is required",
  PASSWORD_MIN_LENGTH_8 = "Password must be at least 8 characters",
  PASSWORD_MAX_LENGTH_128 = "Password must be no more than 128 characters",
}



// DATABASE MESSAGES


export enum DatabaseMessage {
  VALIDATION_FAILED = "Database validation failed",

  DUPLICATE_VALUE =
    "Duplicate value violates a unique constraint",

  FIELD_ALREADY_EXISTS = "already exists",

  OPERATION_FAILED = "Database operation failed",
}



// GENERAL MESSAGES


export enum GeneralMessage {
  SUCCESS = "Operation completed successfully",
  FAILED = "Operation failed",

  NOT_FOUND = "Resource not found",

  INTERNAL_SERVER_ERROR = "Internal server error",
  SOMETHING_WENT_WRONG = "Something went wrong",

  INVALID_REQUEST = "Invalid request",
  REQUEST_FAILED = "Request failed",

  ACCESS_DENIED = "Access denied",
  FORBIDDEN = "You do not have permission to perform this action",
  ACTOR_HAS_NO_SCOPED_COMPANY="This actor type has no scoped company"
}

export enum ConfigurationMessage {
  INVALID_ENVIRONMENT_VARIABLES = "Invalid environment variables",
}

export enum LoggerMessage {
  HTTP_REQUEST = "http_request",
  CONFIGURATION_VALIDATION_FAILED = "configuration_validation_failed",
  INITIAL_SUPER_ADMIN_SEED_STARTED = "seeding_initial_super_admin",
  INITIAL_SUPER_ADMIN_SEEDED = "initial_super_admin_seeded",
  SERVER_STARTED = "server_started",
  SERVER_START_FAILED = "server_start_failed",
  DATABASE_CONNECTED = "database_connected",
  DATABASE_CONNECTION_FAILED = "database_connection_failed",
  MAIL_SERVER_CONNECTED = "mail_server_connected",
  MAIL_SERVER_CONNECTION_FAILED = "mail_server_connection_failed",
  UNHANDLED_REQUEST_ERROR = "unhandled_request_error",
  PASSWORD_RESET_EMAIL_DELIVERY_FAILED = "password_reset_email_delivery_failed",
}


// BASIC ERROR MESSAGES


export enum ErrorMessage {
  UNAUTHORIZED = "Unauthorized",
  RESOURCE_CONFLICT_ERROR="Resource conflict",
  FORBIDDEN = "Forbidden",
  NOT_FOUND = "Not Found",
  INTERNAL_SERVER_ERROR = "Internal server error",
  INVALID_OR_EXPIRED_TOKEN = "Invalid or expired token",
  VALIDATION_FAILED = "Validation failed",
}


// AUTHORIZATION MESSAGES


export enum AuthorizationMessage {
  AUTHENTICATION_REQUIRED = "Authentication is required",

  ACTOR_TYPE_NOT_ALLOWED = "You do not have access to this resource",

  PERMISSION_DENIED = "You do not have permission for this action",
}

export enum ForgotPasswordMessages {
REQUEST_MESSAGE = "If an account matches those details, a password reset link will be sent.",
RESET_SUCCESS_MESSAGE = "Password has been reset successfully.",
Too_MANY_PASSWORD_REQUESTS="Too many password recovery requests. Try again later.",
INVALID_RESET_TOKEN_MESSAGE ="Password reset link is invalid, expired, or already used.",
RESET_EMAIL_SUBJECT = "Reset your FinScrybe password",
EMAIL_INVALID = "A valid email address is required",
TOKEN_INVALID = "Invalid password reset token",
}

export enum CommonProfileMessages{
  PROVIDE_AT_LEAST_ONE_FILED = "At least one field must be provided",
  FULL_NAME_TOO_SHORT = "Full name must contain at least 2 characters",
  FULL_NAME_TOO_LONG = "Full name must contain no more than 100 characters",
  INVALID_PHONE_NUMBER = "Phone number must be a valid international number",
}



