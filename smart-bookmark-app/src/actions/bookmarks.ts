'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addBookmark(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error('User not authenticated')
    }

    const title = formData.get('title') as string
    const url = formData.get('url') as string
    const description = formData.get('description') as string
    const category = formData.get('category') as string || 'All'

    // Simple favicon extraction (can be improved with a real service)
    const faviconUrl = `https://www.google.com/s2/favicons?sz=64&domain_url=${url}`

    const { error } = await supabase.from('bookmarks').insert({
        user_id: user.id,
        title,
        url,
        description,
        category,
        favicon_url: faviconUrl,
    })

    if (error) {
        console.error('SERVER ACTION ERROR:', error)
        try {
            console.error('Error details:', JSON.stringify(error, null, 2))
        } catch (e) {
            console.error('Could not stringify error')
        }
        throw new Error(`Failed to add bookmark: ${error.message || 'Unknown error'}`)
    }

    revalidatePath('/')
}

export async function deleteBookmark(id: string) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error('User not authenticated')
    }

    const { error } = await supabase.from('bookmarks').delete().match({ id, user_id: user.id })

    if (error) {
        console.error('Error deleting bookmark:', error)
        throw new Error('Failed to delete bookmark')
    }

    revalidatePath('/')
}
