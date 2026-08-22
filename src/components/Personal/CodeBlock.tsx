import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

const CodeBlock = ({ code, language = "tsx" }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-950 text-gray-600 dark:text-gray-300 px-4 py-2 rounded-t-md border border-b-0 border-gray-200 dark:border-gray-800">
        <span className="text-xs font-mono uppercase">{language}</span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-100 rounded transition-colors"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-gray-50 dark:bg-gray-900 border border-t-0 border-gray-200 dark:border-gray-800 p-4 rounded-b-md overflow-x-auto">
        <code className="text-sm text-gray-800 dark:text-gray-200">{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
