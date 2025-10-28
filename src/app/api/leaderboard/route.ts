import { NextRequest, NextResponse } from "next/server";
import { contract } from "../../../lib/client";
import { GetOwnersResponse } from "../../type";

const CHAIN_ID = contract.chain.id;
const TOKEN_ADDRESS = contract.address

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const limit = url.searchParams.get("limit") ?? "100";
  const page = url.searchParams.get("page") ?? "1";
  const headers = new Headers();
  headers.set("x-secret-key", contract.client.secretKey!);

  const api = new URL(`https://api.thirdweb.com/v1/tokens/${CHAIN_ID}/${TOKEN_ADDRESS}/owners`);
  api.searchParams.set("limit", limit);
  api.searchParams.set("page", page);

  const r = await fetch(api.toString(), { cache: "no-store", headers });
  if (!r.ok) {
    return NextResponse.json({ error: "Upstream error", status: r.status }, { status: 502 });
  }
  const data = await r.json() as GetOwnersResponse;
  const owners = data.result.owners;

  const items = owners.sort((a, b) =>
    (BigInt(b.amount) > BigInt(a.amount) ? 1 : -1)
  );

  return NextResponse.json({
    items,
    pagination: data.result.pagination,
    updatedAt: new Date().toISOString(),
  });
}
