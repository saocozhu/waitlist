import { NextResponse } from "next/server";
import { addEmail } from "@/lib/db";

const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const email = (body?.email as string | undefined)?.trim().toLowerCase();

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { message: "请输入有效的邮箱地址" },
        { status: 400 }
      );
    }

    const result = await addEmail(email);
    const isNew = (result.rowCount ?? 0) > 0;

    return NextResponse.json({
      ok: true,
      message: isNew
        ? "加入成功！我们会尽快联系你。"
        : "你已经在名单里了，敬请期待。",
    });
  } catch (error) {
    console.error("waitlist error", error);
    return NextResponse.json(
      { message: "服务器暂时不可用，请稍后再试。" },
      { status: 500 }
    );
  }
}

