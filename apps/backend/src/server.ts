import { createApp } from "./app";
import { getEnvironment } from "./config/env";

const env = getEnvironment();
const app = createApp(env);

const server = app.listen(env.PORT, () => {
  console.info(
    JSON.stringify({
      level: "info",
      event: "server_listening",
      port: env.PORT,
      environment: env.NODE_ENV,
    }),
  );
});

let isShuttingDown = false;

function shutdown(signal: NodeJS.Signals): void {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  console.info(JSON.stringify({ level: "info", event: "server_shutdown", signal }));

  server.close((error) => {
    if (error) {
      console.error(
        JSON.stringify({
          level: "error",
          event: "server_shutdown_error",
          errorName: error.name,
        }),
      );
      process.exitCode = 1;
    }
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

server.on("error", (error: NodeJS.ErrnoException) => {
  console.error(
    JSON.stringify({
      level: "error",
      event: "server_start_error",
      errorCode: error.code,
    }),
  );
  process.exitCode = 1;
});
