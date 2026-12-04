export const MAX_ADDRESS_LENGTH = 1024

export function pageAddress(roomId: string, shelfId: string, bookId: string, pageId: string): string {
  const ids = [roomId, shelfId, bookId, pageId]
  // Preserve the text of existing pages whose IDs do not contain the separator.
  if (ids.some(id => id.includes('|'))) return JSON.stringify(ids)

  return `room=${roomId}|shelf=${shelfId}|book=${bookId}|page=${pageId}`
}
