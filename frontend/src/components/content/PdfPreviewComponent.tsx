import { useEffect, useState } from "react";
import {
    AlertCircle,
    FileText,
    ExternalLink,
} from "lucide-react";

import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

type PdfPreviewComponentProps = {
    filePath: string;
};

const PREVIEW_CLASS =
    "aspect-[16/10] rounded-t-3xl overflow-hidden";

export default function PdfPreviewComponent({
    filePath,
}: PdfPreviewComponentProps) {

    const [imageUrl, setImageUrl] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {

        const renderPdfPreview = async () => {

            try {

                setIsLoading(true);
                setError(null);

                const pdf =
                    await pdfjsLib.getDocument(filePath).promise;

                const page = await pdf.getPage(1);

                const scale = 2;

                const viewport = page.getViewport({ scale });

                const canvas = document.createElement("canvas");

                const context = canvas.getContext("2d");

                if (!context) {
                    throw new Error("Failed to get canvas context");
                }

                canvas.height = viewport.height;
                canvas.width = viewport.width;

                await page.render({
                    canvasContext: context,
                    canvas,
                    viewport,
                }).promise;

                setImageUrl(canvas.toDataURL("image/png"));

            } catch (err) {

                console.error("Error rendering PDF preview:", err);

                setError("Failed to load PDF preview");

            } finally {

                setIsLoading(false);
            }
        };

        renderPdfPreview();

    }, [filePath]);

    // LOADING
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
                            w-14 h-14
                            rounded-2xl
                            bg-neutral-800
                        "
                    />
                </div>
            </div>
        );
    }

    // ERROR
    if (error) {

        return (
            <div
                className={`
                    ${PREVIEW_CLASS}
                    flex flex-col items-center justify-center
                    gap-4
                    border-b border-neutral-800
                    bg-gradient-to-br
                    from-neutral-950 to-black
                    px-6 text-center
                `}
            >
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
                    {error}
                </p>
            </div>
        );
    }

    // FALLBACK
    if (!imageUrl) {

        return (
            <div
                className={`
                    ${PREVIEW_CLASS}
                    flex flex-col items-center justify-center
                    gap-4
                    border-b border-neutral-800
                    bg-gradient-to-br
                    from-neutral-950 to-black
                `}
            >
                <div
                    className="
                        rounded-2xl
                        border border-neutral-800
                        bg-neutral-900
                        p-5
                    "
                >
                    <FileText className="w-12 h-12 text-neutral-500" />
                </div>

                <p className="text-neutral-400 text-sm">
                    PDF Document
                </p>
            </div>
        );
    }

    // MAIN PDF PREVIEW
    return (
        <div
            className={`
                group relative
                ${PREVIEW_CLASS}
                cursor-pointer
                bg-black
            `}
        >
            <a
                href={filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full w-full"
            >
                {/* PDF IMAGE */}
                <img
                    src={imageUrl}
                    alt="PDF Preview"
                    className="
                        h-full w-full
                        object-cover
                        transition-transform duration-700 ease-out
                        group-hover:scale-105
                    "
                />

                {/* DARK OVERLAY */}
                <div
                    className="
                        absolute inset-0
                        bg-gradient-to-t
                        from-black/80
                        via-black/20
                        to-transparent
                    "
                />

                {/* HOVER OVERLAY */}
                <div
                    className="
                        absolute inset-0
                        flex items-center justify-center
                        opacity-0 scale-95
                        transition-all duration-300
                        group-hover:opacity-100
                        group-hover:scale-100
                    "
                >
                    <div
                        className="
                            rounded-2xl
                            border border-white/10
                            bg-black/40
                            backdrop-blur-md
                            px-5 py-4
                            text-center
                        "
                    >
                        <FileText className="w-10 h-10 text-white mx-auto mb-2" />

                        <p className="text-white text-sm font-medium">
                            Open PDF
                        </p>
                    </div>
                </div>

                {/* BOTTOM CONTENT */}
                <div
                    className="
                        absolute bottom-0 left-0 right-0
                        z-10
                        flex items-center justify-between
                        p-4
                    "
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="
                                rounded-xl
                                border border-white/10
                                bg-black/40
                                backdrop-blur-sm
                                p-2
                            "
                        >
                            <FileText className="w-5 h-5 text-white" />
                        </div>

                        <div>
                            <p className="text-white text-sm font-semibold">
                                PDF Document
                            </p>

                            <p className="text-neutral-300 text-xs">
                                Click to preview
                            </p>
                        </div>
                    </div>

                    <div
                        className="
                            rounded-full
                            border border-white/10
                            bg-black/40
                            backdrop-blur-sm
                            p-2
                        "
                    >
                        <ExternalLink className="w-4 h-4 text-white" />
                    </div>
                </div>
            </a>
        </div>
    );
}