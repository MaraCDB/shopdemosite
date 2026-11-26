import { createFileRoute } from '@tanstack/react-router'
import { storyIntro, storySections } from '@/demos/nature/data/story'
import { NaturePhoto } from '@/demos/nature/components/NaturePhoto'

export const Route = createFileRoute('/demo/nature/storia')({
  component: NatureStory,
})

function NatureStory() {
  return (
    <div className="nature-products nature-story">
      <h1 className="nature-products-title">La nostra storia</h1>
      <p className="nature-story-intro">{storyIntro}</p>
      <div className="nature-story-layout">
        <NaturePhoto
          className="nature-story-arch"
          src="/resources/nature/cassa"
          alt="La cassa della bottega"
          height={466}
          sizes="(min-width: 900px) 40vw, 100vw"
        />
        <div className="nature-story-sections">
          {storySections.map((section, index) => (
            <section key={section.heading} className="nature-story-section">
              <span className="nature-story-number">{`0${index + 1}`}</span>
              <h2 className="nature-story-heading">{section.heading}</h2>
              <p className="nature-story-text">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
