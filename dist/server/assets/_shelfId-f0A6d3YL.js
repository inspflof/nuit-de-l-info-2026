import { Link } from "@tanstack/react-router";
import { c as LibraryScene, i as Route, l as shortId } from "./router-DMJKvPOG.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// src/features/book/components/BookElement.tsx
function BookElement({ roomId, shelfId, bookId, index }) {
	return /* @__PURE__ */ jsxs(Link, {
		className: "book-spine",
		to: "/room/$roomId/shelf/$shelfId/book/$bookId",
		params: {
			roomId,
			shelfId,
			bookId
		},
		"aria-label": `Volume ${index + 1}, cote ${shortId(bookId)}`,
		children: ["Volume ", String(index + 1).padStart(2, "0")]
	});
}
// src/features/book/BookList.tsx
function BookList({ roomId, shelfId, books }) {
	return /* @__PURE__ */ jsx("div", {
		className: "bookcase",
		"aria-label": "Volumes du rayonnage",
		children: books.map((bookId, index) => /* @__PURE__ */ jsx(BookElement, {
			roomId,
			shelfId,
			bookId,
			index
		}, bookId))
	});
}
// src/routes/room/$roomId/shelf/$shelfId/index.tsx?tsr-split=component
function ShelfIndex() {
	const { roomId, shelfId } = Route.useParams();
	const books = Route.useLoaderData();
	return /* @__PURE__ */ jsx(LibraryScene, {
		trail: /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx(Link, {
				to: "/room/$roomId",
				params: { roomId },
				children: /* @__PURE__ */ jsxs("span", { children: ["Galerie ", shortId(roomId)] })
			}),
			" › Rayonnage ",
			shortId(shelfId)
		] }),
		children: /* @__PURE__ */ jsxs("div", {
			className: "scene-layout shelf-layout",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "scene-copy",
				children: [
					/* @__PURE__ */ jsxs("h1", { children: ["Les ", /* @__PURE__ */ jsx("em", { children: "rayonnages" })] }),
					/* @__PURE__ */ jsxs("p", {
						className: "eyebrow",
						children: [
							"Cote ",
							shortId(shelfId),
							" / ",
							books.length,
							" volumes"
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "scene-description",
						children: "De la tranche au texte. Choisissez un volume pour en découvrir le contenu."
					})
				]
			}), /* @__PURE__ */ jsx(BookList, {
				roomId,
				shelfId,
				books
			})]
		})
	});
}
export { ShelfIndex as component };
