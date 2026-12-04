import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const WEB_FILES = [
  "index.html",
  "css/styles.css",
  "js/i18n.js",
  "js/data.js",
  "js/cli.js",
  "js/modal.js",
  "js/main.js"
];

const JS_FILES = [
  "js/i18n.js",
  "js/data.js",
  "js/cli.js",
  "js/modal.js",
  "js/main.js"
];

const MAX_UNCOMPRESSED_BYTES = 250 * 1024; // 250 KB (NFR-06)

function readProjectFile(relativePath) {
  const fileUrl = new URL("../" + relativePath, import.meta.url);
  return fs.readFileSync(fileUrl, "utf8");
}

function createMockElement(tagName = "div") {
  const element = {
    tagName: tagName.toUpperCase(),
    className: "",
    textContent: "",
    value: "",
    scrollTop: 0,
    scrollHeight: 120,
    children: [],
    attributes: {},
    listeners: {},
    get firstChild() {
      return this.children[0] || null;
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    removeChild(child) {
      const idx = this.children.indexOf(child);
      if (idx !== -1) {
        this.children.splice(idx, 1);
      }
      return child;
    },
    setAttribute(name, val) {
      this.attributes[name] = String(val);
    },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name)
        ? this.attributes[name]
        : null;
    },
    addEventListener(type, handler) {
      this.listeners[type] = handler;
    },
    focus() {}
  };
  return element;
}

function runCheck(name, fn) {
  try {
    fn();
    console.log(`[PASS] ${name}`);
  } catch (err) {
    console.error(`[FAIL] ${name}`);
    throw err;
  }
}

/* ==========================================================================
   1. index.html Security Headers, UTF-8 Charset, External Links & i18n Keys
   ========================================================================== */
const indexHtml = readProjectFile("index.html");

