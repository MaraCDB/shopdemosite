import { createFileRoute } from '@tanstack/react-router'
import { AnnouncementBand } from '@/demos/karate/components/AnnouncementBand'
import { ContactSection } from '@/demos/karate/components/ContactSection'
import { FacebookPosts } from '@/demos/karate/components/FacebookPosts'
import { Hero } from '@/demos/karate/components/Hero'
import { ScheduleSection } from '@/demos/karate/components/ScheduleSection'
import { TeachersSection } from '@/demos/karate/components/TeachersSection'
import { useDojoContent } from '@/demos/karate/useDojoContent'

export const Route = createFileRoute('/demo/karate/')({
  component: KarateHomePage,
})

function KarateHomePage() {
  const { state } = useDojoContent()

  return (
    <>
      <AnnouncementBand state={state} />
      <Hero state={state} />
      <ScheduleSection state={state} />
      <TeachersSection />
      <FacebookPosts state={state} />
      <ContactSection />
    </>
  )
}
