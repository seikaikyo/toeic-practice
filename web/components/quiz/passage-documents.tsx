import { passageTypeLabel } from "@/lib/format";
import type { Passage } from "@/lib/types";

/**
 * 題組的文章。多篇閱讀（雙篇、三篇）逐篇分開顯示並標出第幾篇；
 * 單篇與舊題目只有 passage 一段。
 */
export function PassageDocuments({ passage }: { passage: Passage }) {
  const documents = passage.passages?.length
    ? passage.passages
    : [{ passage_type: passage.passage_type, passage: passage.passage }];
  const multiple = documents.length > 1;

  return (
    <div className="space-y-3">
      {documents.map((doc, i) => (
        <div key={i} className="rounded-lg bg-muted/50 p-3">
          {multiple ? (
            <p className="mb-2 text-xs font-semibold text-muted-foreground">
              文件 {i + 1}（{passageTypeLabel(doc.passage_type)}）
            </p>
          ) : null}
          <p className="text-sm leading-7 whitespace-pre-wrap break-words">
            {doc.passage}
          </p>
        </div>
      ))}
    </div>
  );
}
