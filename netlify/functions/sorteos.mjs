import { getStore } from "@netlify/blobs";
import { randomInt, createHash, timingSafeEqual } from "node:crypto";

const ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });
const hash = (s) => createHash("sha256").update(String(s)).digest();
const esAdmin = (req) => {
  const clave = process.env.CLAVE_ADMIN;
  return !!clave && timingSafeEqual(hash(req.headers.get("x-clave") ?? ""), hash(encodeURIComponent(clave)));
};

export default async (req) => {
  const store = getStore({ name: "sorteos", consistency: "strong" });
  const codigo = (new URL(req.url).searchParams.get("codigo") ?? "").toUpperCase();
  const valido = /^[A-Z0-9]{6}$/.test(codigo);

  // Público: ver un sorteo con su código
  if (req.method === "GET" && codigo) {
    const d = valido ? await store.get(codigo, { type: "json" }) : null;
    return d ? json({ codigo, ...d }) : json({ error: "No encontramos ese código." }, 404);
  }

  // De acá para abajo, solo el organizador
  if (!process.env.CLAVE_ADMIN) return json({ error: "Falta configurar CLAVE_ADMIN en Netlify." }, 500);
  if (!esAdmin(req)) return json({ error: "Clave incorrecta." }, 401);

  if (req.method === "GET") {
    const { blobs } = await store.list();
    const todos = await Promise.all(
      blobs.map(async (b) => ({ codigo: b.key, ...(await store.get(b.key, { type: "json" })) })),
    );
    return json(todos.sort((a, b) => b.fecha - a.fecha));
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => null);
    const nombres = Array.isArray(body?.nombres)
      ? body.nombres.map((n) => String(n).trim().slice(0, 40)).filter(Boolean)
      : [];
    if (nombres.length < 2 || nombres.length > 2000) return json({ error: "Poné entre 2 y 2000 participantes." }, 400);
    // El ganador se elige en el servidor, así nadie lo puede manipular desde el navegador
    const d = {
      titulo: String(body.titulo ?? "").trim().slice(0, 60),
      nombres,
      ganador: nombres[randomInt(nombres.length)],
      fecha: Date.now(),
    };
    for (let i = 0; i < 5; i++) {
      const nuevo = Array.from({ length: 6 }, () => ABC[randomInt(ABC.length)]).join("");
      const { modified } = await store.setJSON(nuevo, d, { onlyIfNew: true });
      if (modified) return json({ codigo: nuevo, ...d }, 201);
    }
    return json({ error: "No se pudo generar el código. Probá de nuevo." }, 500);
  }

  if (req.method === "DELETE" && valido) {
    await store.delete(codigo);
    return json({ ok: true });
  }
  return json({ error: "Pedido no válido." }, 405);
};

export const config = { path: "/api/sorteos" };
