"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { SundancerCopy } from "./copy";
import styles from "./sundancer.module.css";

type CopyLabels = Pick<SundancerCopy, "copy" | "copied" | "failed">;

const installers = {
  npm: "npm install -g sundancer",
  Homebrew: "brew install aeilot/tap/sundancer",
  uv: "uv tool install sundancer",
  Cargo: "cargo install --locked sundancer-cli",
};

const InstallContext = createContext<{
  index: number;
  select: (index: number) => void;
  labels: CopyLabels & { methods: string };
} | null>(null);

export function InstallProvider({
  labels,
  children,
}: {
  labels: CopyLabels & { methods: string };
  children: ReactNode;
}) {
  const [index, select] = useState(0);
  return (
    <InstallContext.Provider value={{ index, select, labels }}>{children}</InstallContext.Provider>
  );
}

function Command({ labels, command }: { labels: CopyLabels; command: string }) {
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), status === "copied" ? 2000 : 6000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={styles.command}>
      <div className={styles.commandLine}>
        <span aria-hidden="true">$</span>
        <code>{command}</code>
      </div>
      <button type="button" aria-label={labels.copy} title={labels.copy} onClick={copyCommand}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {status === "copied" ? (
            <path d="m4 12 5 5L20 6" />
          ) : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="2.5" />
              <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
            </>
          )}
        </svg>
      </button>
      <span role="status">{status && labels[status]}</span>
    </div>
  );
}

function Choices({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className={styles.choices} role="group" aria-label={label}>
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Installer() {
  const context = useContext(InstallContext);
  if (!context) throw new Error("Installer requires InstallProvider");
  const { index, select, labels } = context;
  return (
    <div className={styles.installer}>
      <Choices
        label={labels.methods}
        options={Object.keys(installers)}
        selected={index}
        onSelect={select}
      />
      <Command key={index} labels={labels} command={Object.values(installers)[index]} />
    </div>
  );
}

export function Examples({
  label,
  names,
  children,
}: {
  label: string;
  names: string[];
  children: ReactNode[];
}) {
  const [index, select] = useState(0);
  return (
    <>
      <Choices label={label} options={names} selected={index} onSelect={select} />
      <div className={styles.example} key={index}>
        {children[index]}
      </div>
    </>
  );
}
