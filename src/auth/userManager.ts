import { UserManager, WebStorageStateStore } from 'oidc-client-ts';

import { env } from '../config/env';

export const userManager = new UserManager({
  authority: env.oidc.authority,
  client_id: env.oidc.clientId,
  redirect_uri: env.oidc.redirectUri,
  post_logout_redirect_uri: env.oidc.postLogoutUri,
  response_type: 'code',
  scope:
    'openid profile email offline_access authorities privileges user_name created adminName bankCode goauthentik.io/api',
  automaticSilentRenew: true,
  loadUserInfo: true,
  monitorSession: true,
  filterProtocolClaims: true,
  userStore: new WebStorageStateStore({ store: window.sessionStorage }),
});
