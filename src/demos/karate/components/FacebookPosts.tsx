import type { IsoDate } from '../../lido/booking/season'
import { formatDayMonthIt } from '../dates'
import type { PhotoName } from '../photos'
import { buildSamplePosts, SAMPLE_POSTS } from '../sampleContent'
import type { DojoState } from '../useDojoContent'
import { KaratePhoto } from './KaratePhoto'

interface FacebookPostsProps {
  state: DojoState | undefined
}

type PostCardData = { id: string; photo: PhotoName; alt: string; text: string; publishedOn?: IsoDate }

/** Latest posts from the dojo page (sample data) with the demo note; dates appear only after mounting. */
export function FacebookPosts({ state }: FacebookPostsProps) {
  const posts: PostCardData[] = state ? buildSamplePosts(state.today) : [...SAMPLE_POSTS]

  return (
    <section id="facebook" className="karate-section" aria-labelledby="karate-posts-title">
      <div className="karate-container">
        <h2 id="karate-posts-title" className="karate-section__title">
          Dalla nostra pagina Facebook
        </h2>
        <ul className="karate-posts">
          {posts.map((post) => (
            <li key={post.id} className="karate-post">
              <KaratePhoto
                name={post.photo}
                alt={post.alt}
                sizes="(min-width: 1184px) 268px, (min-width: 600px) 50vw, 100vw"
                className="karate-post__photo"
              />
              <div className="karate-post__body">
                {post.publishedOn ? (
                  <time dateTime={post.publishedOn} className="karate-post__date">
                    {formatDayMonthIt(post.publishedOn, 'short')}
                  </time>
                ) : (
                  <span className="karate-post__date" aria-hidden="true">
                    &nbsp;
                  </span>
                )}
                <p className="karate-post__text">{post.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="karate-demo-note">Sul tuo sito i post arrivano da soli dalla tua pagina Facebook.</p>
      </div>
    </section>
  )
}
