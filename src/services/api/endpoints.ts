/** Everything that comes from the environment, in one place. */
export const endpoints = {
  signUp: import.meta.env.PUBLIC_NOTIFY_ENDPOINT,
  read: import.meta.env.PUBLIC_READ_URL,
  download: import.meta.env.PUBLIC_DOWNLOAD_URL,
} as const;
