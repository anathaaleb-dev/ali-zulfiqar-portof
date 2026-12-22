import { useEffect, useState } from 'react'
import { settings } from '../data/settings'

export default function useLoader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const minWait = new Promise((resolve) =>
      setTimeout(resolve, settings.loaderDuration)
    )
    const maxWait = new Promise((resolve) =>
      setTimeout(resolve, settings.loaderMaxDuration)
    )
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()

    // Selesai jika: sudah lewat waktu minimum DAN font siap (atau batas maksimum tercapai)
    Promise.all([minWait, Promise.race([fontsReady, maxWait])]).then(() =>
      setLoading(false)
    )
  }, [])

  return loading
}