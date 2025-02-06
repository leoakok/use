'use client';

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import type { Components } from "react-markdown";

interface BlogContentProps {
  content: string;
}

interface CodeProps {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function BlogContent({ content }: BlogContentProps) {
  const components: Partial<Components> = {
    a: ({ href, children }) => (
      <Link
            prefetch={true} 
        href={href || '#'} 
        className="border-b border-gray-200 dark:border-gray-800 hover:border-gray-900 dark:hover:border-gray-100 transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </Link>
    ),
    p: ({ children }) => (
      <p className="mb-4 leading-relaxed">{children}</p>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold">{children}</strong>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-medium mt-12 mb-6">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-medium mt-8 mb-4">{children}</h3>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="mb-2">{children}</li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-gray-200 dark:border-gray-800 pl-4 italic my-6">
        {children}
      </blockquote>
    ),
    code: ({ inline, className, children }: CodeProps) => {
      const match = /language-(\w+)/.exec(className || '');
      return inline ? (
        <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5">
          {children}
        </code>
      ) : (
        <pre className="bg-gray-100 dark:bg-gray-800 rounded p-4 my-4 overflow-auto">
          <code className={className}>{children}</code>
        </pre>
      );
    },
  };

  return (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
} 