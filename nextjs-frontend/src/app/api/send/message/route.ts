const maxBodyBytes = 32 * 1024;

function corsHeaders(request: Request) {
    const headers = new Headers({ Vary: "Origin", "Cache-Control": "no-store" });
    const origin = request.headers.get("Origin");

    if (origin && origin === process.env.NEXT_PUBLIC_CONTACT_MESSAGE_ALLOWED_ORIGIN) {
        headers.set("Access-Control-Allow-Origin", origin);
        headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
        headers.set("Access-Control-Allow-Headers", "Content-Type");
    }

    return headers;
}

async function readBody(request: Request): Promise<Buffer<ArrayBuffer> | null> {
    const reader = request.body?.getReader();
    if (!reader) return Buffer.alloc(0);

    const chunks: Uint8Array[] = [];
    let bytes = 0;
    try {
        for (; ;) {
            const { done, value } = await reader.read();
            if (done) return Buffer.concat(chunks, bytes);
            bytes += value.byteLength;
            if (bytes > maxBodyBytes) {
                void reader.cancel().catch(() => { });
                return null;
            }
            chunks.push(value);
        }
    } finally {
        reader.releaseLock();
    }
}

export function OPTIONS(request: Request) {
    const headers = corsHeaders(request);
    headers.set("Allow", "POST, OPTIONS");
    return new Response(null, { status: 204, headers });
}

export async function POST(request: Request) {
    const headers = corsHeaders(request);
    const contentType = request.headers.get("Content-Type");
    if (contentType?.split(";")[0].trim().toLowerCase() !== "application/json") {
        return Response.json({ error: "Expected application/json." }, { status: 415, headers });
    }
    const encoding = request.headers.get("Content-Encoding");
    if (encoding && encoding.toLowerCase() !== "identity") {
        return Response.json({ error: "Unsupported request encoding." }, { status: 415, headers });
    }

    let body;
    try {
        body = await readBody(request);
    } catch {
        return Response.json({ error: "Invalid message payload." }, { status: 400, headers });
    }
    if (!body) {
        return Response.json({ error: "Payload too large." }, { status: 413, headers });
    }

    const endpoint = process.env.CONTACT_MESSAGE_SERVICE_URL;
    if (!endpoint) {
        return Response.json({ error: "Message service unavailable." }, { status: 503, headers });
    }

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": contentType },
            body,
            redirect: "error",
            signal: AbortSignal.timeout(25_000),
        });

        console.log("[Contact API] Response status:", response.status);

        if (response.status === 200) {
            await response.body?.cancel().catch(() => { });
            return new Response(null, { status: 204, headers });
        }

        if (response.status >= 400 && response.status < 600) {
            console.log("[Contact API] Error response received");

            const error = await response.json().catch(() => null);
            if (typeof error?.error === "string") {
                return Response.json({
                    error: error.error,
                    reason: typeof error.reason === "string" ? error.reason : undefined,
                }, { status: response.status, headers });
            }
        }
    } catch (error) {
        console.error("[Contact API] Fetch failed:", error);

        // The relay makes a single submission even if the outcome is unknown.
    }

    return Response.json({ error: "Message submission could not be confirmed." }, { status: 502, headers });
}