runCheck("1a. index.html declares UTF-8 charset", () => {
  assert.match(
    indexHtml,
    /<meta\s+charset=["']utf-8["']\s*\/?>/i,
    "index.html must include <meta charset=\"UTF-8\">"
  );
});

runCheck("1b. index.html includes a Content-Security-Policy meta tag", () => {
  const metaTags = indexHtml.match(/<meta\b[^>]*>/gi) || [];
  const cspTag = metaTags.find((tag) =>
    /http-equiv\s*=\s*["']Content-Security-Policy["']/i.test(tag)
  );
  assert.ok(cspTag, 'Missing <meta http-equiv="Content-Security-Policy"> tag');

  const contentMatch = cspTag.match(/\bcontent\s*=\s*(["'])([\s\S]*?)\1/i);
  assert.ok(contentMatch, "Content-Security-Policy meta tag is missing a valid content attribute");

  const policy = contentMatch[2];
  assert.ok(policy.includes("default-src 'self'"), "CSP must restrict default-src to 'self'");
  assert.ok(policy.includes("script-src 'self'"), "CSP must restrict script-src to 'self'");
  assert.ok(policy.includes("object-src 'none'"), "CSP must disable object-src");
});

runCheck("1c. All target=\"_blank\" links in index.html enforce rel=\"noopener noreferrer\"", () => {
  const anchorTags = indexHtml.match(/<a\b[^>]*>/gi) || [];
  const blankLinks = anchorTags.filter((tag) => /target=["']_blank["']/i.test(tag));

  assert.ok(blankLinks.length >= 2, "Expected at least GitHub and LinkedIn external links");

  for (const tag of blankLinks) {
    const relMatch = tag.match(/rel=["']([^"']+)["']/i);
    assert.ok(relMatch, `External link missing rel attribute: ${tag}`);
    const tokens = relMatch[1].toLowerCase().split(/\s+/);
    assert.ok(
      tokens.includes("noopener") && tokens.includes("noreferrer"),
      `External link must contain both noopener and noreferrer: ${tag}`
    );
  }
});

/* ==========================================================================
   2. XSS-Safe DOM Usage, Placeholder Sweep & PII / Credential Hygiene
   ========================================================================== */
runCheck("2a. JS files contain zero unguarded innerHTML or dangerous DOM sinks", () => {
  const forbiddenSinkPatterns = [
    { label: "innerHTML", regex: /\.innerHTML\b/ },
    { label: "outerHTML", regex: /\.outerHTML\b/ },
    { label: "insertAdjacentHTML", regex: /\.insertAdjacentHTML\b/ },
    { label: "document.write", regex: /document\.write\b/ },
    { label: "eval()", regex: /\beval\s*\(/ },
    { label: "new Function()", regex: /\bnew\s+Function\s*\(/ }
  ];

  for (const filePath of JS_FILES) {
    const source = readProjectFile(filePath);
    for (const sink of forbiddenSinkPatterns) {
      assert.ok(
        !sink.regex.test(source),
        `Forbidden DOM/execution sink (${sink.label}) detected in ${filePath}`
      );
    }
  }
});

runCheck("2b. Web files contain zero placeholder markers or forbidden PII/secrets", () => {
  const forbiddenPatterns = [
    { label: "TODO marker", regex: /\bTODO\b/i },
    { label: "FIXME marker", regex: /\bFIXME\b/i },
    { label: "Lorem ipsum placeholder", regex: /lorem\s+ipsum/i },
    { label: "Excluded student ID (24B031778)", regex: /24B031778/i },
    { label: "InfinityFree internal username prefix (if0_)", regex: /\bif0_/i },
    { label: "API_KEY identifier", regex: /\bAPI_KEY\b/ }
  ];

  for (const filePath of WEB_FILES) {
    const content = readProjectFile(filePath);
    for (const rule of forbiddenPatterns) {
      assert.ok(
        !rule.regex.test(content),
        `Forbidden pattern (${rule.label}) found in ${filePath}`
      );
    }
  }
});

/* ==========================================================================
   3. Trilingual Parity (kk, ru, en) & VM Runtime Verification
   ========================================================================== */
const sandboxWindow = {
  document: {
    createElement: createMockElement
  }
};
const vmContext = vm.createContext({
  window: sandboxWindow,
  document: sandboxWindow.document
});

vm.runInContext(readProjectFile("js/i18n.js"), vmContext, { filename: "js/i18n.js" });
vm.runInContext(readProjectFile("js/data.js"), vmContext, { filename: "js/data.js" });
vm.runInContext(readProjectFile("js/cli.js"), vmContext, { filename: "js/cli.js" });

const { PortfolioI18N, PortfolioData, PortfolioCLI } = sandboxWindow;

function assertTrilingualNode(enNode, kkNode, ruNode, keyPath) {
  if (typeof enNode === "string") {
    assert.equal(typeof kkNode, "string", `Missing or non-string kk value for "${keyPath}"`);
    assert.equal(typeof ruNode, "string", `Missing or non-string ru value for "${keyPath}"`);
    assert.ok(enNode.trim().length > 0, `Empty en string for "${keyPath}"`);
    assert.ok(kkNode.trim().length > 0, `Empty kk string for "${keyPath}"`);
    assert.ok(ruNode.trim().length > 0, `Empty ru string for "${keyPath}"`);
    return;
  }

  if (Array.isArray(enNode)) {
    assert.ok(Array.isArray(kkNode), `Expected array in kk for "${keyPath}"`);
    assert.ok(Array.isArray(ruNode), `Expected array in ru for "${keyPath}"`);
    assert.equal(
      kkNode.length,
      enNode.length,
      `Array length mismatch in kk for "${keyPath}" (${kkNode.length} vs ${enNode.length})`
    );
    assert.equal(
      ruNode.length,
      enNode.length,
      `Array length mismatch in ru for "${keyPath}" (${ruNode.length} vs ${enNode.length})`
    );
    for (let i = 0; i < enNode.length; i += 1) {
      assertTrilingualNode(enNode[i], kkNode[i], ruNode[i], `${keyPath}[${i}]`);
    }
    return;
  }

  if (enNode && typeof enNode === "object") {
    assert.ok(kkNode && typeof kkNode === "object", `Expected object in kk for "${keyPath}"`);
    assert.ok(ruNode && typeof ruNode === "object", `Expected object in ru for "${keyPath}"`);
    for (const subKey of Object.keys(enNode)) {
      assertTrilingualNode(enNode[subKey], kkNode[subKey], ruNode[subKey], `${keyPath}.${subKey}`);
    }
    return;
  }

  assert.fail(`Unsupported translation value type at "${keyPath}"`);
}

runCheck("3a. js/i18n.js has complete kk, ru, and en parity and valid Kazakh UTF-8", () => {
  assert.ok(PortfolioI18N, "PortfolioI18N was not attached to window");
  assert.deepEqual(Array.from(PortfolioI18N.SUPPORTED_LANGS), ["kk", "ru", "en"]);

  const { en, kk, ru } = PortfolioI18N.TRANSLATIONS;
  assert.ok(en && kk && ru, "Missing kk, ru, or en dictionary in TRANSLATIONS");

  const enKeys = Object.keys(en);
  assert.ok(enKeys.length > 0, "English translation dictionary cannot be empty");

  for (const key of enKeys) {
    assertTrilingualNode(en[key], kk[key], ru[key], `TRANSLATIONS.${key}`);
  }

  // Verify every data-i18n* attribute in index.html maps to a real key in TRANSLATIONS.en
  const attrMatches = indexHtml.matchAll(/data-i18n(?:-[a-z]+)?=["']([^"']+)["']/g);
  for (const match of attrMatches) {
    const attrKey = match[1];
    assert.ok(
      Object.prototype.hasOwnProperty.call(en, attrKey),
      `index.html references missing i18n key: "${attrKey}"`
    );
  }

  // Verify UTF-8 Kazakh Cyrillic diacritics decoded cleanly without mojibake
  const kkSerialized = JSON.stringify(kk);
  assert.match(kkSerialized, /[әғқңөұүһі]/i, "Kazakh translations must preserve Cyrillic diacritics");
  assert.ok(!/Ã|Ð/.test(kkSerialized), "Detected potential UTF-8 mojibake in Kazakh strings");
});

runCheck("3b. js/data.js items have complete kk, ru, and en titles, summaries, and modal details", () => {
  assert.ok(PortfolioData, "PortfolioData was not attached to window");

  const { EDUCATION_DATA, WORK_ITEMS, SPORTS_DATA } = PortfolioData;

  assert.ok(Array.isArray(EDUCATION_DATA) && EDUCATION_DATA.length >= 2);
  for (const edu of EDUCATION_DATA) {
    for (const field of ["period", "institution", "program", "detail"]) {
      assertTrilingualNode(
        edu[field].en,
        edu[field].kk,
        edu[field].ru,
        `EDUCATION_DATA.${edu.id}.${field}`
      );
    }
  }

  assert.ok(Array.isArray(WORK_ITEMS) && WORK_ITEMS.length === 5);
  for (const item of WORK_ITEMS) {
    assertTrilingualNode(item.title.en, item.title.kk, item.title.ru, `WORK_ITEMS.${item.id}.title`);
    assertTrilingualNode(
      item.summary.en,
      item.summary.kk,
      item.summary.ru,
      `WORK_ITEMS.${item.id}.summary`
    );
    assertTrilingualNode(
      item.highlights.en,
      item.highlights.kk,
      item.highlights.ru,
      `WORK_ITEMS.${item.id}.highlights`
    );
    assert.ok(
      Array.isArray(item.tags) && item.tags.length > 0,
      `WORK_ITEMS.${item.id}.tags must be a non-empty array`
    );
  }

  assert.ok(Array.isArray(SPORTS_DATA) && SPORTS_DATA.length >= 3);
  for (const sport of SPORTS_DATA) {
    assertTrilingualNode(
      sport.title.en,
      sport.title.kk,
      sport.title.ru,
      `SPORTS_DATA.${sport.id}.title`
    );
    assertTrilingualNode(
      sport.description.en,
      sport.description.kk,
      sport.description.ru,
      `SPORTS_DATA.${sport.id}.description`
    );
    if (sport.award !== null) {
      assertTrilingualNode(
        sport.award.en,
        sport.award.kk,
        sport.award.ru,
        `SPORTS_DATA.${sport.id}.award`
      );
    }
  }
});

runCheck("3c. js/cli.js renders commands and XSS payloads strictly via textContent in VM", () => {
  assert.ok(PortfolioCLI, "PortfolioCLI was not attached to window");

  const outputEl = createMockElement("div");
  const formEl = createMockElement("form");
  const inputEl = createMockElement("input");
  const clearBtnEl = createMockElement("button");

  const cli = PortfolioCLI.createCLIController(
    { outputEl, formEl, inputEl, clearBtnEl, chipButtons: [] },
    () => "kk"
  );

  for (const cmd of ["whoami", "skills", "education", "sports", "contact", "help"]) {
    cli.executeCommand(cmd);
  }

  const xssPayload = "<script>alert('xss')</script>";
  cli.executeCommand(xssPayload);

  const lastEntry = outputEl.children[outputEl.children.length - 1];
  assert.ok(lastEntry, "CLI output should contain an entry for the XSS payload test");
  assert.equal(lastEntry.children[0].textContent, `guest@nurali:~$ ${xssPayload}`);
  assert.equal(lastEntry.innerHTML, undefined, "CLI nodes must never populate innerHTML");
});

/* ==========================================================================
   4. Performance Payload Budget (< 250 KB Uncompressed — NFR-06)
   ========================================================================== */
runCheck("4. Total uncompressed payload across all 7 files stays under 250 KB", () => {
  let totalBytes = 0;

  for (const filePath of WEB_FILES) {
    const content = readProjectFile(filePath);
    const bytes = Buffer.byteLength(content, "utf8");
    totalBytes += bytes;
    console.log(`   - ${filePath.padEnd(16)} : ${(bytes / 1024).toFixed(2)} KB (${bytes} B)`);
  }

  const totalKb = (totalBytes / 1024).toFixed(2);
  console.log(`   - Total payload    : ${totalKb} KB (${totalBytes} B / ${MAX_UNCOMPRESSED_BYTES} B limit)`);

  assert.ok(
    totalBytes < MAX_UNCOMPRESSED_BYTES,
    `Total uncompressed size (${totalBytes} bytes) exceeds 250 KB limit (${MAX_UNCOMPRESSED_BYTES} bytes)`
  );
});

console.log("\nAll verification checks passed.");