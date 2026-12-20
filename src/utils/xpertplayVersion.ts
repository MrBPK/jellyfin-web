import { getDisplayVersion } from '@jellyfin/sdk/lib/utils/versioning';

/**
 * The XpertPlay release (such as 12.4.0-4) when this web app was built together with the server it is talking to,
 * otherwise the server's own short version. The server keeps reporting the Jellyfin version, which apps rely on.
 */
export const getServerDisplayVersion = (serverVersion?: string | null) => (
    __XPERTPLAY_VERSION__ && serverVersion && __XPERTPLAY_VERSION__.startsWith(`${serverVersion}-`) ?
        __XPERTPLAY_VERSION__ :
        getDisplayVersion(serverVersion ?? undefined)
);
