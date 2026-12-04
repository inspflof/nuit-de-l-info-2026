import { Link } from "@tanstack/react-router";
import { c as LibraryScene, l as shortId, o as Route, s as Hexagons } from "./router-DMJKvPOG.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/features/room/components/RoomElement.tsx
function RoomElement({ roomId }) {
	return /* @__PURE__ */ jsxs(Link, {
		className: "room-link",
		to: "/room/$roomId",
		params: { roomId },
		children: ["Galerie : ", shortId(roomId)]
	});
}
// src/features/room/RoomList.tsx
function RoomList({ rooms }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "room-directory",
		id: "galeries",
		"aria-labelledby": "gallery-index-title",
		children: [/* @__PURE__ */ jsx("h2", {
			id: "gallery-index-title",
			children: "Atlas des galeries"
		}), /* @__PURE__ */ jsx("div", {
			className: "room-grid",
			children: rooms.map((roomId) => /* @__PURE__ */ jsx(RoomElement, { roomId }, roomId))
		})]
	});
}
// src/routes/index.tsx?tsr-split=component
function Home() {
	const rooms = Route.useLoaderData();
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(LibraryScene, {
		trail: "Babel / Atlas des galeries",
		className: "home-scene",
		children: [/* @__PURE__ */ jsx(Hexagons, {}), /* @__PURE__ */ jsxs("div", {
			className: "home-intro",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "eyebrow",
					children: "Une fiction inspirée de Jorge Luis Borges"
				}),
				/* @__PURE__ */ jsxs("h1", { children: ["La Bibliothèque ", /* @__PURE__ */ jsx("em", { children: "de Babel" })] }),
				/* @__PURE__ */ jsx("p", {
					className: "hero-quote",
					children: "Quelque part dans l’infini, un livre contient ces mots."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hero-actions",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/",
						hash: "galeries",
						className: "hex-button primary",
						children: /* @__PURE__ */ jsx("span", { children: "Entrer dans la bibliothèque" })
					}), /* @__PURE__ */ jsx(Link, {
						to: "/room/$roomId",
						params: { roomId: rooms[0] },
						className: "hex-button",
						children: /* @__PURE__ */ jsx("span", { children: "Explorer au hasard\xA0 ↗" })
					})]
				})
			]
		})]
	}), /* @__PURE__ */ jsx(RoomList, { rooms })] });
}
export { Home as component };
