import { Elysia } from "elysia";

const app = new Elysia().get("/", () => "Hello Elysia").listen(3000);

const baseUrl = "https://site.api.espn.com/apis/site/v2/sports/football/nfl/";

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
