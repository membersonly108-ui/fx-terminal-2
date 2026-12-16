export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(
      "https://xaus.com/api/v1/spot?compact=1",
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: "Gold reference provider unavailable",
      });
    }

    const data = await response.json();
    const price = Number(data.spot_usd_oz);

    if (!Number.isFinite(price) || price <= 0) {
      return res.status(502).json({
        error: "Invalid gold reference price",
      });
    }

    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=30");

    return res.status(200).json({
      source: "XAUS",
      spot_usd_oz: price,
      price_as_of: data.price_as_of ?? null,
      updated_at: data.updated_at ?? null,
      stale: Boolean(data.stale),
      data_state: data.data_state ?? null,
    });
  } catch (error) {
    return res.status(502).json({
      error: "Unable to retrieve gold reference price",
    });
  }
}
