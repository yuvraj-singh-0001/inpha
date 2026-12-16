import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  audience?: string;
  service?: string;
  message?: string;
  sourcePage?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const audience =
      typeof body.audience === "string" && body.audience.trim()
        ? body.audience.trim()
        : "Business / Organization";
    const service =
      typeof body.service === "string" && body.service.trim()
        ? body.service.trim()
        : "General Enquiry";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const sourcePage =
      typeof body.sourcePage === "string" ? body.sourcePage.trim() : "/";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone && !email) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please provide a phone/WhatsApp number or an email address.",
        },
        { status: 400 }
      );
    }

    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const backendUrl = (
      process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      ""
    ).replace(/\/+$/, "");

    if (backendUrl) {
      try {
        const upstream = await fetch(`${backendUrl}/api/enquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone,
            audience,
            service,
            message,
            sourcePage,
          }),
          signal: AbortSignal.timeout(4000),
        });

        if (upstream.ok) {
          const data = (await upstream.json()) as { id?: string };
          return NextResponse.json(
            {
              ok: true,
              referenceId: data.id || `INP-${Date.now().toString(36).toUpperCase()}`,
              persisted: "database",
            },
            { status: 201 }
          );
        }
      } catch {
        // Backend Express server may not be running in standalone frontend environments;
        // fall through to webhook / structured capture so leads are not lost on form submit.
      }
    }

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone,
            audience,
            service,
            message,
            sourcePage,
            submittedAt: new Date().toISOString(),
          }),
          signal: AbortSignal.timeout(4000),
        });
      } catch {
        // Ignore webhook timeout so user gets confirmation
      }
    }

    const referenceId = `INP-${Date.now().toString(36).toUpperCase()}`;
    console.info("[INPHA Lead Captured]", {
      referenceId,
      name,
      email,
      phone,
      audience,
      service,
      sourcePage,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        persisted: "captured",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Could not process your request. Please try again." },
      { status: 400 }
    );
  }
}
