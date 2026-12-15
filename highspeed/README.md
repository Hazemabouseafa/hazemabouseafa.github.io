# High Speed at /highspeed

Use the main branch with npm ci, npm run build, npm start. The app needs the Next.js runtime, not a static export. No changes to the portfolio domain or DNS are needed.

- Set HIGHSPEED_DATA_DIR to a private writable volume, e.g. /data/highspeed. The fallback is .highspeed-data under the project root. Use one instance and back up this volume before redeploying.
- Set HIGHSPEED_ADMIN_USERNAME for the manager login at /highspeed/staff (default admin). Choose a unique name without spaces. For an existing account, set HIGHSPEED_ADMIN_PASSWORD and change HIGHSPEED_ADMIN_PASSWORD_VERSION to a new value such as 1, then 2 on the next reset. Each version applies once. Keep the username configured.
- Set HIGHSPEED_ADMIN_PASSWORD to a private secret of at least 16 characters before the first request. Otherwise the process generates initial-admin.txt in the data directory. Change it in settings.
- The Google redirect URI is https://hazem.my/highspeed/auth/google/callback. Configure credentials only through admin settings over HTTPS.
- Check GET /highspeed/health. The app uses separate data and sessions. Do not expose the data directory through public/.
- Run node --test highspeed/booking.test.mjs to test booking rules.
