// Aktualna temperatura w Łodzi (Open-Meteo, bez klucza). Zapytanie idzie z serwera,
// więc adres IP odwiedzającego nie trafia do zewnętrznej usługi. Odpowiedź w cache 30 min.
module.exports = async (req, res) => {
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=51.7592&longitude=19.4560&current=temperature_2m&timezone=Europe%2FWarsaw');
    const j = await r.json();
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
    res.status(200).json({ t: Math.round(j.current.temperature_2m) });
  } catch (e) {
    res.status(200).json({ t: null });
  }
};
