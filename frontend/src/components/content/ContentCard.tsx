import { Image, Video, File, Link2, Music, FileText, MoreHorizontal,Trash2 } from "lucide-react";

import TagChip from "./TagChip";
import ContentPreview from "./ContentPreview";

type ContentCardProps = {
    content: {
        _id: string;
        title: string;
        type: "image" | "pdf" | "link" | "audio" | "text" | "video";
        link?: string;
        filePath?: string;
        tags: {
            _id: string;
            title: string;
        } [];
    };
    onDelete?: (id: string) => void;
}

export default function ContentCard({content, onDelete}: ContentCardProps) {

    const typeConfig = {
        image: {
            label: "IMAGE",
            icon: <Image className="w-3 h-3" />,
        },
        video: {
            label: "VIDEO",
            icon: <Video className="w-3 h-3" />,
        },
        pdf: {
            label: "PDF",
            icon: <File className="w-3 h-3" />,
        },
        link: {
            label: "LINK",
            icon: <Link2 className="w-3 h-3" />,
        },
        audio: {
            label: "AUDIO",
            icon: <Music className="w-3 h-3" /> 
        },
        text: {
            label: "TEXT",
            icon: <FileText className="w-3 h-3" />,
        },
    };

    return (
        <div className="group bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">

            <div className="relative">

                <ContentPreview
                    type={content.type}
                    filePath={content.filePath}
                    link={content.link}
                />

                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-black/70 border border-neutral-700 text-xs text-white flex items-center gap-1">
                    {typeConfig[content.type].icon}
                    {typeConfig[content.type].label}
                </div>
            </div>

            <div className="p-5">
                <h2 className="text-white text-lg font-semibold leading-snug line-clamp-2">
                    {content.title}
                </h2>

                <div className="flex flex-wrap gap-2 mt-4">
                    {content.tags.map((tag: any) => (
                        <TagChip
                            key={tag._id}
                            label={tag.title}
                        />
                    ))}
                </div>
                <div className="flex justify-end mt-5">
                    <button
                        onClick={() => onDelete?.(content._id)}
                        className="text-neutral-500 hover:text-white transition"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}