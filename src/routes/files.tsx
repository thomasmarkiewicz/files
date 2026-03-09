import { useContext, useState, useMemo } from 'react';
import { GlobalContext } from '../GlobalContext';

interface FileNode {
  name: string;
  isDir: boolean;
  children?: FileNode[];
  fullPath: string;
}

const FileTreeItem = ({ node }: { node: FileNode }) => {
  const [expanded, setExpanded] = useState(false);

  const handleExpand = () => {
    if (node.isDir) {
      setExpanded(!expanded);
    }
  };

  const hasChildren = node.children && node.children.length > 0;

  const label = `${node.name} ${
    hasChildren ? '(' + node.children!.length + ')' : ''
  }`;

  return (
    <>
      <div>
        <span
          onClick={handleExpand}
          style={{
            cursor: node.isDir ? 'pointer' : 'default',
            fontWeight: node.isDir ? 'bold' : 'normal',
          }}
        >
          {node.isDir ? (expanded ? '📂 ' : '📁 ') : '📄 '}
          {label}
        </span>
      </div>
      {expanded && hasChildren && (
        <ul>
          {node.children!.map((child, index) => (
            <li key={index}>
              <FileTreeItem node={child} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default function FilesView() {
  const { files } = useContext(GlobalContext);

  const fileTree = useMemo(() => {
    const root: FileNode[] = [];

    // Build the tree structure from the flat list of file paths
    for (const file of files) {
      if (!file.path) continue;

      const parts = file.path.split('/').filter(Boolean);
      let currentLevel = root;

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const isLast = i === parts.length - 1;
        const isDir = !part.includes('.');

        let existingNode = currentLevel.find((n) => n.name === part);

        if (!existingNode) {
          existingNode = {
            name: part,
            isDir,
            children: isDir ? [] : undefined,
            fullPath: parts.slice(0, i + 1).join('/'),
          };
          currentLevel.push(existingNode);
        }

        if (!isLast && existingNode.children) {
          currentLevel = existingNode.children;
        }
      }
    }

    return root;
  }, [files]);

  return (
    <div>
      <h1>Files Sandbox</h1>
      <ul>
        {fileTree.map((node, index) => (
          <li key={index}>
            <FileTreeItem node={node} />
          </li>
        ))}
      </ul>
    </div>
  );
}
