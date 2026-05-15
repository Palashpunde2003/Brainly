import { useState } from 'react';
import { useContent } from '../../hooks/useContent';
import { useLayout } from '../../hooks/useLayout';
import { X } from 'lucide-react';

const contentTypes = ['image', 'pdf', 'link', 'text', 'video'];

export default function UploadContent() {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('image');
    const [link, setLink] = useState('');
    const [tags, setTags] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { uploadMutation } = useContent();
    const { closeUpload } = useLayout();

    const resetForm = () => {
        setTitle(''); setLink(''); setTags(''); setFile(null); setError(null);
    };

    const handleSubmit = async(event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);

        if(!title.trim()) {
            setError('Title is required');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('title', title.trim());
            formData.append('type', type);

            if(link.trim()){
                formData.append('link', link.trim());
            }

            const parsedTags = tags.split(',')
                                    .map((tag) => tag.trim())
                                    .filter(Boolean);

            parsedTags.forEach((tag) => formData.append('tags', tag));

            if(file) {
                formData.append('uploaded_file', file);
            }

            await uploadMutation.mutateAsync(formData);
            resetForm();
            closeUpload();
            

        } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || 'Upload failed');
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            onClick={closeUpload}
        >
            <div
                className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-semibold">Upload Content</h2>
                    <button
                        onClick={closeUpload}
                        className="rounded-lg p-1 hover:bg-slate-100 transition-colors"
                    >
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Title *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                            placeholder="Enter content title"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Type</label>
                        <select
                            value={type}
                            onChange={e => setType(e.target.value)}
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                        >
                            {contentTypes.map(ct => (
                                <option key={ct} value={ct}>
                                    {ct.charAt(0).toUpperCase() + ct.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Link (optional)</label>
                        <input
                            type="url"
                            value={link}
                            onChange={e => setLink(e.target.value)}
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                            placeholder="https://example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
                        <input
                            type="text"
                            value={tags}
                            onChange={e => setTags(e.target.value)}
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                            placeholder="design, react, ux"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">File (optional)</label>
                        <input
                            type="file"
                            onChange={e => setFile(e.target.files?.[0] ?? null)}
                            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                            accept="image/*,application/pdf,video/*,audio/*"
                        />
                        {file && (
                            <p className="text-xs text-slate-500 mt-1">Selected: {file.name}</p>
                        )}
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div className="flex gap-2 pt-1">
                        <button
                            type="button"
                            onClick={closeUpload}
                            className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={uploadMutation.isPending}
                            className="flex-1 rounded-lg bg-violet-600 px-4 py-2 text-sm text-white hover:bg-violet-700 disabled:opacity-50 transition-colors"
                        >
                            {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
            