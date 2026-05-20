import { createFileRoute } from '@tanstack/react-router'
import { useContentById } from '../../../hooks/useContentById';
import ContentPreview from '../../../components/content/ContentPreview';
import TagChip from '../../../components/content/TagChip';
import { ArrowLeft, Copy, Download, Trash2 } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

export const Route = createFileRoute('/dashboard/content/$contentId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { contentId } = Route.useParams();
  const navigate = useNavigate();
  const { data: content, isLoading, error } = useContentById(contentId);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-neutral-400">Loading content...</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-400 mb-4">Failed to load content</p>
          <button
            onClick={() => navigate({ to: '/dashboard/content' })}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-white"
          >
            Back to Content
          </button>
        </div>
      </div>
    );
  }

  const handleCopyLink = async () => {
    if (content.link) {
      await navigator.clipboard.writeText(content.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const typeConfig: Record<string, { label: string; color: string }> = {
    image: { label: 'IMAGE', color: 'bg-blue-500/20 text-blue-200' },
    video: { label: 'VIDEO', color: 'bg-red-500/20 text-red-200' },
    pdf: { label: 'PDF', color: 'bg-purple-500/20 text-purple-200' },
    link: { label: 'LINK', color: 'bg-green-500/20 text-green-200' },
    audio: { label: 'AUDIO', color: 'bg-yellow-500/20 text-yellow-200' },
    text: { label: 'TEXT', color: 'bg-gray-500/20 text-gray-200' },
  };

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate({ to: '/dashboard/content' })}
          className="p-2 hover:bg-neutral-800 rounded-lg transition text-neutral-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-white">Content Details</h1>
      </div>

      {/* Main Content Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview Section */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl overflow-hidden border border-neutral-800/80 bg-neutral-950 shadow-lg">
            <div className="relative h-96 sm:h-[500px] bg-black">
              <ContentPreview
                type={content.type}
                filePath={content.filePath}
                link={content.link}
                preview={content.preview}
              />
            </div>

            {/* Content Info */}
            <div className="p-8 space-y-6">
              {/* Type Badge */}
              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    typeConfig[content.type]?.color || 'bg-gray-500/20 text-gray-200'
                  }`}
                >
                  {typeConfig[content.type]?.label || content.type.toUpperCase()}
                </span>
              </div>

              {/* Title */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{content.title}</h2>
              </div>

              {/* Tags */}
              {content.tags && content.tags.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-neutral-400 mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {content.tags.map((tag: any) => (
                      <TagChip key={tag._id} label={tag.title} />
                    ))}
                  </div>
                </div>
              )}

              {/* Link Section */}
              {content.link && (
                <div className="pt-4 border-t border-neutral-800">
                  <h3 className="text-sm font-semibold text-neutral-400 mb-3">Source Link</h3>
                  <div className="flex items-center gap-2 bg-neutral-900 rounded-lg p-3 group">
                    <a
                      href={content.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-blue-400 hover:text-blue-300 break-all text-sm truncate"
                    >
                      {content.link}
                    </a>
                    <button
                      onClick={handleCopyLink}
                      className="p-2 hover:bg-neutral-800 rounded transition text-neutral-400 hover:text-white flex-shrink-0"
                      title="Copy link"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  {copied && <p className="text-sm text-green-400 mt-2">Copied!</p>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Metadata Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-neutral-800/80 bg-neutral-950 p-6 space-y-6 h-fit sticky top-6">
            {/* Statistics */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Information</h3>

              <div className="space-y-3">
                <div className="bg-neutral-900 rounded-lg p-4">
                  <p className="text-xs text-neutral-500 mb-1">Type</p>
                  <p className="text-white font-medium">
                    {typeConfig[content.type]?.label || content.type.toUpperCase()}
                  </p>
                </div>

                <div className="bg-neutral-900 rounded-lg p-4">
                  <p className="text-xs text-neutral-500 mb-1">Tags Count</p>
                  <p className="text-white font-medium">{content.tags?.length || 0} tags</p>
                </div>

                <div className="bg-neutral-900 rounded-lg p-4">
                  <p className="text-xs text-neutral-500 mb-1">Created</p>
                  <p className="text-white font-medium">
                    {new Date(content.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 border-t border-neutral-800 pt-6">
              {content.link && (
                <a
                  href={content.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-white transition"
                >
                  <Download className="w-4 h-4" />
                  Visit Source
                </a>
              )}

              <button className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-300 transition">
                <Trash2 className="w-4 h-4" />
                Delete Content
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
