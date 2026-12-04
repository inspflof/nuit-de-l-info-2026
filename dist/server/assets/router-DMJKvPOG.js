import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { v7 } from "uuid";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "../server.js";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// src/routes/__root.tsx
var Route$5 = createRootRoute({
	head: () => ({ meta: [
		{ charSet: "utf-8" },
		{
			name: "viewport",
			content: "width=device-width, initial-scale=1"
		},
		{ title: "La Bibliothèque de Babel" }
	] }),
	component: RootComponent,
	notFoundComponent: MissingPage
});
function RootComponent() {
	return /* @__PURE__ */ jsxs(RootDocument, { children: [
		/* @__PURE__ */ jsx("header", {
			className: "site-header",
			children: /* @__PURE__ */ jsxs("div", {
				className: "site-header-inner",
				children: [/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "brand",
					children: [/* @__PURE__ */ jsx("span", {
						className: "brand-mark",
						"aria-hidden": "true",
						children: "⬡"
					}), /* @__PURE__ */ jsxs("span", { children: ["La Bibliothèque de Babel", /* @__PURE__ */ jsx("small", { children: "Archives de l’infini" })] })]
				}), /* @__PURE__ */ jsxs("nav", {
					"aria-label": "Navigation principale",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/",
						activeOptions: {
							exact: true,
							includeHash: true
						},
						children: /* @__PURE__ */ jsx("span", { children: "Accueil" })
					}), /* @__PURE__ */ jsx(Link, {
						to: "/",
						hash: "galeries",
						activeOptions: {
							exact: true,
							includeHash: true
						},
						children: /* @__PURE__ */ jsx("span", { children: "Explorer" })
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(Outlet, {}) }),
		/* @__PURE__ */ jsxs("footer", {
			className: "site-footer",
			children: [
				/* @__PURE__ */ jsx("span", { children: "Figures de l’infini" }),
				/* @__PURE__ */ jsx("q", { children: "L’univers (que d’autres appellent la Bibliothèque)…" }),
				/* @__PURE__ */ jsx("span", { children: "Borges / 1941" })
			]
		})
	] });
}
function MissingPage() {
	return /* @__PURE__ */ jsxs("section", {
		className: "missing-page",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "eyebrow",
				children: "Cote introuvable / 404"
			}),
			/* @__PURE__ */ jsxs("h1", { children: ["Ce livre n’a jamais été écrit… ", /* @__PURE__ */ jsx("em", { children: "ou n’existe pas encore" })] }),
			/* @__PURE__ */ jsx(Link, {
				to: "/",
				className: "hex-button primary",
				children: /* @__PURE__ */ jsx("span", { children: "Revenir à l’accueil" })
			})
		]
	});
}
function RootDocument({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "fr",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
// src/features/library/LibraryScene.tsx
function createLibraryIndex() {
	return Array.from({ length: 10 }, () => v7());
}
function shortId(id) {
	return id.slice(-8);
}
function Hexagons() {
	return /* @__PURE__ */ jsxs("div", {
		className: "hexagons",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("i", {}),
			/* @__PURE__ */ jsx("i", {}),
			/* @__PURE__ */ jsx("i", {}),
			/* @__PURE__ */ jsx("i", {})
		]
	});
}
function LibraryScene({ trail, children, className = "" }) {
	return /* @__PURE__ */ jsxs("section", {
		className: `scene ${className}`,
		children: [/* @__PURE__ */ jsx("div", {
			className: "scene-trail",
			children: trail
		}), children]
	});
}
// src/routes/index.tsx
var $$splitComponentImporter$4 = () => import("./routes-DXIu3DDG.js");
var Route$4 = createFileRoute("/")({
	loader: createLibraryIndex,
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
// src/routes/room/$roomId/index.tsx
var $$splitComponentImporter$3 = () => import("./_roomId-BD45oEn8.js");
var Route$3 = createFileRoute("/room/$roomId/")({
	loader: createLibraryIndex,
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
// src/routes/room/$roomId/shelf/$shelfId/index.tsx
var $$splitComponentImporter$2 = () => import("./_shelfId-f0A6d3YL.js");
var Route$2 = createFileRoute("/room/$roomId/shelf/$shelfId/")({
	loader: createLibraryIndex,
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
// src/routes/room/$roomId/shelf/$shelfId/book/$bookId/index.tsx
var $$splitComponentImporter$1 = () => import("./_bookId-CLPCwEzy.js");
var Route$1 = createFileRoute("/room/$roomId/shelf/$shelfId/book/$bookId/")({
	loader: createLibraryIndex,
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
// node_modules/@tanstack/start-server-core/dist/esm/createSsrRpc.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
// src/routes/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId.tsx
var $$splitComponentImporter = () => import("./_pageId-nQX1c-ac.js");
var readPage = createServerFn({ method: "GET" }).validator((key) => {
	if (typeof key !== "string") throw new TypeError("Adresse de page invalide");
	return key;
}).handler(createSsrRpc("becf722a25d8953d53034d8a0639d9252d5ae1f64b37ee39c13a4ebe3f1dc9c1"));
var Route = createFileRoute("/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId")({
	loader: ({ params: { roomId, shelfId, bookId, pageId } }) => readPage({ data: `room=${roomId}|shelf=${shelfId}|book=${bookId}|page=${pageId}` }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
// src/routeTree.gen.ts
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	RoomRoomIdIndexRoute: Route$3.update({
		id: "/room/$roomId/",
		path: "/room/$roomId/",
		getParentRoute: () => Route$5
	}),
	RoomRoomIdShelfShelfIdIndexRoute: Route$2.update({
		id: "/room/$roomId/shelf/$shelfId/",
		path: "/room/$roomId/shelf/$shelfId/",
		getParentRoute: () => Route$5
	}),
	RoomRoomIdShelfShelfIdBookBookIdIndexRoute: Route$1.update({
		id: "/room/$roomId/shelf/$shelfId/book/$bookId/",
		path: "/room/$roomId/shelf/$shelfId/book/$bookId/",
		getParentRoute: () => Route$5
	}),
	RoomRoomIdShelfShelfIdBookBookIdPagePageIdRoute: Route.update({
		id: "/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId",
		path: "/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
// src/router.tsx
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true
	});
}
export { Route$3 as a, LibraryScene as c, getRouter, Route$2 as i, shortId as l, Route as n, Route$4 as o, Route$1 as r, Hexagons as s, router_exports as t };
