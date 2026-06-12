import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, vehicleType, service, page } = body;

    const zohoCrmUrl = process.env.ZOHO_CRM_WEBHOOK_URL;

    if (zohoCrmUrl && zohoCrmUrl !== "YOUR_WEBHOOK_URL") {
      try {
        await fetch(zohoCrmUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: [
              {
                First_Name: name || "",
                Phone: phone || "",
                Vehicle_Type: vehicleType || "",
                Service_Required: service || "",
                Source: page || "Website",
                Lead_Source: "Website - Vahan Rakshak",
              },
            ],
          }),
        });
      } catch {
        // Don't fail if Zoho is unavailable
      }
    }

    console.log("[LEAD]", JSON.stringify({ name, phone, vehicleType, service, page, timestamp: new Date().toISOString() }));

    return NextResponse.json({ success: true, message: "Lead captured successfully" });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to capture lead" }, { status: 500 });
  }
}