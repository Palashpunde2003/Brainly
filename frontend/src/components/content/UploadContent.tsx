import { useState } from 'react';
import { uploadContentApi } from '../../api/content';
import { useQueryClient } from '@tanstack/react-query';

const contentTypes = ['image', 'pdf', 'link', 'text', 'video'];

export default function UplaodContent() {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('image');
    const [link, setLink] = useState('');
    const [tags, setTags] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const queryClient = useQueryClient();

    const handleSubmit = async(event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);

        if(!title.trimEnd()) {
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

            parsedTags.forEach((tag) => formData.append('tag', tag));

            if(file) {
                formData.append('uploaded_file', file);
            }

            await uploadContentApi(formData);
            setTitle('');
            setLink('');
            setTags('');
            setFile(null);
            setSuccess('Content uploaded Succesfully');
            queryClient.invalidateQueries({ queryKey: ['content'] });

        } catch(uploadError: any) {
            setError(uploadError?.response?.data?.message ||
                uploadError?.message || 'Upload failed'
            );
        }
    };

    return (
        <section className="rounded-xl border border-slate-200 p-6 shadow-sm bg-white">
            <h2 className='text-xl font-semibold mb-4'>
                Upload Content
            </h2>

            <form onSubmit={handleSubmit}
                className='space-y-4'>
                <div>
                    <label className='block text-sm font-medium mb-1'>Title</label>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                        placeholder='Enter a title'
                    />
                </div>
                <div>
                    <label className='block text-sm font-medium mb-1'>Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                    >
                        {contentTypes.map((contentType) => (
                            <option
                                key={contentType}
                                value={contentType}
                            >
                                {contentTypes}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className='block text-sm font-medium mb-1'>Link (Optional)</label>
                    <input
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                        placeholder='https://example.com'
                    />
                </div>
                <div>
                    <label className='block text-sm font-medium mb-1'>Tags (comma seperated)</label>
                    <input
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className='w-full rounded border px-3 py-2'
                        placeholder='maths, physics, notes'
                    />
                </div>
                <div>
                    <label className='block text-sm font-medium mb-1'>File (Optional)</label>
                    <input
                        type='file'
                        accept='*/*'
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        className='w-full'
                    />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}
                {success && <p className="text-sm text-green-600">{success}</p>}

                <button
                    type='submit'
                    className='rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700'
                >
                    Upload
                </button>

            </form>
        </section>
    )
}