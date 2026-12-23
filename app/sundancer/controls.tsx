"use client";

import { createContext, Fragment, useContext, useEffect, useState, type ReactNode } from "react";
import { PRODUCTION_SITE_URL } from "@/lib/site";
import { repository } from "@/lib/sundancer";
import type { SundancerCopy } from "./copy";
import styles from "./sundancer.module.css";

type CopyLabels = Pick<SundancerCopy, "copy" | "copied" | "failed">;

type InstallerLabels = CopyLabels & Pick<SundancerCopy, "methods" | "reviewScript" | "release">;

const installers = [
  {
    name: "curl",
    command: `curl -fsSL ${PRODUCTION_SITE_URL}/sundancer/install.sh | sh`,
    href: `${repository}/blob/main/install.sh`,
  },
  {
    name: "npm",
    command: "npm install -g sundancer",
    source: "sundancer · npm",
    href: "https://www.npmjs.com/package/sundancer",
  },
  {
    name: "Homebrew",
    command: "brew install aeilot/tap/sundancer",
    source: "aeilot/tap",
    href: "https://github.com/aeilot/homebrew-tap/blob/main/Formula/sundancer.rb",
  },
  {
    name: "uv",
    command: "uv tool install sundancer",
    source: "sundancer · PyPI",
    href: "https://pypi.org/project/sundancer/",
  },
  {
    name: "Cargo",
    command: "cargo install --locked sundancer-cli",
    source: "sundancer-cli · crates.io",
    href: "https://crates.io/crates/sundancer-cli",
  },
];

const InstallContext = createContext<{
  index: number;
  select: (index: number) => void;
  labels: InstallerLabels;
} | null>(null);

export function InstallProvider({
  labels,
  children,
}: {
  labels: InstallerLabels;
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
        <code>
          {command.split(/(\/+)/).map((part, i) =>
            i % 2 ? <Fragment key={i}>{part}<wbr /></Fragment> : part,
          )}
        </code>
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
  const method = installers[index];
  return (
    <div className={styles.installer}>
      <Choices
        label={labels.methods}
        options={installers.map(({ name }) => name)}
        selected={index}
        onSelect={select}
      />
      <Command key={method.name} labels={labels} command={method.command} />
      <div className={styles.installMeta}>
        <a href={`${repository}/releases/tag/v1.7.0`} aria-label={`${labels.release} 1.7.0`}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M2 3a1 1 0 0 1 1-1h6l9 9-7 7-9-9Z" strokeLinejoin="round" />
            <circle cx="6.5" cy="6.5" r="1.25" />
          </svg>
          v1.7.0
        </a>
        {method.name === "curl" && <span>SHA-256 · <code>~/.local/bin</code></span>}
        <a href={method.href}>
          {method.source ?? labels.reviewScript}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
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
