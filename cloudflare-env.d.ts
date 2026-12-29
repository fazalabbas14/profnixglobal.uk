declare module 'cloudflare:sockets' {
  export type SocketAddress = { hostname: string; port: number };
  export type SocketOptions = { secureTransport?: 'off' | 'on' | 'starttls'; allowHalfOpen?: boolean };
  export type Socket = {
    readable: ReadableStream<Uint8Array>;
    writable: WritableStream<Uint8Array>;
    opened: Promise<unknown>;
    close(): Promise<void>;
  };
  export function connect(address: SocketAddress, options?: SocketOptions): Socket;
}

type D1Database = any;
type CloudflareEnv = {
  DB: D1Database;
  SMTP_HOST: string;
  SMTP_PORT: string;
  SMTP_USER: string;
  SMTP_PASS: string;
  SMTP_FROM: string;
  CONTACT_RECIPIENT_EMAIL: string;
  TWELVE_DATA_API_KEY?: string;
  FINNHUB_API_KEY?: string;
};
