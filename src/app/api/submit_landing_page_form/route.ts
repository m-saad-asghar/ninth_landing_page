import { NextResponse } from "next/server";

interface LandingPageFormPayload {
  referenceNumber?: string;
  name?: string;
  whatsapp?: string;
  studentClass?: string;
  subject?: string;
  query?: string;
  source?: string;
}

const BACKEND_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export async function POST(request: Request) {
  let body: LandingPageFormPayload;
  try {
    body = (await request.json()) as LandingPageFormPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const whatsapp = (body.whatsapp ?? "").trim();
  const studentClass = (body.studentClass ?? "Class 9").trim();
  const subject = (body.subject ?? "").trim();
  const query = (body.query ?? "").trim();
  const source = (body.source ?? "Ninth Landing page").trim();
  const referenceNumber =
    (body.referenceNumber ?? "").trim() ||
    `TST-9-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()}`;

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your student name." },
      { status: 400 }
    );
  }

  const normalizedPhone = whatsapp.replace(/[\s-]/g, "");
  if (!/^(\+92|0)?3\d{9}$/.test(normalizedPhone)) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number (03XX XXXXXXX)." },
      { status: 400 }
    );
  }

  if (!subject) {
    return NextResponse.json(
      { error: "Please select an interested subject." },
      { status: 400 }
    );
  }

  if (!query) {
    return NextResponse.json(
      { error: "Please enter your question or query." },
      { status: 400 }
    );
  }

  const payload = {
    referenceNumber,
    name,
    whatsapp,
    studentClass,
    subject,
    query,
    source,
  };

  try {
    const backendResponse = await fetch(
      `${BACKEND_BASE_URL}/api/submit_landing_page_form`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      }
    );

    const data = await backendResponse.json().catch(() => null);

    if (!backendResponse.ok) {
      const errorMessage =
        (typeof data?.error === "string" && data.error) ||
        (typeof data?.detail === "string" && data.detail) ||
        (typeof data?.message === "string" && data.message) ||
        `Backend error (${backendResponse.status}).`;

      return NextResponse.json(
        { error: errorMessage, backendData: data },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        submission: data?.submission ?? payload,
        backendData: data,
      },
      { status: backendResponse.status }
    );
  } catch {
    return NextResponse.json(
      {
        error: `Unable to reach backend server (${BACKEND_BASE_URL}). Please make sure the backend is running.`,
      },
      { status: 502 }
    );
  }
}
