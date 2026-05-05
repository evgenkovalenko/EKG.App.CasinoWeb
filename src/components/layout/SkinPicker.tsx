import { Check } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { useTheme } from '../../contexts/ThemeContext'
import { skins } from '../../data/skins'

interface Props {
  open: boolean
  onClose: () => void
}

export function SkinPicker({ open, onClose }: Props) {
  const { skinId, setSkin } = useTheme()

  return (
    <Modal open={open} onClose={onClose} title="Choose Theme">
      <div className="grid grid-cols-1 gap-3">
        {skins.map(skin => (
          <button
            key={skin.id}
            onClick={() => { setSkin(skin.id); onClose() }}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
              skinId === skin.id
                ? 'border-skin-primary bg-skin-surface shadow-glow'
                : 'border-skin-border bg-skin-surface hover:border-skin-primary/60'
            }`}
          >
            {/* Color swatches */}
            <div className="flex gap-1.5 shrink-0">
              {skin.preview.map((color, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border border-white/10"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span className="text-skin-text font-semibold flex-1 text-left">{skin.name}</span>
            {skinId === skin.id && (
              <Check size={18} className="text-skin-primary shrink-0" />
            )}
          </button>
        ))}
      </div>
    </Modal>
  )
}
