"use strict";

// Only the release manifest changes between builds. Keep its display data
// out of innerHTML, and resolve links against known binary paths only.
const archive = "GTA26-Helsinki-macOS.zip";
const github = "https://github.com/Blacklord100/GTA26-Helsinki-Downloads/releases/download/";
const strings = {
  en: {
    install: "Install & update", together: "Play together", language: "Language", help: "Help",
    intro: "Explore Helsinki solo or with up to 20 players on the same Wi-Fi.",
    download: "Download", button: "Download for macOS", loading: "Loading downloads…",
    unavailable: "Downloads unavailable", empty: "No builds available yet", retry: "Try again",
    copy: "Copy SHA-256 checksum", copied: "Copied", done: "SHA-256 checksum copied.",
    checksum: "SHA-256 checksum", manual: "Select and copy this checksum manually.",
    capture: "In-game capture", street: "Driving alongside a tram on Malminrinne in Kamppi",
    artwork: "The front page shows illustrated cover art. This frame is from the Mac game.", notes: "Release notes", noNotes: "No notes for this release.",
    about: "About", credits: "Data & credits", close: "Close",
    independent: "GTA26-Helsinki is an independent game set in Helsinki. It is unaffiliated with Rockstar Games, Take-Two, or the venues and operators depicted in the game.",
    extract: "Open the ZIP and move GTA26-Helsinki.app to Applications.",
    patch: "Update", installer: "Mac download", fromZip: "from this ZIP",
    apply: "Play solo to download it. Relaunch the game to apply the update. Press F8 to check your version.",
    mac: "Requires macOS 13 or later on Apple silicon or Intel. Open GTA26-Helsinki.app. The first launch can take a while as the game prepares its graphics.",
    developer: "This prerelease has a Developer ID signature.",
    local: "This prerelease has a local ad hoc signature.",
    approved: "Apple has notarized this build.",
    unapproved: "Apple has not notarized this build. If macOS blocks it, wait for a notarized release.",
    signed: "Developer ID signed", adHoc: "Local ad hoc signature",
    notarized: "Notarized by Apple", pending: "Not notarized by Apple",
    voice: "Nearby voice",
    microphone: "In a room, press I and choose “Mic check / Input”, then “Enable push-to-talk”. Select your microphone under “Input” and check the level as you speak. Close the menu and hold Q to talk to players within 25 metres.",
    updates: "Updates",
    patches: "Version 1.1 and later download signed patches while you play solo. They apply the next time you launch the game. F8 checks for updates. Shift + F8 toggles automatic checks. Download a new ZIP when the engine changes. Saves are stored separately.",
    lobby: [
      "Install the same build on each computer and connect to the same Wi-Fi. Press I or F2 in the city.",
      "One player chooses “Host a room”, picks a meeting point and selects the shared network. Choose “Start room” and give friends the six-digit code.",
      "Everyone else chooses “Join with a room code”, enters all six digits and selects “Connect”."
    ],
    localPlay: "Up to 20 players, including the host. The code works until the host closes the room. Guest Wi-Fi may prevent computers from seeing each other."
  },
  fi: {
    install: "Asennus ja päivitykset", together: "Moninpeli", language: "Kieli", help: "Ohjeet",
    intro: "Tutki Helsinkiä yksin tai jopa 20 pelaajan kanssa samassa Wi-Fi-verkossa.",
    download: "Lataa", button: "Lataa macOS-versio",
    loading: "Haetaan latauksia…", unavailable: "Lataukset eivät ole saatavilla",
    empty: "Ladattavia versioita ei ole vielä", retry: "Yritä uudelleen",
    copy: "Kopioi SHA-256-tarkistussumma", copied: "Kopioitu", done: "SHA-256-tarkistussumma kopioitu.",
    checksum: "SHA-256-tarkistussumma", manual: "Valitse ja kopioi tarkistussumma.",
    capture: "Kuva pelistä", street: "Auto ja raitiovaunu Kampin Malminrinteessä",
    artwork: "Etusivulla on kansikuva. Tämä näkymä on pelin Mac-versiosta.", notes: "Julkaisutiedot", noNotes: "Tästä versiosta ei ole julkaisutietoja.",
    about: "Tietoa pelistä", credits: "Aineistot ja tekijät", close: "Sulje",
    independent: "GTA26-Helsinki on itsenäinen Helsinkiin sijoittuva peli. Se ei ole sidoksissa Rockstar Gamesiin, Take-Two’hun tai pelissä kuvattuihin kohteisiin ja niiden toimijoihin.",
    extract: "Avaa ZIP-paketti ja siirrä GTA26-Helsinki.app Ohjelmat-kansioon.",
    patch: "Päivitys", installer: "Mac-lataus", fromZip: "tästä ZIP-versiosta",
    apply: "Pelaa yksinpeliä, niin päivitys latautuu. Se tulee käyttöön, kun käynnistät pelin uudelleen. Tarkista versio F8-näppäimellä.",
    mac: "Vaatii macOS 13:n tai uudemman sekä Apple silicon- tai Intel-suorittimen. Avaa GTA26-Helsinki.app. Grafiikan valmistelu voi kestää hetken ensimmäisellä käynnistyskerralla.",
    developer: "Tällä ennakkoversiolla on Developer ID -allekirjoitus.",
    local: "Tässä ennakkoversiossa on paikallinen ad hoc -allekirjoitus.",
    approved: "Apple on vahvistanut tämän version.",
    unapproved: "Apple ei ole vahvistanut tätä versiota. Jos macOS estää avaamisen, odota Applen vahvistamaa julkaisua.",
    signed: "Developer ID -allekirjoitus", adHoc: "Paikallinen ad hoc -allekirjoitus",
    notarized: "Applen vahvistama", pending: "Ei Applen vahvistusta",
    voice: "Lähipuhe",
    microphone: "Paina huoneessa I ja valitse ”Mic check / Input” ja sitten ”Enable push-to-talk”. Valitse mikrofoni kohdasta ”Input” ja katso, reagoiko mittari puheeseesi. Sulje valikko. Pidä Q pohjassa puhuaksesi enintään 25 metrin päässä oleville pelaajille.",
    updates: "Päivitykset",
    patches: "Versiosta 1.1 alkaen peli lataa allekirjoitetut päivitykset yksinpelin aikana. Ne asentuvat, kun käynnistät pelin uudelleen. F8 tarkistaa päivitykset. Vaihto + F8 vaihtaa automaattisen tarkistuksen päälle tai pois. Jos pelimoottori vaihtuu, lataa uusi ZIP-paketti. Pelitallennukset säilyvät erikseen.",
    lobby: [
      "Asentakaa kaikille koneille sama peliversio ja liittykää samaan Wi-Fi-verkkoon. Painakaa kaupungissa I tai F2.",
      "Yksi pelaaja valitsee kohdan ”Host a room”, tapaamispaikan ja yhteisen verkon. Hän avaa huoneen painikkeella ”Start room” ja kertoo kavereille kuusinumeroisen koodin.",
      "Muut valitsevat kohdan ”Join with a room code”, syöttävät kaikki kuusi numeroa ja painavat ”Connect”."
    ],
    localPlay: "Huoneeseen mahtuu 20 pelaajaa huoneen luoja mukaan lukien. Koodi toimii huoneen sulkemiseen asti. Vierasverkon laitteet eivät välttämättä löydä toisiaan."
  }
};
const $ = selector => document.querySelector(selector);
const dialog = $("dialog");
const link = $("#download");
const notesButton = $('[data-panel="notes"]');
let lang = "en";
let text = strings.en;
let release = null;
let status = "loading";
let copiedTimer;
let copyAttempt = 0;

