const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function chat(system: string, user: string) {
  if (!process.env.LLM_API_KEY || !process.env.LLM_BASE_URL || !process.env.LLM_MODEL) {
    throw new Error('Missing LLM_* env vars — is backend/.env loaded? Start the server from inside backend/.');
  }
  const started = Date.now();
  for (let attempt = 1; attempt <= 2; attempt++) {
    const res = await fetch(`${process.env.LLM_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.LLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL,
        temperature: 0,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      }),
    });
    if (res.status === 429 && attempt === 1) {
      await sleep(7000);
      continue;
    }
    if (!res.ok) {
      throw new Error(`LLM API ${res.status}: ${await res.text()}`);
    }
    const data: any = await res.json();
    return {
      reply: data.choices[0].message.content as string,
      latencyMs: Date.now() - started,
      tokens: data.usage?.total_tokens ?? 0,
    };
  }
  throw new Error('LLM API rate limit: retry also failed');
}