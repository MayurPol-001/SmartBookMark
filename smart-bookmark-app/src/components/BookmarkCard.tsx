'use client'

import styles from '@/styles/Glass.module.css'
import { deleteBookmark } from '@/actions/bookmarks'
import { useState } from 'react'

export type Bookmark = {
    id: string
    title: string
    url: string
    description?: string
    category: string
    favicon_url?: string
}

export default function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (confirm('Are you sure you want to delete this bookmark?')) {
            setIsDeleting(true)
            try {
                await deleteBookmark(bookmark.id)
            } catch (error) {
                setIsDeleting(false)
                alert('Failed to delete')
            }
        }
    }

    return (
        <a href={bookmark.url} target="_blank" rel="noreferrer" className={styles.glassCard} style={{ padding: '24px', textDecoration: 'none', position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Heart Icon (Visual only for now) */}
            <div style={{ position: 'absolute', top: '20px', right: '20px', color: '#ecc94b' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity="0.8">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                <div style={{
                    width: '48px', height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(0,0,0,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                    {bookmark.favicon_url ? (
                        <img src={bookmark.favicon_url} alt="" width={32} height={32} />
                    ) : (
                        <span style={{ fontSize: '1.5rem' }}>🔗</span>
                    )}
                </div>
                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0, color: '#1a202c', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                        {bookmark.title}
                    </h3>
                    <span style={{ fontSize: '0.8rem', color: '#718096' }}>{new URL(bookmark.url).hostname}</span>
                </div>
            </div>

            <p style={{ color: '#4a5568', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6, flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {bookmark.description || "No description provided."}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        onClick={handleDelete}
                        disabled={isDeleting}
                        style={{
                            background: 'rgba(0,0,0,0.05)',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            color: '#718096',
                            padding: '6px 12px',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            display: 'flex', alignItems: 'center', gap: '4px'
                        }}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                    {/* Placeholder "Summarize" button from design */}
                    <span style={{
                        background: 'rgba(0,0,0,0.05)',
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        color: '#4a5568',
                        fontWeight: 500,
                        display: 'flex', alignItems: 'center', gap: '6px'
                    }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                        Summarize
                    </span>
                </div>

                <span style={{
                    background: 'rgba(66, 153, 225, 0.1)',
                    color: '#3182ce',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                }}>
                    {bookmark.category}
                </span>
            </div>
        </a>
    )
}
