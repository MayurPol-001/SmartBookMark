import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import styles from "./page.module.css";
import glass from "@/styles/Glass.module.css";
import BookmarkList from "@/components/BookmarkList";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: bookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <main className={styles.main}>
      {/* Floating Window Container */}
      <div className={`${glass.glassHighContrast} ${styles.container}`}>

        {/* LEFT SIDEBAR */}
        <div className={glass.sidebar} style={{ padding: '30px 20px', width: '250px', flexShrink: 0 }}>
          <div style={{ marginBottom: '40px', paddingLeft: '10px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ background: '#6366f1', padding: '6px', borderRadius: '8px' }}>🔖</span>
              SmartBM
            </h2>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className={`${glass.navItem} ${glass.navItemActive}`}>All Bookmarks</div>
            <div className={glass.navItem}>Reading List</div>
            <div className={glass.navItem}>Collections</div>
            <div className={glass.navItem}>Shared</div>
          </nav>

          <div style={{ marginTop: 'auto' }}>
            <div className={glass.navItem} style={{ color: 'rgba(255,255,255,0.7)' }}>Settings</div>
            <div className={glass.navItem} style={{ color: 'rgba(255,255,255,0.7)' }}>Logout</div>
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }} className={glass.scrollable}>
          <BookmarkList initialBookmarks={bookmarks || []} />
        </div>

        {/* RIGHT PANEL - INSIGHTS */}
        <div style={{ width: '300px', borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '30px 20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '50%' }}></div>
            <div style={{ overflow: 'hidden' }}>
              <h4 style={{ margin: 0, color: '#fff', fontSize: '0.95rem' }}>Workspace</h4>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</p>
            </div>
          </div>

          {/* AI Insights Card (Static Match) */}
          <div className={glass.glassCard} style={{ background: 'rgba(255,255,255,0.9)', padding: '20px', border: 'none' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 0 12px 0', fontSize: '1rem' }}>
              <span>🤖</span> Insights
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#4a5568', lineHeight: 1.5 }}>
              Hello! How can I help manage your bookmarks today?
            </p>
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['Organize my bookmarks', 'Trending in Tech', 'Suggest resources'].map(item => (
                <div key={item} style={{
                  padding: '8px 12px',
                  background: 'rgba(0,0,0,0.03)',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  color: '#2d3748',
                  cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  {item}
                  <span style={{ opacity: 0.5 }}>›</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '16px', fontSize: '0.9rem' }}>Recent Activity</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', flexShrink: 0 }}></div>
                <div>
                  <p style={{ margin: 0, color: '#fff', fontSize: '0.85rem' }}>Added <b>Github Repo</b></p>
                  <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>2 mins ago • Tech</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', flexShrink: 0 }}></div>
                <div>
                  <p style={{ margin: 0, color: '#fff', fontSize: '0.85rem' }}>Read <b>AI Trends</b></p>
                  <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>1 hour ago • News</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
