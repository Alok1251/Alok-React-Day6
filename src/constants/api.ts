/**
 * Static API constants — header keys, encryption key alias, etc.
 * Moved out of apiClient.ts so they are not scattered in service files.
 */
import { env } from '../config/env';

export const API_HEADERS = {
  key:      '82gbZpEWVzTcL5qXB+kSKCes7XbqdNxqKjQeDgdnJX0=',
  pass_key: env.api.passKey,
} as const;
