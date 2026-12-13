/**
 * ラジオ配信者の本人確認に使う短命トークンを発行する。
 * シグナリングサーバーはこのJWTをAppwriteに問い合わせてユーザーを確認する。
 *
 * node-appwrite 28 で account.createJWT が無くなったので、
 * セッションで本人と今のセッションを確かめてから、管理者の users.createJWT で発行する。
 * sessionId を指定するので、ログアウトしてセッションが消えればこのJWTも使えなくなる（以前と同じ）。
 */
import { NextResponse } from "next/server";
import { createAdminClient, createSessionClient } from "@/lib/appwrite/serverConfig";

export async function POST(request: Request) {
  let userId: string;
  let sessionId: string;
  try {
    const { account } = await createSessionClient(request);
    const session = await account.getSession({ sessionId: "current" });
    userId = session.userId;
    sessionId = session.$id;
  } catch {
    return NextResponse.json({ error: "ログインが必要だよ！💦" }, { status: 401 });
  }
  try {
    const { users } = await createAdminClient();
    const { jwt } = await users.createJWT({ userId, sessionId });
    return NextResponse.json({ jwt }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("JWTの発行に失敗したわ！💦", error);
    return NextResponse.json({ error: "トークンの発行に失敗したわ！💦" }, { status: 500 });
  }
}
