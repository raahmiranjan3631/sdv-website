const url = "https://script.google.com/macros/s/AKfycbxcPOmNlJUtWbYLvyvd8gGsLUXwydAWmQwUu5elntCeHlysfLz2krPip4lpHK-KgOtE/exec";

async function test() {
  console.log("Fetching...");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "Test",
        lastName: "User",
        email: "test@example.com",
        phone: "1234567890",
        serviceType: "wedding",
        eventDate: "2026-05-14",
        location: "Test Location",
        message: "Test message"
      }),
      redirect: "follow"
    });
    const text = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", text);
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