function notes(value) {
  return Array.isArray(value) ? value.filter(n => typeof n === "string" && n.trim()).slice(0, 12) : [];
}

function releaseDay(value) {
  const day = typeof value === "string" ? value.split("T")[0] : "";
  const date = /^\d{4}-\d\d-\d\d$/.test(day) ? new Date(day + "T12:00:00Z") : null;
  return date && Number.isFinite(date.getTime()) && date.toISOString().startsWith(day) ? date : null;
}

// Updates are optional display information, never a second download URL.
// Older manifests, stale data and malformed notes keep the original ZIP usable.
function nextBuild(patch, base) {
  const valid = /^1\.1\.[1-9]\d{0,8}$/;
  if (!patch || !valid.test(base) || typeof patch.version !== "string" || !valid.test(patch.version) ||
      patch.from !== base || Number(patch.version.slice(4)) <= Number(base.slice(4)) ||
      !Number.isSafeInteger(patch.bytes) || patch.bytes <= 0) return null;
  const date = releaseDay(patch.released);
  const items = {en: notes(patch.notes), fi: notes(patch.notesFi)};
  if (!date || !items.en.length || !items.fi.length) return null;
  return {version: patch.version, bytes: patch.bytes, date, notes: items};
}

function parse(manifest) {
  if (manifest?.title !== "GTA26-Helsinki" || !Array.isArray(manifest.downloads) ||
      typeof manifest.version !== "string" || !/^\d{1,5}\.\d{1,5}\.\d{1,10}(?:-[a-zA-Z0-9.-]{1,30})?$/.test(manifest.version)) {
    throw new Error("Invalid release");
  }
  const {version, released, macOSSigned, macOSNotarized} = manifest;
  const url = github + "v" + version + "/" + archive;
  const mac = manifest.downloads.filter(item => item?.platform === "macos");
  const file = mac[0];
  if (mac.length > 1 || (file && (file.name !== archive || file.url !== url ||
      !Number.isSafeInteger(file.bytes) || file.bytes <= 0 ||
      typeof file.sha256 !== "string" || !/^[0-9a-f]{64}$/i.test(file.sha256)))) {
    throw new Error("Invalid macOS archive");
  }
  const proposed = file && macOSSigned === true ? nextBuild(manifest.patch, version) : null;
  const baseDay = releaseDay(released);
  const patch = proposed && baseDay && proposed.date >= baseDay ? proposed : null;
  return {
    file, version,
    patch, date: patch?.date || baseDay,
    notes: { en: notes(manifest.notes), fi: notes(manifest.notesFi) },
    macSigned: macOSSigned === true, notarized: macOSNotarized === true && macOSSigned === true
  };
}

