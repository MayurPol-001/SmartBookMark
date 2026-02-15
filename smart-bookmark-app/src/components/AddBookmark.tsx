'use client'

import { useState } from 'react'
import styles from '@/styles/Glass.module.css'
import { addBookmark } from '@/actions/bookmarks'

export default function AddBookmark() {
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        const formData = new FormData(e.currentTarget)
        try {
            await addBookmark(formData)
            setIsOpen(false)
            e.currentTarget.reset()
        } catch (error) {
            alert('Failed to add bookmark')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <button className={styles.button} onClick={() => setIsOpen(true)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add Bookmark
            </button>

            {isOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000,
                    backdropFilter: 'blur(4px)'
                }}>
                    <div className={styles.glassHighContrast} style={{ padding: '40px', width: '100%', maxWidth: '500px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Add New Bookmark</h2>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input name="title" placeholder="Title" required className={styles.input} />
                            <input name="url" type="url" placeholder="URL (https://...)" required className={styles.input} />
                            <input name="description" placeholder="Description (Optional)" className={styles.input} />

                            <div style={{ display: 'flex', gap: '10px' }}>
                                {['All', 'Tech', 'Study', 'News', 'Design'].map(cat => (
                                    <label key={cat} style={{ cursor: 'pointer', fontSize: '0.9rem' }}>
                                        <input type="radio" name="category" value={cat} defaultChecked={cat === 'All'} style={{ marginRight: '4px' }} />
                                        {cat}
                                    </label>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '10px', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--text-secondary)', background: 'transparent', cursor: 'pointer', color: 'var(--text-primary)' }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className={styles.button} disabled={loading}>
                                    {loading ? 'Adding...' : 'Save Bookmark'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
