import { Elysia } from "elysia";

const port = Number(process.env.PORT ?? 4000);

new Elysia()
  .get("/health", () => ({
    status: "ok",
    service: "aurelia-backend"
  }))
  .listen(port);

console.log(`Aurelia backend listening on port ${port}`);
