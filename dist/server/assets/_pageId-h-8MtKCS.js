import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "../server.js";
import { createHash } from "node:crypto";
// node_modules/@tanstack/start-server-core/dist/esm/createServerRpc.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
// src/routes/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId.tsx?tss-serverfn-split
var ALPHABET = "abcdefghijklmnopqrstuvwxyz ,.";
var COLS = 80;
function seedFromString(input) {
	return createHash("sha256").update(input, "utf8").digest().readUInt32BE(0);
}
function createMulberry32(seed) {
	let state = seed >>> 0;
	return () => {
		state = state + 0x6d2b79f5 >>> 0;
		let t = Math.imul(state ^ state >>> 15, 1 | state);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function generatePage(canonicalKey) {
	const rng = createMulberry32(seedFromString(canonicalKey));
	const totalChars = 3200;
	const alphabetLength = 29;
	let chars = "";
	for (let i = 0; i < totalChars; i++) {
		const idx = Math.floor(rng() * alphabetLength);
		chars += ALPHABET[idx];
	}
	const lines = [];
	for (let i = 0; i < totalChars; i += COLS) lines.push(chars.slice(i, i + COLS));
	return lines.join("\n");
}
var readPage_createServerFn_handler = createServerRpc({
	id: "becf722a25d8953d53034d8a0639d9252d5ae1f64b37ee39c13a4ebe3f1dc9c1",
	name: "readPage",
	filename: "src/routes/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId.tsx"
}, (opts) => readPage.__executeServer(opts));
var readPage = createServerFn({ method: "GET" }).validator((key) => {
	if (typeof key !== "string") throw new TypeError("Adresse de page invalide");
	return key;
}).handler(readPage_createServerFn_handler, ({ data }) => generatePage(data));
export { readPage_createServerFn_handler };
