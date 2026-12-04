import { Link } from "@tanstack/react-router";
import { c as LibraryScene, l as shortId, n as Route, s as Hexagons } from "./router-DMJKvPOG.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/routes/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId.tsx?tsr-split=component
function RouteComponent() {
	const page = Route.useLoaderData();
	const { roomId, shelfId, bookId, pageId } = Route.useParams();
	return /* @__PURE__ */ jsx(LibraryScene, {
		trail: /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/room/$roomId/shelf/$shelfId/book/$bookId",
				params: {
					roomId,
					shelfId,
					bookId
				},
				children: /* @__PURE__ */ jsxs("span", { children: ["Volume ", shortId(bookId)] })
			}),
			" › Page ",
			shortId(pageId)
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
					/* @__PURE__ */ jsxs("h1", { children: ["Le livre ", /* @__PURE__ */ jsx("em", { children: "ouvert" })] }),
					/* @__PURE__ */ jsxs("dl", {
						className: "volume-address",
						children: [
							/* @__PURE__ */ jsx("dt", { children: "Galerie" }),
							/* @__PURE__ */ jsx("dd", { children: shortId(roomId) }),
							/* @__PURE__ */ jsx("dt", { children: "Rayonnage" }),
							/* @__PURE__ */ jsx("dd", { children: shortId(shelfId) }),
							/* @__PURE__ */ jsx("dt", { children: "Volume" }),
							/* @__PURE__ */ jsx("dd", { children: shortId(bookId) })
						]
					}),
					/* @__PURE__ */ jsx(Link, {
						className: "hex-button",
						to: "/room/$roomId/shelf/$shelfId/book/$bookId",
						params: {
							roomId,
							shelfId,
							bookId
						},
						children: /* @__PURE__ */ jsx("span", { children: "← Retour au sommaire" })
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
					children: [/* @__PURE__ */ jsxs("h2", {
						className: "eyebrow",
						children: ["Page / ", shortId(pageId)]
					}), /* @__PURE__ */ jsx("div", {
						className: "page-scroll",
						role: "region",
						"aria-label": "Texte de la page",
						tabIndex: 0,
						children: /* @__PURE__ */ jsx("pre", { children: page })
					})]
				})]
			})]
		})
	});
}
export { RouteComponent as component };
