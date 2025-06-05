"use client"
import { useState } from 'react';
import { uploadFile } from '@/api/upload';

export const FileUploader = () => {
    const [file, setFile] = useState<File | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const result = await uploadFile(formData);
            setMessage(result);
        } catch (error) {
            console.error(error);
            setMessage('Upload failed.');
        }
    };

    return (
        <div style={{
            maxWidth: 600,
            margin: '40px auto',
            fontFamily: 'Georgia, serif',
            border: '1px solid #ccc',
            borderRadius: 12,
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            backgroundColor: '#fafafa'
        }}>
            <div style={{
                backgroundColor: '#2E5E4E',
                color: 'white',
                padding: '16px 24px',
                fontSize: 20,
                fontWeight: 'bold'
            }}>
                Upload Hotel Information
            </div>

            <div style={{
                padding: 24,
                backgroundColor: '#fff',
                display: 'flex',
                flexDirection: 'column',
                gap: 12
            }}>
                <input
                    type="file"
                    accept=".txt"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    style={{
                        border: '1px solid #ccc',
                        borderRadius: 8,
                        padding: '8px 12px',
                        fontSize: 14
                    }}
                />
                <button
                    onClick={handleUpload}
                    style={{
                        padding: '10px 16px',
                        backgroundColor: '#2E5E4E',
                        color: 'white',
                        border: 'none',
                        borderRadius: 8,
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: 14
                    }}
                >
                    Upload & Store
                </button>
                {message && (
                    <div style={{
                        marginTop: 8,
                        color: '#333',
                        backgroundColor: '#F0F0F0',
                        padding: '10px 14px',
                        borderRadius: 8,
                        fontSize: 14
                    }}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
};
