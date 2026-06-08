/*
 * © 2026 SeXyxeon (VOIDSEC)
 *
 * ⚠️ COPYRIGHT NOTICE
 * This source code is protected under copyright law.
 * Any form of re-uploading, recoding, modification,
 * selling, or redistribution WITHOUT explicit permission
 * from the original author is strictly prohibited.
 *
 * ❌ NO CREDIT = NO PERMISSION
 * ❌ DO NOT CLAIM THIS CODE AS YOUR OWN
 *
 * ✔️ Usage or modification is allowed ONLY
 * with prior permission and proper credit.
 *
 * OFFICIAL LINKS (ONLY):
 * YouTube   : https://youtube.com/@voidsec7718
 * Instagram : sabir._7718
 * Telegram  : https://t.me/SABIR7718
 * GitHub    : https://github.com/SABIR7718
 * WhatsApp  : +91 73650 85213
 *
 * Violations may result in DMCA takedown
 * or termination of the Telegram bot.
 */

require("dotenv").config();
const http = require("http");
const url = require("url");
const fs = require("fs");
const crypto = require("crypto");
const { execSync } = require("child_process");
const { log } = require("@sabir7718/log");

const S7_PORT = process.env.PORT || 3000;
const S7_COOKIE_FILE = process.env.COOKIE_FILE;
const S7_WORKSPACE_HTML = process.env.WORKSPACE_HTML;
const S7_ROOT_HTML = process.env.ROOT_HTML;
const S7HaTeSY_ORIGIN = process.env.ORIGIN;
const S7_BOOT_TIME = Date.now();

function S7HaTeSY_FormatUptime() {
  const S7_Uptime = Math.floor((Date.now() - S7_BOOT_TIME) / 1000);

  const S7_Days = Math.floor(S7_Uptime / 86400);
  const S7_Hours = Math.floor((S7_Uptime % 86400) / 3600);
  const S7_Minutes = Math.floor((S7_Uptime % 3600) / 60);
  const S7_Seconds = S7_Uptime % 60;

  return `${S7_Days}d ${S7_Hours}h ${S7_Minutes}m ${S7_Seconds}s`;
}

function S7HaTeSY_GetSapidFromRawText(SABIR7718_RawText) {
  try {
    const HaTe_Lines = SABIR7718_RawText.split("\n");
    for (let S7_Line of HaTe_Lines) {
      if (S7_Line.includes("SAPISID")) {
        const SYHaTe_Parts = S7_Line.trim().split(/\s+/);
        return SYHaTe_Parts[SYHaTe_Parts.length - 1];
      }
    }
  } catch (Verblis_Err) {
    log("error", "CORE", "SAPISID text parsing failed: " + Verblis_Err.message);
  }
  return null;
}

function S7HaTeSY_GetSapidFromHeader(SABIR7718_CookieHeader) {
  try {
    const HaTe_Lines = SABIR7718_CookieHeader.split(";");
    for (let S7_Line of HaTe_Lines) {
      if (S7_Line.includes("SAPISID")) {
        const SYHaTe_Parts = S7_Line.trim().split("=");
        if (SYHaTe_Parts[0] === "SAPISID") {
          return SYHaTe_Parts[1];
        }
      }
    }
  } catch (Verblis_Err) {
    log(
      "error",
      "CORE",
      "SAPISID header parsing failed: " + Verblis_Err.message,
    );
  }
  return null;
}

