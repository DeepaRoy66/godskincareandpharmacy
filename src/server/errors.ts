export interface FieldError {
  field: string;
  message: string;
}

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number,
    public readonly isOperational: boolean = true,
    public readonly details?: FieldError[],
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, identifier: string | number) {
    super(`${resource} not found: ${identifier}`, "NOT_FOUND", 404);
  }
}

export class ValidationError extends AppError {
  constructor(details: FieldError[]) {
    super("Please check the highlighted fields and try again.", "VALIDATION_ERROR", 422, true, details);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, "CONFLICT", 409);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "You are not authorised to access this resource.") {
    super(message, "UNAUTHORIZED", 401);
  }
}

export class RateLimitError extends AppError {
  constructor() {
    super("Too many requests. Please wait a moment and try again.", "RATE_LIMITED", 429);
  }
}

export class ConfigurationError extends AppError {
  constructor(message: string) {
    super(message, "CONFIGURATION_ERROR", 500, false);
  }
}
