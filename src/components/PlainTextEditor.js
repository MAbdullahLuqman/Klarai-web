"use client";

export default function PlainTextEditor({ label, value, onChange, name, placeholder }) {
  return (
    <label className="block w-full">
      {label && <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-gray-500">{label}</span>}
      <textarea
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        rows={5}
        className="w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3 text-sm leading-relaxed text-white outline-none focus:border-[#008dd8]"
      />
    </label>
  );
}