function size(bytes) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log10(bytes) / 3));
  return new Intl.NumberFormat(lang, {maximumFractionDigits: 2}).format(bytes / 1000 ** i) + "\u202f" + units[i];
}

function setLanguage(next) {
  lang = next;
  text = strings[lang];
  document.documentElement.lang = lang;
  document.querySelector('a[data-text="credits"]').href = "./credits.html#" + lang;
  document.title = "GTA26-Helsinki — " + text.download;
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = text[el.dataset.text]);
  document.querySelectorAll("button[lang]").forEach(button => button.setAttribute("aria-pressed", String(button.lang === lang)));
  for (const [selector, label] of [["#nav", text.help], [".languages", text.language], ["#close", text.close],
    ["#files", text.download], ["#copy", text.copy]]) $(selector).setAttribute("aria-label", label);
  render();
  if (dialog.open) panel(dialog.dataset.active);
}

function render() {
  copyAttempt++;
  clearTimeout(copiedTimer);
  const ready = status === "ready";
  $("#status").hidden = ready;
  $("#ready").hidden = !ready;
  $("#files").setAttribute("aria-busy", String(status === "loading"));
  $("#retry").hidden = status !== "unavailable" && status !== "empty";
  $("#state").textContent = text[status] || "";
  $("#notice").textContent = "";
  $("#copy span").textContent = "SHA-256";
  link.removeAttribute("href");
  link.removeAttribute("download");
  notesButton.disabled = !release;
  const caption = release?.patch ? text.patch + " " + release.patch.version : text.notes;
  notesButton.textContent = caption;
  notesButton.setAttribute("aria-label", release?.patch ? caption + " · " + text.notes : caption);
  const date = $("time");
  date.textContent = "";
  date.removeAttribute("datetime");
  if (release?.date) {
    date.dateTime = release.date.toISOString().split("T")[0];
    date.textContent = release.date.toLocaleDateString(lang === "fi" ? "fi-FI" : "en-GB",
      {day: "numeric", month: "short", year: "numeric", timeZone: "UTC"});
  }
  if (!ready) return;
  const file = release.file;
  $("#version").textContent = "v" + release.version;
  $("#bytes").textContent = size(file.bytes) + " ZIP";
  $("#signing").textContent = (release.macSigned ? text.signed : text.adHoc) + "  ·  " +
    (release.notarized ? text.notarized : text.pending);
  link.href = file.url;
  link.download = archive;
}

