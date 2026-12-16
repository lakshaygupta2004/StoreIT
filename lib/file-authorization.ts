type FileOwner = string | { $id?: unknown } | null | undefined;

// Appwrite relationships can return either a document ID or the expanded document.
export function requireFileOwner(userId: unknown, owner: FileOwner): void {
  const ownerId = typeof owner === "string" ? owner : owner?.$id;
  if (typeof userId !== "string" || !userId || userId !== ownerId) {
    throw new Error("File access denied");
  }
}

export function requireUploadIdentity(
  user: { $id?: unknown; accountId?: unknown } | null | undefined,
  ownerId: string,
  accountId: string,
): void {
  if (!user || typeof user.$id !== "string" || !user.$id ||
      typeof user.accountId !== "string" || !user.accountId ||
      user.$id !== ownerId || user.accountId !== accountId) {
    throw new Error("File access denied");
  }
}
