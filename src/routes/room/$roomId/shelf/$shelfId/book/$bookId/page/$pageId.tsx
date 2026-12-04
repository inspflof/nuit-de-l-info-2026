import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { createHash } from 'node:crypto'
import { Hexagons, LibraryScene, shortId } from '../../../../../../../../features/library/LibraryScene'
import '../../../../../../../../features/page/Reading.css'

const ALPHABET = "abcdefghijklmnopqrstuvwxyz ,."
const LINES = 40
const COLS = 80
const MAX_ADDRESS_LENGTH = 1024

function seedFromString(input: string): number {
  const digest = createHash("sha256").update(input, "utf8").digest();
  return digest.readUInt32BE(0);
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generatePage(canonicalKey: string): string {
  const rng = createMulberry32(seedFromString(canonicalKey));
  const totalChars = LINES * COLS;
  const alphabetLength = ALPHABET.length;

  let chars = "";
  for (let i = 0; i < totalChars; i++) {
    const idx = Math.floor(rng() * alphabetLength);
    chars += ALPHABET[idx];
  }

  const lines: string[] = [];
  for (let i = 0; i < totalChars; i += COLS) {
    lines.push(chars.slice(i, i + COLS));
  }

  return lines.join("\n");
}

function validateAddress(key: unknown): string {
  if (typeof key !== 'string' || key.length === 0 || key.length > MAX_ADDRESS_LENGTH) {
    throw notFound()
  }

  return key
}

const readPage = createServerFn({ method: 'GET' })
  .validator(validateAddress)
  .handler(({ data }) => generatePage(data))

export const Route = createFileRoute(
  '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
)({
  loader: ({ params: { roomId, shelfId, bookId, pageId } }) =>
    readPage({ data: `room=${roomId}|shelf=${shelfId}|book=${bookId}|page=${pageId}` }),
  component: RouteComponent,
})

function RouteComponent() {
  const page = Route.useLoaderData()

  const { roomId, shelfId, bookId, pageId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/room/$roomId/shelf/$shelfId/book/$bookId" params={{ roomId, shelfId, bookId }}><span>Volume {shortId(bookId)}</span></Link> › Page {shortId(pageId)}</>}>
      <div className="scene-layout reading-layout">
        <div className="scene-copy">
          <p className="eyebrow">Salle de lecture</p>
          <h1>Le livre <em>ouvert</em></h1>
          <dl className="volume-address">
            <dt>Galerie</dt><dd>{shortId(roomId)}</dd>
            <dt>Rayonnage</dt><dd>{shortId(shelfId)}</dd>
            <dt>Volume</dt><dd>{shortId(bookId)}</dd>
          </dl>
          <Link className="hex-button" to="/room/$roomId/shelf/$shelfId/book/$bookId" params={{ roomId, shelfId, bookId }}><span>← Retour au sommaire</span></Link>
        </div>
        <div className="open-book">
          <div className="book-frontispiece">
            <p className="eyebrow">La Bibliothèque de Babel</p>
            <Hexagons />
            <p className="frontispiece-title">Volume <em>{shortId(bookId)}</em></p>
          </div>
          <div className="book-paper">
            <h2 className="eyebrow">Page / {shortId(pageId)}</h2>
            <pre className="page-text">{page}</pre>
          </div>
        </div>
      </div>
    </LibraryScene>
  )
}
