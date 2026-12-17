// lib/pow-solver.ts

export async function solveChallenge(
  seed: string,
  difficulty: number
): Promise<string> {
  const prefix = "0".repeat(difficulty);
  const encoder = new TextEncoder();
  let nonce = 0;

  while (true) {
    for (let i = 0; i < 500; i++) {
      const data = encoder.encode(seed + nonce);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashHex = Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

      if (hashHex.startsWith(prefix)) {
        return String(nonce);
      }
      nonce++;
    }
    await new Promise((r) => setTimeout(r, 0));
  }
}
