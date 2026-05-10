import { useState } from 'react';
import { useContent } from '../../hooks/useContent';

const contentTypes = ['image', 'pdf', 'link', 'text', 'video'];

export default function UploadContent() {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('image');
    const [link, setLink] = useState('');
    const [tags, setTags] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const { uploadMutation } = useContent();

    const handleSubmit = async(event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);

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
            setSuccess('Content uploaded successfully!');
            setTitle('');
            setLink('');
            setTags('');
            setFile(null);

        } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || 'Upload failed');
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    return (
        <section className="rounded-xl border border-slate-200 p-6 shadow-sm bg-white">
            <h2 className="text-xl font-semibold mb-4">Upload Content</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title *</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded border px-3 py-2"
                        placeholder="Enter content title"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full rounded border px-3 py-2"
                    >
                        {contentTypes.map((contentType) => (
                            <option key={contentType} value={contentType}>
                                {contentType.charAt(0).toUpperCase() + contentType.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Link (optional)</label>
                    <input
                        type="url"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        className="w-full rounded border px-3 py-2"
                        placeholder="https://example.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="w-full rounded border px-3 py-2"
                        placeholder="tag1, tag2, tag3"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">File (optional)</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="w-full rounded border px-3 py-2"
                        accept="image/*,application/pdf,video/*,audio/*"
                    />
                    {file && (
                        <p className="text-sm text-slate-600 mt-1">Selected: {file.name}</p>
                    )}
                </div>

                {error && (
                    <div className="text-red-600 text-sm">{error}</div>
                )}

                {success && (
                    <div className="text-green-600 text-sm">{success}</div>
                )}

                <button
                    type="submit"
                    disabled={uploadMutation.isPending}
                    className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {uploadMutation.isPending ? 'Uploading...' : 'Upload Content'}
                </button>
            </form>
        </section>
    );
}
            