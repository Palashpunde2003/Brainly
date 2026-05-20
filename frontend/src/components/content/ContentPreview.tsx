import {
    Image,
    Video,
    File,
    Link2,
    Music,
    FileText,
    PlayCircle,
    Globe,
    AlertCircle,
    Bird,
} from "lucide-react";

import { usePreview } from "../../hooks/usePreview";
import PdfPreviewComponent from "./PdfPreviewComponent";
import type { Preview } from "../../types/content";
import { Tweet } from "react-tweet";

type ContentPreviewProps = {
    type: "image" | "pdf" | "link" | "audio" | "text" | "video";
    filePath?: string;
    link?: string;
    preview?: Preview;
};

const PREVIEW_CLASS =
    "aspect-[16/10] overflow-hidden rounded-t-3xl bg-neutral-950";

const imageHoverClass =
    "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105";

const overlayClass =
    "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent";

const YoutubePreviewCard = ({ preview }: { preview: Preview }) => {
    if (preview.type !== "youtube") return null;

    return (
        <div
            className={`group relative ${PREVIEW_CLASS} cursor-pointer`}
        >
            <img
                src={preview.thumbnail}
                alt={preview.title}
                className={imageHoverClass}
            />

            <div className={overlayClass} />
            <div
                className="
                    absolute inset-0 flex items-center justify-center
                    opacity-0 scale-90
                    transition-all duration-300
                    group-hover:opacity-100
                    group-hover:scale-100
                "
            >
                <div
                    className="
                        rounded-full
                        bg-white/10
                        backdrop-blur-md
                        border border-white/10
                        p-4
                    "
                >
                    <PlayCircle className="w-14 h-14 text-white" />
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                <div className="space-y-1">
                    <p className="text-white text-sm font-semibold line-clamp-2">
                        {preview.title}
                    </p>

                    {preview.description && (
                        <p className="text-neutral-300 text-xs line-clamp-2">
                            {preview.description}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

const WebsitePreviewCard = ({ preview }: { preview: Preview }) => {
    if (preview.type !== "website") return null;

    return (
        <div
            className={`
                group relative ${PREVIEW_CLASS}
                border-b border-neutral-800/70
                bg-gradient-to-b from-neutral-950 to-black
            `}
        >
            {preview.image ? (
                <>
                    {/* Website Image */}
                    <div className="relative h-full overflow-hidden">
                        <img
                            src={preview.image}
                            alt={preview.title}
                            className={imageHoverClass}
                        />

                        <div className={overlayClass} />
                    </div>

                    {/* Website Content */}
                    <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
                        <div className="space-y-2">
                            <h3 className="text-white text-sm font-semibold line-clamp-1">
                                {preview.title}
                            </h3>

                            <p className="text-neutral-300 text-xs line-clamp-2">
                                {preview.description}
                            </p>

                            <div className="flex items-center gap-2 pt-1">
                                {preview.logo ? (
                                    <img
                                        src={preview.logo}
                                        alt="logo"
                                        className="
                                            w-5 h-5 rounded-md
                                            border border-white/10
                                            object-cover
                                            bg-white
                                        "
                                    />
                                ) : (
                                    <div
                                        className="
                                            w-5 h-5 rounded-md
                                            bg-neutral-800
                                            flex items-center justify-center
                                        "
                                    >
                                        <Globe className="w-3 h-3 text-neutral-400" />
                                    </div>
                                )}

                                <span className="text-neutral-400 text-xs truncate">
                                    {new URL(preview.url).hostname}
                                </span>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div
                    className="
                        h-full flex flex-col items-center
                        justify-center px-6 text-center
                    "
                >
                    <div
                        className="
                            mb-4 rounded-2xl
                            border border-neutral-800
                            bg-neutral-900
                            p-4
                        "
                    >
                        <Globe className="w-10 h-10 text-neutral-500" />
                    </div>

                    <h3 className="text-white text-sm font-semibold line-clamp-2">
                        {preview.title}
                    </h3>

                    <p className="text-neutral-400 text-xs line-clamp-2 mt-2">
                        {preview.description}
                    </p>
                </div>
            )}
        </div>
    );
};

const TweetPreviewCard = ({ preview }: { preview: Preview }) => {
    if (preview.type !== "tweet") return null;

    return (
        <div
            className="
                relative overflow-hidden
                rounded-t-3xl
                bg-black
                border-b border-neutral-800
            "
        >
            {/* Tweet */}
            <div
                className="
                    max-h-[520px]
                    overflow-y-auto
                    bg-black
                    px-2 py-2
                "
            >
                <Tweet id={preview.tweetId} />
            </div>
        </div>
    );
};

export default function ContentPreview({
    type,
    filePath,
    link,
    preview,
}: ContentPreviewProps) {
    const { data: fetchedPreview, isLoading, error } = usePreview(
        link &&
        (type === "link" || type === "video" || type === "pdf")
            ? link
            : undefined
    );

    const activePreview = preview || fetchedPreview;

    if (type === "image" && filePath) {
        const imageUrl = `http://localhost:3000/${filePath}`;
        return (
            <div className={`group relative ${PREVIEW_CLASS}`}>
                <img
                    src={imageUrl}
                    alt="preview"
                    className={imageHoverClass}
                />

                <div className={overlayClass} />
            </div>
        );
    }

    if (type === "video" && filePath) {
        return (
            <div className={`group relative ${PREVIEW_CLASS}`}>
                <video
                    src={filePath}
                    className={imageHoverClass}
                />

                <div className={overlayClass} />

                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="
                            rounded-full
                            bg-white/10
                            backdrop-blur-md
                            border border-white/10
                            p-4
                        "
                    >
                        <PlayCircle className="w-14 h-14 text-white" />
                    </div>
                </div>
            </div>
        );
    }

    if (type === "pdf" && filePath) {
        const pdfUrl = `http://localhost:3000/${filePath}`;

        return (
            <div className="overflow-hidden rounded-t-3xl">
                <PdfPreviewComponent filePath={pdfUrl} />
            </div>
        );
    }

    if (activePreview) {
        return (
            <>
                {activePreview.type === "youtube" && (
                    <YoutubePreviewCard preview={activePreview} />
                )}

                {activePreview.type === "website" && (
                    <WebsitePreviewCard preview={activePreview} />
                )}

                {activePreview.type === "tweet" && (
                    <TweetPreviewCard preview={activePreview} />
                )}
            </>
        );
    }

    if (isLoading) {
        return (
            <div
                className={`
                    ${PREVIEW_CLASS}
                    flex items-center justify-center
                    border-b border-neutral-800
                    bg-gradient-to-br
                    from-neutral-950 to-black
                `}
            >
                <div className="animate-pulse">
                    <div
                        className="
                            w-14 h-14 rounded-2xl
                            bg-neutral-800
                        "
                    />
                </div>
            </div>
        );
    }

    if (error || (link && type === "link")) {
        return (
            <div
                className={`
                    ${PREVIEW_CLASS}
                    flex flex-col items-center justify-center
                    gap-4 px-6 text-center
                    border-b border-neutral-800
                    bg-gradient-to-br
                    from-neutral-950 to-black
                `}
            >
                {error ? (
                    <>
                        <div
                            className="
                                rounded-2xl
                                border border-neutral-800
                                bg-neutral-900
                                p-4
                            "
                        >
                            <AlertCircle className="w-10 h-10 text-neutral-500" />
                        </div>

                        <p className="text-neutral-400 text-sm">
                            Preview not available
                        </p>
                    </>
                ) : (
                    <>
                        <div
                            className="
                                rounded-2xl
                                border border-neutral-800
                                bg-neutral-900
                                p-4
                            "
                        >
                            <Link2 className="w-10 h-10 text-neutral-500" />
                        </div>

                        <p className="text-neutral-400 text-sm line-clamp-2">
                            {link}
                        </p>
                    </>
                )}
            </div>
        );
    }

    const iconConfig: Record<string, React.ReactNode> = {
        image: <Image className="w-14 h-14 text-neutral-500" />,
        video: <Video className="w-14 h-14 text-neutral-500" />,
        pdf: <File className="w-14 h-14 text-neutral-500" />,
        link: <Link2 className="w-14 h-14 text-neutral-500" />,
        audio: <Music className="w-14 h-14 text-neutral-500" />,
        text: <FileText className="w-14 h-14 text-neutral-500" />,
    };

    return (
        <div
            className={`
                ${PREVIEW_CLASS}
                flex items-center justify-center
                border-b border-neutral-800
                bg-gradient-to-br
                from-neutral-950 to-black
            `}
        >
            <div
                className="
                    rounded-3xl
                    border border-neutral-800
                    bg-neutral-900/60
                    p-5
                    backdrop-blur-sm
                "
            >
                {iconConfig[type]}
            </div>
        </div>
    );
}