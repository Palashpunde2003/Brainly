import { Image, Video, File, Link2, Music, FileText, PlayCircle } from "lucide-react";

type ContentPreviewProps = {
  type: "image" | "pdf" | "link" | "audio" | "text" | "video";
  filePath?: string;
  link?: string;
};

export default function ContentPreview({ type, filePath, link}: ContentPreviewProps) {

    if (type === "image" && filePath) {
        return (
        <div className="h-52 bg-black overflow-hidden">
            <img
            src={filePath}
            alt="preview"
            className="w-full h-full object-cover"
            />
        </div>
        );
    }

    if (type === "video" && filePath) {
        return (
        <div className="relative h-52 bg-neutral-950 flex items-center justify-center">

            <video
            src={filePath}
            className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <PlayCircle className="w-14 h-14 text-white" />
            </div>
        </div>
        );
    }

    if (type === "link" && link) {
        return (
        <div className="h-52 bg-neutral-950 flex flex-col items-center justify-center gap-3 border-b border-neutral-800">

            <Link2 className="w-16 h-16 text-neutral-500" />

            <p className="text-neutral-400 text-sm px-4 text-center line-clamp-2">
                {link}
            </p>
        </div>
        );
    }


    const iconConfig = {
        image: <Image className="w-16 h-16 text-neutral-500" />,
        video: <Video className="w-16 h-16 text-neutral-500" />,
        pdf: <File className="w-16 h-16 text-neutral-500" />,
        link: <Link2 className="w-16 h-16 text-neutral-500" />,
        audio: <Music className="w-16 h-16 text-neutral-500" />,
        text: <FileText className="w-16 h-16 text-neutral-500" />,
    };

    return (
    <div className="h-52 bg-neutral-950 border-b border-neutral-800 flex items-center justify-center">
        {iconConfig[type]}
    </div>
    );
};