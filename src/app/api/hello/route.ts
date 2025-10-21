import { NextResponse } from "next/server";

export async function GET() {
	return NextResponse.json({
		message: "Hej från ditt API 👋",
		time: new Date().toLocaleTimeString("sv-SE"),
	});
}
