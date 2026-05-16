import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

export async function GET() {
  try {
    const fileContents = await fs.readFile(dbPath, "utf-8");
    const tickets = JSON.parse(fileContents);
    
    // Sort tickets strictly by date (newest first)
    tickets.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return NextResponse.json(tickets);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read database" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Read existing
    let tickets = [];
    try {
      const fileContents = await fs.readFile(dbPath, "utf-8");
      tickets = JSON.parse(fileContents);
    } catch (e) {
      // If file doesn't exist, start with empty array
    }

    const newTicket = {
      id: `REQ-${String(tickets.length + 1).padStart(3, '0')}`,
      clientName: body.clientName,
      phone: body.phone,
      device: body.device,
      issue: body.issue,
      status: "Ожидание", // Default status
      date: new Date().toISOString(),
    };

    tickets.push(newTicket);

    // Save
    await fs.writeFile(dbPath, JSON.stringify(tickets, null, 2));

    return NextResponse.json(newTicket, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}
