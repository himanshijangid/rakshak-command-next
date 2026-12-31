import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { GET, HEAD } from "../src/app/download/guard-app/route.js";
const expectedSha = "003e7e1b0424e659932641662f913e330fbd7141973e999778bcef0737fa4bc5";
const url = "https://rakshakcommand.in/download/guard-app";
const make = (userAgent, method="GET") => new Request(url,{method,headers:{"user-agent":userAgent}});
const android = GET(make("Mozilla/5.0 (Linux; Android 14; Pixel 8)"));
assert.equal(android.status,200);
assert.match(android.headers.get("content-type"),/android.package-archive/);
assert.equal(android.headers.get("x-robots-tag"),"noindex");
assert.match(android.headers.get("content-disposition"),/attachment/);
const digest=createHash("sha256").update(Buffer.from(await android.arrayBuffer())).digest("hex");
assert.equal(digest,expectedSha);
for (const ua of ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)", "Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X)"]) {
  const res=GET(make(ua));assert.equal(res.status,302);
  assert.equal(res.headers.get("location"),"https://rakshak-command-operations.laceyorbit2048.chatgpt.site/guard?install=ios");
  assert.equal(res.headers.get("x-robots-tag"),"noindex");
  assert.equal(HEAD(make(ua,"HEAD")).status,302);
}
const desktop=GET(make("Mozilla/5.0 (Windows NT 10.0; Win64; x64)"));
assert.equal(desktop.status,200);
assert.equal(createHash("sha256").update(Buffer.from(await desktop.arrayBuffer())).digest("hex"),expectedSha);
const head=HEAD(make("Android","HEAD")); assert.equal(head.status,200);assert.equal(await head.text(),"");
console.log("PASS: Android & desktop return unchanged APK; iPhone, iPad & iPod redirect; HEAD and noindex verified");
