import type { APIRoute } from "astro";
import { PROVIDER_API_KEY, PROVIDER_API_USER } from "astro:env/server";

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { domain } = body;

    if (!domain) {
      return new Response(JSON.stringify({ error: "Domain is required" }), {
        status: 400,
      });
    }

    const apiKey = PROVIDER_API_KEY;
    const appiUser = PROVIDER_API_USER;

    const response = await fetch(
      `https://api.provider.com/check?domain=${domain}&key=${apiKey}&user=${appiUser}`,
    );

    const data = await response.json();

    const isAvailable = Math.random() > 0.5; // Simulate domain availability

    return new Response(
      JSON.stringify({
        domain: domain,
        available: isAvailable,
        price: isAvailable ? "R$ 49,90" : null,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "An error occurred while checking the domain" }),
      { status: 500 },
    );
  }
};
