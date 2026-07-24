"use client";

import { useRef, useState } from "react";
import { TagIcon, XIcon } from "@/components/ui/icons";

// Reusable multi-tag selector. Controlled via `value` (string[]) and
// `onChange` so the "new task" form and the per-row edit form stay in sync
// with their parents. Users type a name and press comma, space, or Enter to
// add it; Backspace on an empty field removes the last tag.
interface TagPickerProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  idPrefix?: string;
  id?: string;
}

export default function TagPicker({
  value,
  onChange,
  placeholder = "Add tags…",
  idPrefix = "tags",
  id,
}: TagPickerProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function addTag(tag: string) {
    const trimmed = tag.trim();
    if (!trimmed || value.includes(trimmed)) return;
    onChange([...value, trimmed]);
  }

  function removeTag(tag: string) {
    onChange(value.filter((t) => t !== tag));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === "," || e.key === " ") {
      e.preventDefault();
      addTag(input);
      setInput("");
    }
    // Backspace on an empty input removes the last tag — a familiar pattern.
    if (e.key === "Backspace" && !input && value.length > 0) {
      removeTag(value[value.length - 1]);
    }
  }

  // Paste can contain comma-separated tags; split and add them all at once.
  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    pasted
      .split(/[,;\n]/)
      .map((t) => t.trim())
      .filter(Boolean)
      .forEach(addTag);
    setInput("");
  }

  return (
    <div className="relative flex h-14 min-w-[180px] w-full items-center">
      <TagIcon className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-ink-300" />
      <div
        className="flex h-full w-full flex-wrap items-center gap-1.5 rounded-field border border-line bg-surface pl-11 pr-10 text-[15px] text-ink outline-none transition duration-200 hover:border-ink-300 focus-within:border-focus focus-within:shadow-glow"
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-ink-500"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              aria-label={`Remove tag ${tag}`}
              className="rounded-full p-0.5 text-ink-400 hover:bg-line hover:text-ink-600"
            >
              <XIcon className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          id={id ?? `${idPrefix}-tags`}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={value.length === 0 ? placeholder : ""}
          aria-label="Tags"
          className="h-full w-full min-w-[60px] border-0 bg-transparent text-[15px] text-ink placeholder:text-ink-300 outline-none"
        />
      </div>
    </div>
  );
}
