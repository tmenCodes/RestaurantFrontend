/** Route of the login page. */
export const LOGIN_ROUTE = '/login';

/** History state the sign-up page passes to the login page after creating an account. */
export interface LoginNavigationState {
  /** Set when the visitor just created an account. */
  readonly accountCreated?: boolean;
  /** Email of the new account, used to pre-fill the login form. */
  readonly email?: string;
}

/** Reads {@link LoginNavigationState} from an untyped history state, ignoring anything malformed. */
export function readLoginNavigationState(state: unknown): LoginNavigationState {
  if (!state || typeof state !== 'object') {
    return {};
  }
  const { accountCreated, email } = state as Record<string, unknown>;
  return {
    accountCreated: accountCreated === true,
    email: typeof email === 'string' ? email : undefined,
  };
}