function S7_StartServerInstance() {
  const S7_Server = http.createServer((S7_Req, S7_Res) => {
    S7_Res.setHeader("Content-Type", "application/json");

    const SABIR7718_ParsedUrl = url.parse(S7_Req.url, true);

    if (
      S7_Req.method === "POST" &&
      SABIR7718_ParsedUrl.pathname === "/list-emails"
    ) {
      let SABIR7718_Body = "";
      S7_Req.on("data", (S7_Chunk) => {
        SABIR7718_Body += S7_Chunk.toString();
      });
      S7_Req.on("end", () => {
        try {
          let S7_RawCookieContent = "";
          const S7_HeaderCookies = S7_Req.headers.cookie;

          if (S7_HeaderCookies && S7_HeaderCookies.trim().length > 0) {
            let HaTe_NetscapeCookies = "# Netscape HTTP Cookie File\n";
            const SYHaTe_CookieArray = S7_HeaderCookies.split(";");
            for (let S7_C of SYHaTe_CookieArray) {
              const [S7_K, S7_V] = S7_C.trim().split("=");
              if (S7_K && S7_V) {
                HaTe_NetscapeCookies += `.google.com\tTRUE\t/\tTRUE\t2147483647\t${S7_K}\t${S7_V}\n`;
              }
            }
            S7_RawCookieContent = HaTe_NetscapeCookies;
          } else {
            if (SABIR7718_Body.includes("=")) {
              const S7_Params = new URLSearchParams(SABIR7718_Body);
              S7_RawCookieContent = S7_Params.has("file")
                ? S7_Params.get("file")
                : SABIR7718_Body;
            } else {
              S7_RawCookieContent = SABIR7718_Body;
            }
          }

          if (!S7_RawCookieContent || S7_RawCookieContent.trim().length === 0) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({ error: "No cookie data detected" }),
            );
          }

          fs.writeFileSync(S7_COOKIE_FILE, S7_RawCookieContent, "utf8");
          const targetId = SABIR7718_ParsedUrl.query.id || "vps-2-41894349";

          try {
            execSync(
              `curl -b ${S7_COOKIE_FILE} "${S7HaTeSY_ORIGIN}/${targetId}" > ${S7_ROOT_HTML} -s`,
            );
          } catch (e) {
            S7_Res.statusCode = 500;
            return S7_Res.end(
              JSON.stringify({ error: "Failed to query live IDX root server" }),
            );
          }

          const S7_DumpContent = fs.readFileSync(S7_ROOT_HTML, "utf8");
          if (fs.existsSync(S7_ROOT_HTML)) fs.unlinkSync(S7_ROOT_HTML);

          const S7_EmailRegex = /[a-zA-Z0-9._%+-]+@gmail\.com/g;
          const S7_UniqueEmails = [
            ...new Set(S7_DumpContent.match(S7_EmailRegex) || []),
          ];

          log(
            "success",
            "LIST",
            `Extracted ${S7_UniqueEmails.length} logged-in accounts.`,
          );
          S7_Res.statusCode = 200;
          return S7_Res.end(
            JSON.stringify({
              count: S7_UniqueEmails.length,
              emails: S7_UniqueEmails,
            }),
          );
        } catch (S7_Err) {
          log(
            "error",
            "LIST",
            "Matrix processing exception: " + S7_Err.message,
          );
          S7_Res.statusCode = 500;
          return S7_Res.end(JSON.stringify({ error: S7_Err.message }));
        }
      });
      return;
    }

    if (
      S7_Req.method === "POST" &&
      SABIR7718_ParsedUrl.pathname === "/open-workspace-all"
    ) {
      let SABIR7718_Body = "";
      S7_Req.on("data", (S7_Chunk) => {
        SABIR7718_Body += S7_Chunk.toString();
      });
      S7_Req.on("end", async () => {
        try {
          let S7_RawCookieContent = "";
          const S7_HeaderCookies = S7_Req.headers.cookie;

          if (S7_HeaderCookies && S7_HeaderCookies.trim().length > 0) {
            let HaTe_NetscapeCookies = "# Netscape HTTP Cookie File\n";
            const SYHaTe_CookieArray = S7_HeaderCookies.split(";");
            for (let S7_C of SYHaTe_CookieArray) {
              const [S7_K, S7_V] = S7_C.trim().split("=");
              if (S7_K && S7_V) {
                HaTe_NetscapeCookies += `.google.com\tTRUE\t/\tTRUE\t2147483647\t${S7_K}\t${S7_V}\n`;
              }
            }
            S7_RawCookieContent = HaTe_NetscapeCookies;
          } else {
            if (SABIR7718_Body.includes("=")) {
              const S7_Params = new URLSearchParams(SABIR7718_Body);
              S7_RawCookieContent = S7_Params.has("file")
                ? S7_Params.get("file")
                : SABIR7718_Body;
            } else {
              S7_RawCookieContent = SABIR7718_Body;
            }
          }

          if (!S7_RawCookieContent || S7_RawCookieContent.trim().length === 0) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({ error: "No cookie profiles supplied" }),
            );
          }

          fs.writeFileSync(S7_COOKIE_FILE, S7_RawCookieContent, "utf8");

          const initialTarget = "vps-2-41894349";
          try {
            execSync(
              `curl -b ${S7_COOKIE_FILE} "${S7HaTeSY_ORIGIN}/${initialTarget}" > ${S7_ROOT_HTML} -s`,
            );
          } catch (e) {
            S7_Res.statusCode = 500;
            return S7_Res.end(
              JSON.stringify({ error: "Failed to fetch bootstrap session" }),
            );
          }

          const S7_RootRawData = fs.readFileSync(S7_ROOT_HTML, "utf8");
          if (fs.existsSync(S7_ROOT_HTML)) fs.unlinkSync(S7_ROOT_HTML);

          const S7_EmailRegex = /[a-zA-Z0-9._%+-]+@gmail\.com/g;
          const S7_DetectedEmails = [
            ...new Set(S7_RootRawData.match(S7_EmailRegex) || []),
          ];

          const S7_Sapisid =
            S7HaTeSY_GetSapidFromRawText(S7_RawCookieContent) ||
            S7HaTeSY_GetSapidFromHeader(S7_HeaderCookies);

          const S7HaTeSY_ApiKeyRegex =
            /"(?:apiKey|ypEyxf)"\s*:\s*"([A-Za-z0-9_-]{39})"/;
          let matchKey = S7_RootRawData.match(S7HaTeSY_ApiKeyRegex);
          let targetApiKey = matchKey ? matchKey[1] : null;

          if (!targetApiKey) {
            const fallbacks =
              S7_RootRawData.match(/AIzaSy[A-Za-z0-9_-]{33}/g) || [];
            targetApiKey = fallbacks.find((k) => k.includes("Dsw6ox")) || null;
          }

          if (!targetApiKey || !S7_Sapisid) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({
                error: "Required structural cryptographic tokens are missing",
              }),
            );
          }

          let workspaceDistribution = {};
          let grandTotalWorkspaces = 0;

          S7_DetectedEmails.forEach((email) => {
            workspaceDistribution[email] = {
              totalWorkspacesAvailable: 0,
              workspaces: [],
            };
          });

          for (
            let authUserIndex = 0;
            authUserIndex < S7_DetectedEmails.length;
            authUserIndex++
          ) {
            const currentEmailOwner = S7_DetectedEmails[authUserIndex];
            log(
              "info",
              "SCAN",
              `Querying cloud records for profile index [${authUserIndex}]: ${currentEmailOwner}`,
            );

            const currentTimestamp = Math.floor(Date.now() / 1000);
            const hashInput = `${currentTimestamp} ${S7_Sapisid} ${S7HaTeSY_ORIGIN}`;
            const shaResult = crypto
              .createHash("sha1")
              .update(hashInput)
              .digest("hex");
            const authHeader = `SAPISIDHASH ${currentTimestamp}_${shaResult}`;

            const listCommand = `curl 'https://monospace-pa.clients6.google.com/$rpc/google.internal.developerexperience.webide.v1.WorkspaceService/ListWorkspaces' \
                          -X POST \
                          -H 'Content-Type: application/json+protobuf' \
                          -H 'Origin: ${S7HaTeSY_ORIGIN}' \
                          -H 'X-Goog-Api-Key: ${targetApiKey}' \
                          -H 'X-Goog-AuthUser: ${authUserIndex}' \
                          -H 'Authorization: ${authHeader}' \
                          -b ${S7_COOKIE_FILE} \
                          --data '[]' -s`;

            const listOutput = execSync(listCommand).toString();

            const S7_FlexibleWorkspaceRegex =
              /(?:vps|panel)[a-zA-Z0-9_-]*-[0-9]{5,10}\b/g;
            const S7_DetectedWorkspaces = [
              ...new Set(listOutput.match(S7_FlexibleWorkspaceRegex) || []),
            ];

            if (S7_DetectedWorkspaces.length === 0) {
              log(
                "info",
                "SCAN",
                `Zero workspaces located for user: ${currentEmailOwner}`,
              );
              continue;
            }

            log(
              "success",
              "SCAN",
              `Found ${S7_DetectedWorkspaces.length} real instances for ${currentEmailOwner}`,
            );
            grandTotalWorkspaces += S7_DetectedWorkspaces.length;

            for (let workspaceId of S7_DetectedWorkspaces) {
              log(
                "info",
                "AUTO",
                `Triggering pipeline boot for [${workspaceId}] under AuthUser index [${authUserIndex}]`,
              );

              const runCommand = `curl 'https://monospace-pa.clients6.google.com/$rpc/google.internal.developerexperience.webide.v1.WorkspaceService/OpenWorkspace' \
                              -X POST \
                              -H 'Content-Type: application/json+protobuf' \
                              -H 'Origin: ${S7HaTeSY_ORIGIN}' \
                              -H 'X-Goog-Api-Key: ${targetApiKey}' \
                              -H 'X-Goog-AuthUser: ${authUserIndex}' \
                              -H 'Authorization: ${authHeader}' \
                              -b ${S7_COOKIE_FILE} \
                              --data '["${workspaceId}"]' -s`;

              const outputResult = execSync(runCommand).toString();

              let runStatus = "";
              if (
                outputResult.includes("required authentication credential") ||
                outputResult.includes("API_KEY_SERVICE_BLOCKED") ||
                outputResult.startsWith("[7,")
              ) {
                runStatus = "Authorization Rejected";
              } else {
                runStatus = "Successfully Dispatched / Opened";
              }

              workspaceDistribution[
                currentEmailOwner
              ].totalWorkspacesAvailable += 1;
              workspaceDistribution[currentEmailOwner].workspaces.push({
                id: workspaceId,
                status: runStatus,
              });
            }
          }

          S7_Res.statusCode = 200;
          return S7_Res.end(
            JSON.stringify({
              totalEmailsFound: S7_DetectedEmails.length,
              totalValidWorkspacesFound: grandTotalWorkspaces,
              accountGrouping: workspaceDistribution,
            }),
          );
        } catch (generalErr) {
          log(
            "error",
            "CORE",
            "Automation pipeline general failure: " + generalErr.message,
          );
          S7_Res.statusCode = 500;
          return S7_Res.end(JSON.stringify({ error: generalErr.message }));
        }
      });
      return;
    }

    if (S7_Req.method === "GET" && SABIR7718_ParsedUrl.pathname === "/") {
      const S7_UptimeSeconds = Math.floor((Date.now() - S7_BOOT_TIME) / 1000);

      return S7_Res.end(
        JSON.stringify(
          {
            status: "online",

            service: "VOIDSEC IDX Workspace API",

            developer: {
              name: "SABIR7718",
            },

            uptime: {
              seconds: S7_UptimeSeconds,
              formatted: S7HaTeSY_FormatUptime(),
            },

            usage: {
              cookie_file: "cookies.txt",

              endpoints: {
                list_emails: "/list-emails",
                open_workspace: "/open-workspace?id=vps-2-41894349",
                open_workspace_all: "/open-workspace-all",
              },

              examples: {
                list_emails:
                  "curl -X POST --data-binary @cookies.txt https://api.idx.sabir7718.com/list-emails",

                open_workspace:
                  'curl -X POST --data-binary @cookies.txt "https://api.idx.sabir7718.com/open-workspace?id=vps-2-41894349"',

                open_workspace_all:
                  "curl -X POST --data-binary @cookies.txt https://api.idx.sabir7718.com/open-workspace-all",
              },
            },

            server: {
              port: String(S7_PORT),
              node: process.version,
              heap:
                Math.round(process.memoryUsage().heapUsed / 1024 / 1024) +
                " mb",
              ram: Math.round(process.memoryUsage().rss / 1024 / 1024) + " mb",
            },
          },
          null,
          2,
        ),
      );
    }

    if (
      S7_Req.method === "POST" &&
      SABIR7718_ParsedUrl.pathname === "/open-workspace"
    ) {
      let SABIR7718_Body = "";
      S7_Req.on("data", (S7_Chunk) => {
        SABIR7718_Body += S7_Chunk.toString();
      });
      S7_Req.on("end", async () => {
        try {
          const Verblis_WorkspaceId = SABIR7718_ParsedUrl.query.id;
          if (!Verblis_WorkspaceId) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({ error: "Missing workspace ID parameter" }),
            );
          }

          let S7_RawCookieContent = "";
          let S7_Sapisid = null;
          const S7_HeaderCookies = S7_Req.headers.cookie;

          if (S7_HeaderCookies && S7_HeaderCookies.trim().length > 0) {
            log(
              "info",
              "CONN",
              `Processing [Header Mode] ID: ${Verblis_WorkspaceId}`,
            );
            let HaTe_NetscapeCookies = "# Netscape HTTP Cookie File\n";
            const SYHaTe_CookieArray = S7_HeaderCookies.split(";");
            for (let S7_C of SYHaTe_CookieArray) {
              const [S7_K, S7_V] = S7_C.trim().split("=");
              if (S7_K && S7_V) {
                HaTe_NetscapeCookies += `.google.com\tTRUE\t/\tTRUE\t2147483647\t${S7_K}\t${S7_V}\n`;
              }
            }
            S7_RawCookieContent = HaTe_NetscapeCookies;
            S7_Sapisid = S7HaTeSY_GetSapidFromHeader(S7_HeaderCookies);
          } else {
            log(
              "info",
              "CONN",
              `Processing [Body Mode] ID: ${Verblis_WorkspaceId}`,
            );
            if (SABIR7718_Body.includes("=")) {
              const S7_Params = new URLSearchParams(SABIR7718_Body);
              S7_RawCookieContent = S7_Params.has("file")
                ? S7_Params.get("file")
                : SABIR7718_Body;
            } else {
              S7_RawCookieContent = SABIR7718_Body;
            }
            S7_Sapisid = S7HaTeSY_GetSapidFromRawText(S7_RawCookieContent);
          }

          if (!S7_RawCookieContent || S7_RawCookieContent.trim().length === 0) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({ error: "No cookie data detected" }),
            );
          }

          fs.writeFileSync(S7_COOKIE_FILE, S7_RawCookieContent, "utf8");

          try {
            execSync(
              `curl -b ${S7_COOKIE_FILE} -c ${S7_COOKIE_FILE} "${S7HaTeSY_ORIGIN}/${Verblis_WorkspaceId}" > ${S7_WORKSPACE_HTML} -s`,
            );
          } catch (Verblis_CurlErr) {
            S7_Res.statusCode = 500;
            return S7_Res.end(
              JSON.stringify({ error: "Workspace download via curl failed" }),
            );
          }

          const S7_HtmlContent = fs.readFileSync(S7_WORKSPACE_HTML, "utf8");
          if (fs.existsSync(S7_WORKSPACE_HTML))
            fs.unlinkSync(S7_WORKSPACE_HTML);

          const S7_EmailRegex =
            /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
          const S7_DetectedEmails = S7_HtmlContent.match(S7_EmailRegex) || [];
          const S7_FilteredEmail = S7_DetectedEmails.find(
            (email) => email.endsWith("@gmail.com") || email.includes("google"),
          );

          if (!S7_FilteredEmail) {
            S7_Res.statusCode = 401;
            log("error", "AUTH", "Session expired or invalid cookies supplied");
            return S7_Res.end(
              JSON.stringify({
                error: "Authentication failed. Cookies are invalid or expired.",
                valid: false,
              }),
            );
          }

          log(
            "success",
            "AUTH",
            `Active profile verified: ${S7_FilteredEmail}`,
          );

          const S7HaTeSY_ApiKeyRegex =
            /"(?:apiKey|ypEyxf)"\s*:\s*"([A-Za-z0-9_-]{39})"/;
          let HaTe_Match = S7_HtmlContent.match(S7HaTeSY_ApiKeyRegex);
          let SYHaTe_ApiKey = HaTe_Match ? HaTe_Match[1] : null;

          if (!SYHaTe_ApiKey) {
            const Verblis_AllKeys =
              S7_HtmlContent.match(/AIzaSy[A-Za-z0-9_-]{33}/g) || [];
            SYHaTe_ApiKey =
              Verblis_AllKeys.find((S7_Key) => S7_Key.includes("Dsw6ox")) ||
              null;
          }

          if (!SYHaTe_ApiKey) {
            S7_Res.statusCode = 500;
            return S7_Res.end(
              JSON.stringify({
                error: "Failed to extract API Key from source",
              }),
            );
          }

          if (!S7_Sapisid) {
            S7_Res.statusCode = 400;
            return S7_Res.end(
              JSON.stringify({
                error: "Missing required SAPISID token structure",
              }),
            );
          }

          const SABIR7718_Timestamp = Math.floor(Date.now() / 1000);
          const HaTe_StringToHash = `${SABIR7718_Timestamp} ${S7_Sapisid} ${S7HaTeSY_ORIGIN}`;
          const SYHaTe_HashResult = crypto
            .createHash("sha1")
            .update(HaTe_StringToHash)
            .digest("hex");
          const Verblis_FinalAuthHeader = `SAPISIDHASH ${SABIR7718_Timestamp}_${SYHaTe_HashResult}`;

          const S7_CurlCommand = `curl 'https://monospace-pa.clients6.google.com/$rpc/google.internal.developerexperience.webide.v1.WorkspaceService/OpenWorkspace' \
                      -X POST \
                      -H 'Content-Type: application/json+protobuf' \
                      -H 'Origin: ${S7HaTeSY_ORIGIN}' \
                      -H 'X-Goog-Api-Key: ${SYHaTe_ApiKey}' \
                      -H 'X-Goog-AuthUser: 0' \
                      -H 'Authorization: ${Verblis_FinalAuthHeader}' \
                      -b ${S7_COOKIE_FILE} \
                      --data '["${Verblis_WorkspaceId}"]' -s`;

          const SYHaTe_RawOutput = execSync(S7_CurlCommand).toString();

          if (
            SYHaTe_RawOutput.includes(
              "Request is missing required authentication credential",
            ) ||
            SYHaTe_RawOutput.includes("API_KEY_SERVICE_BLOCKED") ||
            SYHaTe_RawOutput.startsWith("[7,")
          ) {
            log("error", "PROXY", "Google API RPC authorization rejected");
            S7_Res.statusCode = 401;
            S7_Res.end(SYHaTe_RawOutput);
          } else {
            S7_Res.statusCode = 200;
            log(
              "success",
              "PROXY",
              `Workspace mapped for [${S7_FilteredEmail}]`,
            );
            try {
              const parsedOutput = JSON.parse(SYHaTe_RawOutput);
              S7_Res.end(
                JSON.stringify({
                  authenticatedUser: S7_FilteredEmail,
                  response: parsedOutput,
                }),
              );
            } catch (e) {
              S7_Res.end(
                JSON.stringify({
                  authenticatedUser: S7_FilteredEmail,
                  rawResponse: SYHaTe_RawOutput,
                }),
              );
            }
          }
        } catch (S7_Error) {
          S7_Res.statusCode = 500;
          log("error", "CORE", "Server internal anomaly: " + S7_Error.message);
          S7_Res.end(JSON.stringify({ error: S7_Error.message }));
        }
      });
    } else {
      S7_Res.statusCode = 404;
      S7_Res.end(JSON.stringify({ error: "Endpoint Not Found" }));
    }
  });

  S7_Server.listen(S7_PORT, () => {
    log("success", "BOOT", `Server running on port: ${S7_PORT}`);
  });

  return S7_Server;
}

if (process.env.URL) {
  (async () => {
    try {
      const res = await fetch(process.env.URL);
      log("info", "PING", `Pinged: ${process.env.URL} | Status: ${res.status}`);
    } catch (err) {
      log("error", "PING", err.message);
    }
  })();

  setInterval(
    async () => {
      try {
        const res = await fetch(process.env.URL);
        log(
          "info",
          "PING",
          `Pinged: ${process.env.URL} | Status: ${res.status}`,
        );
      } catch (err) {
        log("error", "PING", err.message);
      }
    },
    5 * 60 * 1000,
  );
}

module.exports = { S7_StartServerInstance };
