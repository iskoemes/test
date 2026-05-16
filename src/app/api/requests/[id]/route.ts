import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const fileContents = await fs.readFile(dbPath, "utf-8");
    const tickets = JSON.parse(fileContents);
    
    const index = tickets.findIndex((t: any) => t.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    if (body.status) {
      tickets[index].status = body.status;
    }
    
    await fs.writeFile(dbPath, JSON.stringify(tickets, null, 2));

    return NextResponse.json(tickets[index]);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 });
  }
}
