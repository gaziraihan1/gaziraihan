'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Image from 'next/image';

interface ProjectMarkdownProps {
  content: string;
}

export function ProjectMarkdown({ content }: ProjectMarkdownProps) {
  return (
    <div className="prose prose-invert prose-lg w-full max-w-full min-w-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: (props) => (
            <pre
              className="my-6 w-full max-w-full min-w-0 overflow-x-auto rounded-lg border border-white/10 bg-[#0a0a0a] p-4"
              {...props}
            />
          ),
          code({ inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-lg bg-[#0a0a0a]">
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    padding: '1rem',
                    background: 'transparent',
                    maxWidth: '100%',
                  }}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code
                className="rounded bg-white/10 px-1.5 py-0.5 text-sm [overflow-wrap:anywhere]"
                {...props}
              >
                {children}
              </code>
            );
          },
          table: (props) => (
            <div className="my-6 w-full max-w-full min-w-0 overflow-x-auto">
              <table className="min-w-full" {...props} />
            </div>
          ),
          a: (props) => <a className="break-all" {...props} />,
          h1: (props) => <h1 className="mt-12 mb-6 text-3xl font-bold break-words text-white" {...props} />,
          h2: (props) => <h2 className="mt-10 mb-4 text-2xl font-bold break-words text-white" {...props} />,
          h3: (props) => <h3 className="mt-8 mb-3 text-xl font-semibold break-words text-white" {...props} />,
          p: (props) => <p className="mb-4 leading-relaxed break-words text-gray-300" {...props} />,
          ul: (props) => <ul className="mb-4 list-inside list-disc space-y-2 break-words text-gray-300" {...props} />,
          ol: (props) => <ol className="mb-4 list-inside list-decimal space-y-2 break-words text-gray-300" {...props} />,
          blockquote: (props) => (
            <blockquote className="my-6 border-l-4 border-amber-400 pl-4 break-words text-gray-400 italic" {...props} />
          ),
          img: (props) => (
            < Image
              src={props.src as string}
              alt={props.alt || 'Project image'}
              className="my-8 h-64 w-full max-w-full rounded-lg border border-white/10 object-cover md:h-96"
              loading="lazy"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
