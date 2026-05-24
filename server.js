const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const initCycleTLS = require("cycletls");
const puppeteer = require("puppeteer");

const PORT = 3000;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36";
const JA3 = "771,4865-4866-4867-49195-49199-49196-49200-52393-52392-49171-49172-156-157-47-53,0-23-65281-10-11-35-16-5-13-18-51-45-43-27-17513,29-23-24,0";

let cycleTLS;

// Step 1: CycleTLS gets t= token from play.blooket.com (no browser needed)
async function getTToken(gameId) {
  const res = await cycleTLS(`https://play.blooket.com/play?id=${gameId}`, {
    headers: {
      "accept": "text/html,application/xhtml+xml,*/*;q=0.8",
      "accept-language": "en-US,en;q=0.9",
      "upgrade-insecure-requests": "1",
      "user-agent": UA,
    },
    ja3: JA3,
    userAgent: UA,
  }, "GET");
  const body = await res.text();
  const match = body.match(/[?&]t=([a-f0-9]+)/);
  if (match) return match[1];
  throw new Error(`Could not find t= token. Status: ${res.status}`);
}

// Step 2: Puppeteer hits the landing page just long enough to get bsid cookie + liveGameCode
async function getBsidAndGameCode(tToken) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setRequestInterception(true);
  page.on("request", req => {
    const type = req.resourceType();
    if (["image", "stylesheet", "font", "media"].includes(type)) req.abort();
    else req.continue();
  });

  const resultPromise = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Timed out waiting for bsid")), 15000);
    page.on("response", async (response) => {
      if (response.url().includes("/api/playersessions/landings")) {
        try {
          const json = await response.json();
          const cookies = await page.cookies();
          const bsidCookie = cookies.find(c => c.name === "bsid");
          if (bsidCookie && json.liveGameCode) {
            clearTimeout(timeout);
            resolve({ bsid: `bsid=${bsidCookie.value}`, liveGameCode: json.liveGameCode });
          }
        } catch {}
      }
    });
  });

  await page.goto(`https://goldquest.blooket.com/gold/play/landing?t=${tToken}`, {
    waitUntil: "domcontentloaded",
  });

  const result = await resultPromise;
  await browser.close();
  return result;
}

// Step 3: CycleTLS fires the firebase/join PUT
async function firebaseJoin(liveGameCode, playerName, bsid) {
  const body = JSON.stringify({ id: String(liveGameCode), name: playerName });
  const res = await cycleTLS(`https://fb.blooket.com/c/firebase/join`, {
    body,
    headers: {
      "accept": "application/json, text/plain, */*",
      "content-type": "application/json",
      "origin": "https://goldquest.blooket.com",
      "referer": "https://goldquest.blooket.com/",
      "user-agent": UA,
      "cookie": bsid,
    },
    ja3: JA3,
    userAgent: UA,
  }, "PUT");
  const text = await res.text();
  return JSON.parse(text);
}

async function getToken(gameId, playerName) {
  const tToken = await getTToken(gameId);
  console.log("t=", tToken);
  const { bsid, liveGameCode } = await getBsidAndGameCode(tToken);
  console.log("bsid=", bsid ? "ok" : "MISSING", "| liveGameCode=", liveGameCode);
  if (!liveGameCode) throw new Error("Failed to get liveGameCode");
  return firebaseJoin(liveGameCode, playerName, bsid);
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }

  if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(fs.readFileSync(path.join(__dirname, "index.html")));
    return;
  }

  if (req.url === "/favicon.ico") { res.writeHead(204); res.end(); return; }

  if (req.method === "GET" && (req.url === "/style.css" || req.url === "/script.js" || req.url === "/bblogo.png" || req.url === "/checker.png")) {
    const filePath = path.join(__dirname, req.url);
    const ext = path.extname(filePath);
    const types = { ".js": "application/javascript", ".css": "text/css", ".png": "image/png" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(fs.readFileSync(filePath));
    return;
  }

  if (req.method === "POST" && req.url === "/") {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", async () => {
      try {
        const { id, name } = JSON.parse(body);
        const token = await getToken(id, name);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(token));
      } catch (err) {
        console.error("ERROR:", err.message);
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  const parts = req.url.slice(1).split("/");
  if (req.method === "GET" && parts[0] && parts[1]) {
    try {
      const token = await getToken(parts[0], decodeURIComponent(parts[1]));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(token, null, 2));
    } catch (err) {
      console.error("ERROR:", err.message);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  res.writeHead(404); res.end();
});

server.listen(PORT, async () => {
  console.log(`Server at http://localhost:${PORT}`);
  cycleTLS = await initCycleTLS();
  console.log("Ready.");
});
