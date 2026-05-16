import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // The Google Apps Script Web App URL will be stored in environment variables
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!googleScriptUrl) {
      console.error("GOOGLE_SCRIPT_URL is completely missing or empty.");
      return NextResponse.json({ error: "GOOGLE_SCRIPT_URL is not set in .env.local" }, { status: 500 });
    }
    
    console.log("Attempting to send data to URL:", googleScriptUrl);

    // Forward the data to Google Apps Script
    const response = await fetch(googleScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const responseText = await response.text();
      console.log("Google Apps Script response:", responseText);
      return NextResponse.json({ message: "Success", data: responseText }, { status: 200 });
    } else {
      const errorText = await response.text();
      console.error("Google Apps Script failed with status:", response.status, errorText);
      return NextResponse.json({ error: `Google API Error: ${response.status} ${errorText}` }, { status: 500 });
    }
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
