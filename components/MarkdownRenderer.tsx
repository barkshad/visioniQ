
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const lines = content.split('\n');
  
  const renderLine = (line: string) => {
    // Bold text: **text**
    line = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>');
    return { __html: line };
  };

  const elements = [];
  let isList = false;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    
    if (line.startsWith('# ')) {
      if (isList) {
        elements.push(<ul key={`ul-${i-1}`} className="list-disc list-outside pl-6 space-y-2 mb-4"></ul>);
        isList = false;
      }
      elements.push(<h1 key={i} className="text-2xl font-bold text-white mb-3" dangerouslySetInnerHTML={renderLine(line.substring(2))}></h1>);
    } else if (line.startsWith('## ')) {
      if (isList) {
        elements.push(<ul key={`ul-${i-1}`} className="list-disc list-outside pl-6 space-y-2 mb-4"></ul>);
        isList = false;
      }
      elements.push(<h2 key={i} className="text-xl font-semibold text-gray-200 mb-2" dangerouslySetInnerHTML={renderLine(line.substring(3))}></h2>);
    } else if (line.startsWith('* ')) {
      if (!isList) {
        isList = true;
        elements.push(<ul key={`ul-${i}`} className="list-disc list-outside pl-6 space-y-2 mb-4"></ul>);
      }
      const listContainer = elements[elements.length - 1];
      if(React.isValidElement(listContainer) && listContainer.type === 'ul') {
          const newChildren = [...(listContainer.props.children || []), <li key={i} dangerouslySetInnerHTML={renderLine(line.substring(2))}></li>];
          elements[elements.length - 1] = React.cloneElement(listContainer, {children: newChildren});
      }
    } else {
      if (isList) {
        elements.push(<ul key={`ul-${i-1}`} className="list-disc list-outside pl-6 space-y-2 mb-4"></ul>); // Close previous list
        isList = false;
      }
      if (line) {
        elements.push(<p key={i} className="text-gray-300 mb-4" dangerouslySetInnerHTML={renderLine(line)}></p>);
      }
    }
  }

  return <div className="prose prose-invert max-w-none prose-p:text-gray-300 prose-li:text-gray-300">{elements}</div>;
};
