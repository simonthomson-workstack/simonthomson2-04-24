import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/lib/storage";
import { verifyMasterPassword, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyMasterPassword(request)) return unauthorizedResponse();

  try {
    const leads = await storage.getMarshLeads();

    const { searchParams } = new URL(request.url);
    if (searchParams.get("format") === "csv") {
      const header = "Full Name,Email,Source,Submitted At";
      const rows = leads.map((l) => {
        const name = `"${(l.fullName ?? "").replace(/"/g, '""')}"`;
        const email = `"${(l.email ?? "").replace(/"/g, '""')}"`;
        const source = `"${(l.source ?? "").replace(/"/g, '""')}"`;
        const date = l.createdAt ? new Date(l.createdAt).toISOString() : "";
        return `${name},${email},${source},${date}`;
      });
      const csv = [header, ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="marsh-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json(leads);
  } catch (error) {
    console.error("Admin marsh-leads error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
