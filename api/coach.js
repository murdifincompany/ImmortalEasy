export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawKey = process.env.GEMINI_API_KEY;
  const apiKey = rawKey ? rawKey.trim() : null;
  const { prompt, type } = req.body;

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
    
    await new Promise(r => setTimeout(r, 1000));
    return res.status(200).json({ response: mockResponse, isMock: true });
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`;
    
    // Set timeout to 7.5s to prevent Vercel 10s Serverless timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7500);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: "Sebagai Pelatih pro Mobile Legends (Gunakan bahasa gaul gamer indo, ngobrol santai, padat & jelas, tanpa markdown ribet):\n\nPertanyaan: " + prompt }] }
        ],
        generationConfig: {
          maxOutputTokens: 300,
          temperature: 0.7
        }
      }),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Gemini API Error:', errorData);
      
      // Deteksi limit API Google (biasanya status 429)
      if (response.status === 429) {
        return res.status(429).json({ error: 'Rate Limit', details: errorData });
      }
      
      return res.status(500).json({ error: 'Gagal menghubungi AI Google.', details: errorData });
    }

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Waduh, otak coach lagi error nih bro.";
    
    return res.status(200).json({ response: aiText, isMock: false });
  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ error: 'Internal Server Error', details: error.toString() });
  }
}
