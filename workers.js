addEventListener("fetch", event => {
  event.respondWith(handleRequest(event.request))
})

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://bababuild.fr",  // ton site
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Origin"
}

async function handleRequest(request) {
  const url = new URL(request.url)

  // Gestion des préflight CORS
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  // Route /formulaire → proxy vers Flask
  if (url.pathname === "/formulaire") {
    const body = await request.text()

    const resp = await fetch("http://51.75.118.171:20058/formulaire", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body
    })

    return new Response(await resp.text(), {
      status: resp.status,
      headers: corsHeaders
    })
  }

  // Toutes les autres routes
  return new Response("Worker OK", {
    status: 200,
    headers: corsHeaders
  })
}
