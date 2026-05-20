import { Image, Video, File, Link2, Music, FileText, Trash2 } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

import TagChip from "./TagChip";
import ContentPreview from "./ContentPreview";
import type { Preview } from "../../types/content";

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
        preview?: Preview;
    };
    viewMode?: "grid" | "row";
    onDelete?: (id: string) => void;
}

export default function ContentCard({content, viewMode="grid", onDelete}: ContentCardProps) {
    const navigate = useNavigate();

    const handleViewContent = () => {
        navigate({ to: `/dashboard/content/${content._id}` });
    };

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
        <div
            onClick={viewMode === "grid" ? handleViewContent : undefined}
            className={`
                group relative overflow-hidden
                rounded-3xl
                border border-neutral-800/80
                bg-neutral-950
                shadow-[0_8px_30px_rgb(0,0,0,0.45)]
                transition-all duration-300
                hover:border-neutral-700
                hover:shadow-[0_20px_60px_rgb(0,0,0,0.6)]
                ${viewMode === "grid" ? "cursor-pointer" : ""}

                ${
                    viewMode === "row"
                        ? "flex flex-row items-stretch min-h-[220px]"
                        : "flex flex-col hover:-translate-y-1.5"
                }
            `}
            >
            {/* PREVIEW SECTION */}
            <div className={`relative overflow-hidden
                ${
                    viewMode === "row"
                        ? "w-[320px] min-w-[320px] border-r border-neutral-800/80"
                        : "w-full" 
                }
            `}>
                
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-transparent to-black/40 pointer-events-none" />

                <ContentPreview
                    type={content.type}
                    filePath={content.filePath}
                    link={content.link}
                    preview={content.preview}
                />

                <div
                    className="
                        absolute top-4 left-4 z-20
                        flex items-center gap-1.5
                        rounded-full
                        border border-white/10
                        bg-black/60 backdrop-blur-md
                        px-3 py-1.5
                        text-[11px] font-medium tracking-wide
                        text-neutral-100
                    "
                >
                    {typeConfig[content.type].icon}
                    {typeConfig[content.type].label}
                </div>

                <div
                    className="
                        absolute top-4 right-4 z-20
                        flex items-center gap-2
                        opacity-0 translate-y-2
                        transition-all duration-200
                        group-hover:opacity-100
                        group-hover:translate-y-0
                    "
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete?.(content._id);
                        }}
                        aria-label="Delete content"
                        className="
                            rounded-full
                            border border-white/10
                            bg-black/60 backdrop-blur-md
                            p-2.5
                            text-neutral-300
                            transition
                            hover:bg-red-500/20
                            hover:text-red-300
                        "
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className={`
                    relative flex flex-col flex-1
                    bg-gradient-to-b
                    from-neutral-900
                    to-black
                    ${
                        viewMode === "row"
                        ? "justify-between px-6 py-5"
                        : "border-t border-neutral-800/80 px-5 py-5"
                    }
                `}
            >
                {viewMode === "grid" && (
                    <div className="absolute top-0 left-0 h-px w-full bg-white/5" />
                )}

                <h2
                    className={`
                        text-white
                        font-semibold     
                        tracking-tight
                        ${
                            viewMode === "row"
                            ? "text-xl line-clamp-2"
                            : "text-[17px] line-clamp-2 leading-snug"
                        }
                    `}
                >
                    {content.title}
                </h2>
                
                {viewMode === "row" && (
                    <p className="mt-3 text-sm text-neutral-400 line-clamp-3">
                    {content.type.toUpperCase()} content saved in your knowledge
                    base for quick access and organization.
                    </p>
                )}

                {/* TAGS */}
                <div
                    className={`
                    flex flex-wrap gap-2
                    ${viewMode === "row" ? "mt-5" : "mt-4"}
                    `}
                >
                    {content.tags.map((tag: any) => (
                        <TagChip
                            key={tag._id}
                            label={tag.title}
                        />
                    ))}
                </div>
                
                {viewMode === "row" && (
                <div className="mt-6 flex items-center justify-between border-t border-neutral-800 pt-4">
                    <div className="flex items-center gap-3 text-sm text-neutral-500">
                        <span>{content.tags.length} tags</span>
                        <span>•</span>
                        <span>{typeConfig[content.type].label}</span>
                    </div>

                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            handleViewContent();
                        }}
                        className="
                        rounded-xl
                        border border-neutral-700
                        bg-neutral-900
                        px-4 py-2
                        text-sm font-medium
                        text-neutral-200
                        transition
                        hover:border-neutral-500
                        hover:bg-neutral-800
                    "
                    >
                    Open
                    </button>
                </div>
                )}
            </div>
        </div>
    );
}