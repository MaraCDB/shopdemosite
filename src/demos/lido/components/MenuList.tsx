import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { allergenNote, formatMenuPrice, lidoMenu } from '../data/menu'
import { nextTabIndex } from '../data/tabNavigation'

/** Full menu with one tab per category, operable with the arrow keys. */
export function MenuList() {
  const baseId = useId()
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeCategory = lidoMenu[activeIndex]

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targetIndex = nextTabIndex(index, lidoMenu.length, event.key)
    if (targetIndex === undefined) return
    event.preventDefault()
    setActiveIndex(targetIndex)
    tabRefs.current[targetIndex]?.focus()
  }

  return (
    <div className="lido-menu">
      <div className="lido-menu__tabs" role="tablist" aria-label="Categorie del menu">
        {lidoMenu.map((category, index) => (
          <button
            key={category.id}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${category.id}`}
            aria-selected={index === activeIndex}
            aria-controls={`${baseId}-panel`}
            tabIndex={index === activeIndex ? 0 : -1}
            className="lido-menu__tab"
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {category.title}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeCategory.id}`}
        className="lido-menu__panel"
      >
        {activeCategory.groups.map((group) => (
          <section key={group.title} className="lido-menu__group">
            <h3>{group.title}</h3>
            <ul className="lido-menu-block__list">
              {group.items.map((item) => (
                <li key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    {item.description && <span>{item.description}</span>}
                  </div>
                  <strong>{formatMenuPrice(item.price)}</strong>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="lido-menu__note">{allergenNote}</p>
    </div>
  )
}
