'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, Wand2 } from 'lucide-react'
import { useClientStore } from './store/useClientStore'

type ProfileDraft = {
  name: string
  title: string
  tagline: string
  location: string
  email: string
  phone: string
  facebookUrl: string
  heroImagePath: string
}

const STORAGE_KEY = 'profileDraft'

const defaultDraft: ProfileDraft = {
  name: 'Julianne Tristan Dequina',
  title: 'Full Stack Web Developer & Creative Designer',
  tagline:
    'Turning ideas into modern digital experiences that grow brands, attract customers, and create impact.',
  location: 'Veruela, Agusan del Sur',
  email: 'sallydequina4@gmail.com',
  phone: '09262944465',
  facebookUrl: 'https://facebook.com',
  heroImagePath: '/photo_2025-10-09_14-17-09.jpg',
}

export default function ProfileEditor({ onDone }: { onDone: () => void }) {
  const { profile, setProfile } = useClientStore()
  const [draft, setDraft] = useState<ProfileDraft>(defaultDraft)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    // Merge current store -> draft
    setDraft({
      ...defaultDraft,
      ...profile,
    })
    setHydrated(true)
  }, [profile])

  const hasChanges = useMemo(() => {
    return JSON.stringify(draft) !== JSON.stringify(profile)
  }, [draft, profile])

  const save = () => {
    setProfile(draft)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {}
    onDone()
  }

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl glass gradient-border"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl glass">
              <Wand2 className="w-5 h-5 text-primary-500" />
            </div>
            <div>
              <h2 className="text-white font-bold text-xl">Edit profile</h2>
              <p className="text-gray-400 text-sm mt-1">Changes update your website preview.</p>
            </div>
          </div>

          <div className="mt-6">
            <label className="block">
              <div className="text-gray-400 text-sm mb-2">Hero image path</div>
              <div className="relative">
                <input
                  value={draft.heroImagePath}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, heroImagePath: e.target.value }))
                  }
                  className="input-field pr-12"
                  placeholder="/your-image.jpg"
                />
                <Camera className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-gray-400 text-xs mt-2">
                For now, enter the public path (e.g., /photo_....jpg).
              </p>
            </label>

            <div className="mt-6 rounded-3xl glass p-4">
              <p className="text-gray-400 text-sm">Preview</p>
              <div className="mt-3 relative w-full h-64 overflow-hidden rounded-2xl">
                <img
                  src={draft.heroImagePath}
                  alt="Preview"
                  className="object-cover w-full h-full"
                />
              </div>
              <p className="text-white font-semibold mt-4">{draft.name}</p>
              <p className="text-gray-400 text-sm">{draft.title}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="lg:col-span-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-6 rounded-3xl glass"
        >
          <div className="space-y-4">
            <Field label="Name">
              <input
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                className="input-field"
              />
            </Field>

            <Field label="Title">
              <input
                value={draft.title}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, title: e.target.value }))
                }
                className="input-field"
              />
            </Field>

            <Field label="Tagline">
              <textarea
                value={draft.tagline}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, tagline: e.target.value }))
                }
                className="input-field resize-none"
                rows={3}
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Location">
                <input
                  value={draft.location}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, location: e.target.value }))
                  }
                  className="input-field"
                />
              </Field>
              <Field label="Phone">
                <input
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, phone: e.target.value }))
                  }
                  className="input-field"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email">
                <input
                  value={draft.email}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, email: e.target.value }))
                  }
                  className="input-field"
                />
              </Field>
              <Field label="Facebook URL">
                <input
                  value={draft.facebookUrl}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, facebookUrl: e.target.value }))
                  }
                  className="input-field"
                />
              </Field>
            </div>

            <button
              disabled={!hydrated || !hasChanges}
              onClick={save}
              className="btn-primary w-full inline-flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              <span>Save & apply</span>
            </button>

            <p className="text-gray-400 text-xs">
              This prototype stores profile data locally in your browser.
              Next step for production would be database + server-side auth.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Field({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <label className="block">
      <div className="text-gray-400 text-sm mb-2">{label}</div>
      {children}
    </label>
  )
}

