import ContentCard from "./ContentCard";

type ViewMode = "grid" | "row";

type ContentGridProps = {
    limit?: number;
    contents: any[];
    viewMode?: ViewMode;
    onDelete?: (id: string) => void;
}

export default function ContentGrid({ limit, contents, viewMode="grid", onDelete }: ContentGridProps) {
    const displayedContents = limit ? contents.slice(0, limit) : contents;

  return (
    <div
      className={
        viewMode === "grid" 
        ? `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6` 
        : `flex flex-col gap-4`}>
      {displayedContents.map((cnt: any) => (
        <ContentCard
          key={cnt._id}
          content={cnt}
          viewMode={viewMode}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}