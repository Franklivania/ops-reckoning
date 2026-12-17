interface ImportMetaEnv {
  readonly PUBLIC_NOTIFY_ENDPOINT?: string;
  readonly PUBLIC_READ_URL?: string;
  readonly PUBLIC_DOWNLOAD_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
