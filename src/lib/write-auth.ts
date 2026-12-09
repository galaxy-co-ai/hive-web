import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const WRITE_SECRET_HEADER = "x-hive-write-secret";

/**
 * Guards every route that writes data, fetches a URL or spends API credit.
 *
 * Returns a response to send back when the request must be refused, or null when it may go on.
 * It fails closed: with HIVE_WRITE_SECRET unset or empty, every guarded request is refused.
 */
export type WriteRefusal = { success: false; error: string };

export function refuseUnlessWriteSecret(request: Request): NextResponse<WriteRefusal> | null {
  const expected = process.env.HIVE_WRITE_SECRET;
  if (!expected) {
    return NextResponse.json<WriteRefusal>(
      { success: false, error: "Writes are turned off: HIVE_WRITE_SECRET is not set on this server." },
      { status: 503 }
    );
  }
  const given = request.headers.get(WRITE_SECRET_HEADER) ?? "";
  // Hash both sides so the comparison takes the same time whatever the lengths are.
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  if (!timingSafeEqual(a, b)) {
    return NextResponse.json<WriteRefusal>(
      { success: false, error: `Missing or wrong ${WRITE_SECRET_HEADER} header.` },
      { status: 401 }
    );
  }
  return null;
}
