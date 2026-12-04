import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { c as LibraryScene, l as shortId, r as Route, s as Hexagons } from "./router-DMJKvPOG.js";
// src/features/page/components/PageElement.tsx
function PageElement({ roomId, shelfId, bookId, pageId, index }) {
	return /* @__PURE__ */ jsxs(Link, {
		className: "page-link",
		to: "/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId",
		params: {
			roomId,
			shelfId,
			bookId,
			pageId
		},
		children: ["Page ", String(index + 1).padStart(2, "0")]
	});
}
// src/features/page/PageList.tsx
function PageList({ roomId, shelfId, bookId, pages }) {
	return /* @__PURE__ */ jsx("div", {
		className: "page-index",
		children: pages.map((pageId, index) => /* @__PURE__ */ jsx(PageElement, {
			roomId,
			shelfId,
			bookId,
			pageId,
			index
		}, pageId))
	});
}
// src/routes/room/$roomId/shelf/$shelfId/book/$bookId/index.tsx?tsr-split=component
function RouteComponent() {
	const { roomId, shelfId, bookId } = Route.useParams();
	return /* @__PURE__ */ jsx(LibraryScene, {
		trail: /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/room/$roomId/shelf/$shelfId",
				params: {
					roomId,
					shelfId
				},
				children: /* @__PURE__ */ jsxs("span", { children: ["Rayonnage ", shortId(shelfId)] })
			}),
			" › Volume ",
			shortId(bookId)
		] }),
		children: /* @__PURE__ */ jsxs("div", {
			className: "scene-layout reading-layout",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "scene-copy",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "eyebrow",
						children: "Salle de lecture"
					}),
					/* @__PURE__ */ jsxs("h1", { children: ["Le ", /* @__PURE__ */ jsx("em", { children: "volume" })] }),
					/* @__PURE__ */ jsxs("p", {
						className: "eyebrow",
						children: ["Cote / ", shortId(bookId)]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "scene-description",
						children: "Choisissez une page dans le sommaire du volume."
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "open-book",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "book-frontispiece",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "eyebrow",
							children: "La Bibliothèque de Babel"
						}),
						/* @__PURE__ */ jsx(Hexagons, {}),
						/* @__PURE__ */ jsxs("p", {
							className: "frontispiece-title",
							children: ["Volume ", /* @__PURE__ */ jsx("em", { children: shortId(bookId) })]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "book-paper",
					children: [/* @__PURE__ */ jsx("h2", { children: "Sommaire" }), /* @__PURE__ */ jsx(PageList, {
						roomId,
						shelfId,
						bookId,
						pages: Route.useLoaderData()
					})]
				})]
			})]
		})
	});
}
export { RouteComponent as component };
