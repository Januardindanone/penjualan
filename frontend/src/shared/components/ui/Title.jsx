import { h } from "preact";

export default function Title({ children, level = 1 }) {
  const Tag = `h${level}`;

  return (
    <Tag className="text-xl text-center font-bold text-gray-800 mb-4">
      {children}
    </Tag>
  );
}