async function load() {
  const retrying = document.activeElement === $("#retry");
  status = "loading";
  release = null;
  render();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch("./release.json", {
      mode: "same-origin", credentials: "omit", redirect: "error", cache: "no-store", signal: controller.signal
    });
    if (!response.ok || +response.headers.get("content-length") > 65536) throw new Error("Release unavailable");
    const body = await response.text();
    if (body.length > 65536) throw new Error("Release unavailable");
    release = parse(JSON.parse(body));
    status = release.file ? "ready" : "empty";
  } catch {
    status = "unavailable";
  } finally {
    clearTimeout(timer);
    render();
    if (retrying) (status === "ready" ? link : $("#retry")).focus();
  }
}

function append(parent, tag, value) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  parent.append(element);
  return element;
}

function patchInfo(content, includeChanges) {
  const patch = release?.patch;
  if (!patch) return;
  append(content, "h3", text.patch + " " + patch.version);
  append(content, "p", [size(patch.bytes), text.fromZip, "·", $("time").textContent].join(" "));
  if (includeChanges) {
    const list = append(content, "ul");
    patch.notes[lang].forEach(line => append(list, "li", line));
    append(content, "p", text.apply);
  }
}

function panel(which) {
  dialog.dataset.active = which;
  const content = $("#content");
  content.replaceChildren();
  $("#heading").textContent = text[which];
  if (which === "install") {
    append(content, "p", text.extract);
    append(content, "p", text.mac);
    if (release?.file) {
      append(content, "p", [release.macSigned ? text.developer : text.local,
        release.notarized ? text.approved : text.unapproved].join(" "));
    }
    if (release?.patch) patchInfo(content, false);
    else append(content, "h3", text.updates);
    append(content, "p", text.patches);
  } else if (which === "together") {
    const list = append(content, "ol");
    text.lobby.forEach(step => append(list, "li", step));
    append(content, "p", text.localPlay);
    append(content, "h3", text.voice);
    append(content, "p", text.microphone);
  } else if (which === "notes" && release) {
    if (release.patch) {
      patchInfo(content, true);
      append(content, "h3", text.installer + " " + release.version);
    } else {
      append(content, "p", ["v" + release.version, $("time").textContent].filter(Boolean).join("   ·   "));
    }
    const lines = release.notes[lang].length ? release.notes[lang] : release.notes.en;
    if (lines.length) {
      const list = append(content, "ul");
      if (!release.notes[lang].length) list.lang = "en";
      lines.forEach(line => append(list, "li", line));
    } else append(content, "p", text.noNotes);
  } else if (which === "capture") {
    const frame = document.createElement("img");
    frame.alt = text.street;
    frame.width = 1536;
    frame.height = 864;
    frame.src = "./malminrinne-drive.jpg";
    content.append(frame);
    append(content, "p", text.artwork);
  } else if (which === "about") {
    append(content, "p", text.independent);
    append(append(content, "p"), "a", text.credits).href = "./credits.html#" + lang;
  } else if (which === "checksum") {
    append(content, "p", text.manual);
    append(content, "code", release.file.sha256).id = "checksum";
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

async function copyHash() {
  const file = release?.file;
  if (!file) return;
  const current = ++copyAttempt;
  try {
    await navigator.clipboard.writeText(file.sha256);
    if (current !== copyAttempt) return;
    $("#copy span").textContent = text.copied;
    $("#notice").textContent = text.done;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      $("#copy span").textContent = "SHA-256";
      $("#notice").textContent = "";
    }, 2400);
  } catch {
    if (current === copyAttempt && !dialog.open) panel("checksum");
  }
}

function readLanguage() {
  setLanguage(location.hash === "#fi" ? "fi" : "en");
}

document.querySelectorAll("button[lang]").forEach(button => button.addEventListener("click", () => {
  history.replaceState(null, "", "#" + button.lang);
  readLanguage();
}));
window.addEventListener("hashchange", readLanguage);
document.querySelectorAll("[data-panel]").forEach(button => button.addEventListener("click", () => panel(button.dataset.panel)));
$("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
$("#copy").addEventListener("click", copyHash);
$("#retry").addEventListener("click", load);
readLanguage();
load();
