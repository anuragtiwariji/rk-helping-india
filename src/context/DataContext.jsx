import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { videos as seedVideos } from '../data/videos'
import { albums as seedAlbums } from '../data/albums'
import { demoUsers as seedUsers } from '../data/users'
import { payments as seedPayments } from '../data/payments'
import { plans as seedPlans } from '../data/plans'
import { chatThreads as seedThreads } from '../data/chats'
import { defaultSettings, defaultSeo } from '../data/site'

const DataContext = createContext(null)

let idCounter = 1000
const nextId = (prefix) => `${prefix}${++idCounter}`

export function DataProvider({ children }) {
  const [videos, setVideos] = useState(seedVideos)
  const [albums, setAlbums] = useState(seedAlbums)
  const [users, setUsers] = useState(seedUsers)
  const [payments] = useState(seedPayments)
  const [plans, setPlans] = useState(seedPlans)
  const [threads, setThreads] = useState(seedThreads)
  const [settings, setSettings] = useState(defaultSettings)
  const [seo, setSeo] = useState(defaultSeo)
  const [savedVideoIds, setSavedVideoIds] = useState([])
  const [watchHistory, setWatchHistory] = useState([])

  /* ---------- Videos ---------- */
  const addVideo = useCallback((data) => {
    const video = {
      id: nextId('v'),
      title: data.title || 'Untitled video',
      description: data.description || '',
      category: data.category || 'Motivation',
      duration: data.duration || '00:00',
      views: 0,
      likes: 0,
      date: new Date().toISOString().slice(0, 10),
      featured: Boolean(data.featured),
      isPremium: Boolean(data.isPremium),
      thumb: data.thumb || 'thumb-a',
      premiumLabel: data.isPremium ? 'Premium' : 'Free',
      thumbnail: '/images/video-new.jpg',
    }
    setVideos((prev) => [video, ...prev])
    return video
  }, [])

  const updateVideo = useCallback((id, patch) => {
    setVideos((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              ...patch,
              premiumLabel:
                patch.isPremium !== undefined ? (patch.isPremium ? 'Premium' : 'Free') : v.premiumLabel,
            }
          : v
      )
    )
  }, [])

  const deleteVideo = useCallback((id) => {
    setVideos((prev) => prev.filter((v) => v.id !== id))
  }, [])

  /* ---------- Gallery ---------- */
  const addAlbum = useCallback((data) => {
    const album = {
      id: nextId('al'),
      title: data.title || 'Untitled album',
      description: data.description || '',
      count: 0,
      cover: data.cover || 'thumb-a',
      images: [],
    }
    setAlbums((prev) => [album, ...prev])
    return album
  }, [])

  const deleteAlbum = useCallback((id) => {
    setAlbums((prev) => prev.filter((a) => a.id !== id))
  }, [])

  /* ---------- Users ---------- */
  const set_userStatus = useCallback((id, status) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)))
  }, [])

  const deleteUser = useCallback((id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }, [])

  /* ---------- Plans ---------- */
  const updatePlan = useCallback((id, patch) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }, [])

  /* ---------- Chat ---------- */
  const sendMessage = useCallback((threadId, text) => {
    if (!text.trim()) return
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              preview: text,
              unread: 0,
              messages: [
                ...t.messages,
                {
                  id: nextId('m'),
                  from: 'me',
                  text,
                  time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                },
              ],
            }
          : t
      )
    )
  }, [])

  const markThreadRead = useCallback((threadId) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, unread: 0 } : t)))
  }, [])

  /* ---------- Settings / SEO ---------- */
  const updateSettings = useCallback((patch) => setSettings((prev) => ({ ...prev, ...patch })), [])
  const updateSeo = useCallback((patch) => setSeo((prev) => ({ ...prev, ...patch })), [])

  /* ---------- Saved videos / history (user panel demo) ---------- */
  const toggleSaved = useCallback((videoId) => {
    setSavedVideoIds((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [videoId, ...prev]
    )
  }, [])

  const isSaved = useCallback((videoId) => savedVideoIds.includes(videoId), [savedVideoIds])

  const markWatched = useCallback((videoId) => {
    setWatchHistory((prev) => {
      const rest = prev.filter((h) => h.videoId !== videoId)
      return [{ videoId, watchedAt: new Date().toISOString() }, ...rest]
    })
  }, [])

  const value = useMemo(
    () => ({
      videos,
      albums,
      users,
      payments,
      plans,
      threads,
      settings,
      seo,
      savedVideoIds,
      watchHistory,
      addVideo,
      updateVideo,
      deleteVideo,
      addAlbum,
      deleteAlbum,
      setUserStatus: set_userStatus,
      deleteUser,
      updatePlan,
      sendMessage,
      markThreadRead,
      updateSettings,
      updateSeo,
      toggleSaved,
      isSaved,
      markWatched,
    }),
    [
      videos,
      albums,
      users,
      payments,
      plans,
      threads,
      settings,
      seo,
      savedVideoIds,
      watchHistory,
      addVideo,
      updateVideo,
      deleteVideo,
      addAlbum,
      deleteAlbum,
      set_userStatus,
      deleteUser,
      updatePlan,
      sendMessage,
      markThreadRead,
      updateSettings,
      updateSeo,
      toggleSaved,
      isSaved,
      markWatched,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}

export default DataContext
