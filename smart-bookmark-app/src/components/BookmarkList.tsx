'use client'

import { createClient } from '@/utils/supabase/client'
import { useEffect, useState } from 'react'
import BookmarkCard, { Bookmark } from './BookmarkCard'
import { useRouter } from 'next/navigation'
import glass from "@/styles/Glass.module.css";
import AddBookmark from './AddBookmark';

export default function BookmarkList({ initialBookmarks }: { initialBookmarks: Bookmark[] }) {
    const [bookmarks, setBookmarks] = useState(initialBookmarks)
    const [filter, setFilter] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')
    const supabase = createClient()
    const router = useRouter()

    useEffect(() => {
        setBookmarks(initialBookmarks)
    }, [initialBookmarks])

    useEffect(() => {
        const channel = supabase
            .channel('realtime bookmarks')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'bookmarks' }, (payload) => {
                setBookmarks((current) => [payload.new as Bookmark, ...current])
                router.refresh()
            })
            .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'bookmarks' }, (payload) => {
                setBookmarks((current) => current.filter(b => b.id !== payload.old.id))
                router.refresh()
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, router])

    // Filter Logic
    const filteredBookmarks = bookmarks.filter(bookmark => {
        const matchesCategory = filter === 'All' || bookmark.category === filter
        const matchesSearch = bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bookmark.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (bookmark.description && bookmark.description.toLowerCase().includes(searchQuery.toLowerCase()))
        return matchesCategory && matchesSearch
    })

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>

            {/* Header with Search and Add Button */}
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.7 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </div>
                    <input
                        className={glass.input}
                        placeholder="Search your bookmarks..."
                        style={{ paddingLeft: '40px' }}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <AddBookmark />
            </div>

            {/* Category Filters */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['All', 'Tech', 'Study', 'News', 'Design'].map(cat => (
                    <button key={cat}
                        onClick={() => setFilter(cat)}
                        style={{
                            background: filter === cat ? 'rgba(255,255,255,0.2)' : 'transparent',
                            border: '1px solid rgba(255,255,255,0.1)',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            color: '#fff',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            transition: 'background 0.2s'
                        }}>
                        {cat}
                    </button>
                ))}
            </div>

            {/* Bookmarks Grid */}
            {filteredBookmarks.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.6)' }}>
                    <p>No bookmarks found.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', paddingBottom: '20px' }}>
                    {filteredBookmarks.map((bookmark) => (
                        <BookmarkCard key={bookmark.id} bookmark={bookmark} />
                    ))}
                </div>
            )}
        </div>
    )
}
