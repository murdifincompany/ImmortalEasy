export default async function handler(req, res) {
  // Hanya menerima method POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const { prompt, type } = req.body;

  // --- HYBRID FALLBACK ---
  // Jika API Key belum diset di Vercel, kembalikan mock data
  if (!apiKey) {
    let mockResponse = "Lagi mikir keras... yang jelas fokus objektif aja bro.";
    
    if (type === 'live') {
      const p = prompt.toLowerCase();
      if (p.includes('gold')) mockResponse = "[Mock] Tahan nafsu war. Mending freeze lane atau farming nyolong jungle musuh. Tunggu core dapet 2 item core.";
      else if (p.includes('lord')) mockResponse = "[Mock] Pastiin roamer lu buka vision di area bush sungai. Jangan asal maju.";
      else if (p.includes('split push')) mockResponse = "[Mock] Tugasin fighter lu yang clear wave paling cepet buat nahan. Sisanya paksa war.";
    } else if (type === 'draft') {
      mockResponse = "[Mock] Draft lu lumayan balance. Kalo musuh tebel-tebel, pastiin item penetration udah on the way sedari awal.";
    } else if (type === 'review') {
      mockResponse = "[Mock] Makro lu udah oke, tapi mikro mekanik pas teamfight perlu ditingkatin. Jangan mukil ke dalem turret musuh.";
    }
    
    // Simulasi delay biar terkesan mikir
    await new Promise(r => setTimeout(r, 1000));
    return res.status(200).json({ response: mockResponse, isMock: true });
  }

  // --- REAL CLAUDE API INTEGRATION ---
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307', // Pake Haiku biar cepet responnya
        max_tokens: 300,
        system: "Lu adalah seorang pelatih profesional Mobile Legends: Bang Bang (MLBB). Kasih saran taktis yang pendek, padat, dan jelas. Gunakan bahasa gaul gamer Indonesia (misal: 'mukil', 'core', 'roamer', 'TB-in').",
        messages: [
          { role: 'user', content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Anthropic API Error:', errorData);
      return res.status(500).json({ error: 'Gagal menghubungi AI.' });
    }

    const data = await response.json();
    const aiText = data.content?.[0]?.text || "Waduh, otak coach lagi error nih bro.";
    
    return res.status(200).json({ response: aiText, isMock: false });
  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
