export default {
  async fetch(request) {
    const url = new URL(request.url);
    const challengeCode = url.searchParams.get("challenge_code");

    if (challengeCode) {
      const verificationToken = "fea414140de5dae2223b00361a396177a9cb410ff6ff20015ad";
      const endpoint = "https://saugustech.com/";

      const hash = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(challengeCode + verificationToken + endpoint)
      );

      const challengeResponse = [...new Uint8Array(hash)]
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");

      return new Response(JSON.stringify({ challengeResponse }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    // Handle actual notification POSTs here later
    return new Response("OK", { status: 200 });
  },
};
