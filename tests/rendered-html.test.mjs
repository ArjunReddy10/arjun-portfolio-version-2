import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the portfolio shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Arjun Reddy Banda/);
  assert.match(html, /Full-Stack Engineer/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /Starter Project|Your site is taking shape/);
});

test("preserves critical portfolio content and working destinations", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  for (const project of ["GB.OS", "Federal Data Intelligence Pipeline", "OncoProfiling", "Seetha Kalyanam"]) {
    assert.match(page, new RegExp(project.replace(".", "\\.")));
  }

  for (const destination of [
    "https://arjunreddy10.github.io/gb-os-v2/",
    "https://arjunreddy10.github.io/seetha-kalyanam/",
    "mailto:arjunreddybanda08@gmail.com",
    "tel:+18046160452",
    "./arjun-reddy-banda-resume.pdf",
  ]) {
    assert.ok(page.includes(destination), `missing ${destination}`);
  }

  assert.match(page, /Enter explore mode/);
  assert.match(page, /Interactive skill tree/);
  assert.match(page, /Journey timeline/);
  assert.match(layout, /canonical/);
  assert.match(packageJson, /"@react-three\/fiber"/);
  assert.match(packageJson, /"motion"/);
});
