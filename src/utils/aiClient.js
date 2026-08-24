// Fungsi pembantu untuk memanggil Vercel Serverless Function atau mock lokal

export const DAILY_LIMIT = 15;

export function getRemainingQuota() {
  const today = new Date().toISOString().split('T')[0];
  const usageStr = localStorage.getItem('ai_quota_usage');
  let usage = usageStr ? JSON.parse(usageStr) : { date: today, count: 0 };
  
  if (usage.date !== today) {
    usage = { date: today, count: 0 };
  }
  
  return Math.max(0, DAILY_LIMIT - usage.count);
}

export function decrementQuota() {
  const today = new Date().toISOString().split('T')[0];
  const usageStr = localStorage.getItem('ai_quota_usage');
  let usage = usageStr ? JSON.parse(usageStr) : { date: today, count: 0 };
  
  if (usage.date !== today) {
    usage = { date: today, count: 0 };
  }
  
  usage.count += 1;
  localStorage.setItem('ai_quota_usage', JSON.stringify(usage));
}
export async function getCoachAdvice(type, prompt) {
  if (getRemainingQuota() <= 0) {
    return "Sabar bro, kuota harian lu (15x chat) udah abis. Besok balik lagi ya buat lanjut ngobrol!";
  }

  try {
    // Mencoba hit ke backend Vercel
    const res = await fetch('/api/coach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, prompt })
    });

    if (res.ok) {
      decrementQuota();
      const data = await res.json();
      return data.response;
    }
    
    if (res.status === 429) {
      return "Sabar bro, otak coach lagi ngebul karena terlalu banyak chat (Limit API). Tunggu bentar sekitar 1 menit terus coba lagi ya!";
    }
    
    throw new Error(`API Error: ${res.status}`);
    // Jika fetch gagal (misal saat running `npm run dev` lokal dan file /api tidak ada)
    // Akan jatuh ke blok catch di bawah ini
  } catch (err) {
    console.warn("API Vercel tidak merespon, menggunakan mock lokal.", err);
  }

  // --- PENGGANTI LOKAL JIKA FETCH ERROR (DEV MODE) ---
  return new Promise((resolve) => {
    setTimeout(() => {
      let mockResponse = "Lagi mikir keras... fokus objektif turret atau lord.";
      const p = prompt.toLowerCase();
      
      if (type === 'live') {
        if (p.includes('gold')) mockResponse = "[Local Mock] Tahan nafsu war bro.";
        else if (p.includes('lord')) mockResponse = "[Local Mock] Roamer wajib buka map.";
        else if (p.includes('split push')) mockResponse = "[Local Mock] Tugasin yang lincah buat clear minion.";
      } else if (type === 'draft') {
        mockResponse = "[Local Mock] Draftnya butuh crowd control lebih banyak nih.";
      } else if (type === 'review') {
        mockResponse = "[Local Mock] Statistik lumayan, tapi rotasinya masih bisa lebih rapi.";
      }
      
      resolve(mockResponse);
    }, 1000);
  });
}
