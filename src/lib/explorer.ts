export type ExplorerFile = { name: string; target: string; hint?: string };
export type ExplorerNode =
  | ({ kind: 'file' } & ExplorerFile)
  | { kind: 'folder'; name: string; target: string; children: ExplorerFile[] };
