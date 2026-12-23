"use client";

import { useState } from "react";
import s from "./page.module.css";

const samples = {
  CLI: `agentbox info
agentbox run -- python3 -c 'print(6 * 7)'`,
  Python: `import asyncio

from agentbox import Client, Group


async def main():
    client = Client.from_env()
    host = await client.info()
    group = await Group.create(
        client=client, name="analysis", cpu=1, memory=host["slot_memory_mib"]
    )
    try:
        async with group.lease("writer", image=host["image"]) as writer:
            result = await writer.run(["python3", "-c", "print(sum(range(10)))"])
            if result.code:
                raise RuntimeError(result.stderr.decode(errors="replace"))
            await group.put("total", result.stdout)

        project = await Group.open(group.id, client=client)
        async with project.lease("reader", image=host["image"]) as reader:
            result = await reader.run(["cat"], stdin=await project.get("total"))
            if result.code:
                raise RuntimeError(result.stderr.decode(errors="replace"))
            print(result.stdout.decode().strip())  # 45
    finally:
        await group.delete(force=True)


asyncio.run(main())`,
};

type Labels = Record<"copy" | "copied" | "fallback" | "result", string>;

// Only the two fixed examples need highlighting. Keep clipboard text untouched.
function highlight(mode: keyof typeof samples) {
  const pattern = mode === "CLI"
    ? /('[^']*'|--|-c|\b(?:agentbox|python3|info|run)\b)/g
    : /("[^"]*"|#[^\n]*|\b(?:async|await|def|import|from|as|with|try|finally|if|raise|True)\b|\b\d+\b|\b\w+(?=\())/g;
  return samples[mode].split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const style = /^["']/.test(part) ? s.string
      : part.startsWith("#") ? s.comment
      : /^(-|\d|True)/.test(part) ? s.value
      : /^(async|await|def|import|from|as|with|try|finally|if|raise|info|run)$/.test(part) ? s.keyword
      : s.call;
    return <span key={i} className={style}>{part}</span>;
  });
}

export default function Examples({ labels }: { labels: Labels }) {
  const [mode, setMode] = useState<keyof typeof samples>("CLI");
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(samples[mode]);
      setStatus(labels.copied);
    } catch {
      setStatus(labels.fallback);
    }
  }
  return (
    <div className={s.terminal}>
      <div>
        {(["CLI", "Python"] as const).map(key =>
          <button key={key} aria-pressed={mode === key} onClick={() => { setMode(key); setStatus(""); }}>{key}</button>
        )}
        <button onClick={copy} aria-live="polite">{status || labels.copy}</button>
      </div>
      <pre key={mode} tabIndex={0}><code>{highlight(mode)}</code></pre>
      <div>{labels.result} <strong>{mode === "CLI" ? "42" : "45"}</strong></div>
    </div>
  );
}
