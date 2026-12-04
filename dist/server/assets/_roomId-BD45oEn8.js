import { Link } from "@tanstack/react-router";
import { a as Route, c as LibraryScene, l as shortId, s as Hexagons } from "./router-DMJKvPOG.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/features/shelf/shelf/ShelfElement.tsx
function ShelfElement({ roomId, shelfId, index }) {
	return /* @__PURE__ */ jsxs(Link, {
		className: "wall-link",
		to: "/room/$roomId/shelf/$shelfId",
		params: {
			roomId,
			shelfId
		},
		"aria-label": `Rayonnage ${index + 1}, cote ${shortId(shelfId)}`,
		children: ["Mur ", String(index + 1).padStart(2, "0")]
	});
}
// src/features/shelf/ShelfList.tsx
function ShelfList({ roomId, shelves }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "gallery-plan",
		children: [
			/* @__PURE__ */ jsx(Hexagons, {}),
			/* @__PURE__ */ jsxs("span", {
				className: "plan-address eyebrow",
				children: ["Hex ", shortId(roomId)]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "plan-links",
				children: shelves.map((shelfId, index) => /* @__PURE__ */ jsx(ShelfElement, {
					roomId,
					shelfId,
					index
				}, shelfId))
			})
		]
	});
}
// src/routes/room/$roomId/index.tsx?tsr-split=component
function RoomIndex() {
	const { roomId } = Route.useParams();
	return /* @__PURE__ */ jsx(LibraryScene, {
		trail: /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/",
				hash: "galeries",
				children: /* @__PURE__ */ jsx("span", { children: "Atlas des galeries" })
			}),
			" › Galerie ",
			shortId(roomId)
		] }),
		children: /* @__PURE__ */ jsxs("div", {
			className: "scene-layout",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "scene-copy",
				children: [
					/* @__PURE__ */ jsxs("h1", { children: ["La galerie ", /* @__PURE__ */ jsx("em", { children: "hexagonale" })] }),
					/* @__PURE__ */ jsxs("p", {
						className: "eyebrow",
						children: ["Adresse / Hex ", shortId(roomId)]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "scene-description",
						children: "Choisissez un rayonnage sur le plan pour découvrir ses volumes."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "map-legend",
						children: [/* @__PURE__ */ jsx("span", { "aria-hidden": "true" }), " Mur de rayonnages"]
					})
				]
			}), /* @__PURE__ */ jsx(ShelfList, {
				roomId,
				shelves: Route.useLoaderData()
			})]
		})
	});
}
export { RoomIndex as component };
