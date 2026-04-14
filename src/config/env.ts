/**
 * Typed accessors for all VITE_* environment variables.
 * Import from here instead of using import.meta.env directly.
 */
export const env = {
  oidc: {
    authority:     import.meta.env.VITE_OIDC_AUTHORITY as string,
    clientId:      import.meta.env.VITE_OIDC_CLIENT_ID as string,
    redirectUri:   import.meta.env.VITE_OIDC_REDIRECT_URI as string,
    postLogoutUri: import.meta.env.VITE_OIDC_POST_LOGOUT_URI as string,
  },
  api: {
    baseUrl:       import.meta.env.VITE_API_URL as string,
    reportBaseUrl: import.meta.env.VITE_REPORT_API_URL as string,
    encryptionKey: import.meta.env.VITE_PAYLOAD_ENCRYPTION_KEY as string,
    passKey:       import.meta.env.VITE_API_PASS_KEY as string,
  },
} as const;
