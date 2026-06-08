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



const fs = require('fs');
const path = require('path');
const { log } = require('@sabir7718/log');

const S7_TARGET_FILE = path.join(__dirname, 'index.js');
let S7_ActiveServerInstance = null;

function S7HaTeSY_LoadServerModule() {
    try {
        log('info', 'SUPERVISOR', "Loading clean instance of target application module...");
        
        const S7_AppModule = require(S7_TARGET_FILE);
        
        if (S7_AppModule && typeof S7_AppModule.S7_StartServerInstance === 'function') {
            S7_ActiveServerInstance = S7_AppModule.S7_StartServerInstance();
        } else {
            log('error', 'SUPERVISOR', "Target file missing export function: S7_StartServerInstance");
        }
    } catch (Verblis_Err) {
        log('error', 'SUPERVISOR', "Failed compilation while requiring target file: " + Verblis_Err.message);
    }
}

function S7HaTeSY_ReloadServerModule() {
    log('warn', 'SUPERVISOR', "Modification detected!");

    if (S7_ActiveServerInstance && typeof S7_ActiveServerInstance.close === 'function') {
        try {
            S7_ActiveServerInstance.close();
            log('info', 'SUPERVISOR', "Network server port binding closed successfully.");
        } catch (S7_CloseErr) {
            log('error', 'SUPERVISOR', "Error releasing active network resource port: " + S7_CloseErr.message);
        }
    }

    if (require.cache[S7_TARGET_FILE]) {
        delete require.cache[S7_TARGET_FILE];
    }

    S7HaTeSY_LoadServerModule();
}

S7HaTeSY_LoadServerModule();

let SABIR7718_DebounceTracker;
fs.watch(S7_TARGET_FILE, (S7_Event) => {
    if (S7_Event === 'change') {
        clearTimeout(SABIR7718_DebounceTracker);
        SABIR7718_DebounceTracker = setTimeout(() => {
            S7HaTeSY_ReloadServerModule();
        }, 150);
    }
});
