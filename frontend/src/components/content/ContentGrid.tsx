import ContentCard from "./ContentCard";

type ContentGridProps = {
    contents: any[];
    onDelete?: (id: string) => void;
}

export default function ContentGrid({ contents, onDelete }: ContentGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {contents.map((cnt: any) => (
        <ContentCard
          key={cnt.id}
          content={cnt}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}