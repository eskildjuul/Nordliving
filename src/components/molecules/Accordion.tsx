import { useState, type ReactNode } from 'react'
import Icon from '../atoms/Icon'

interface AccordionProps {
  title: string
  children: ReactNode
}

function Accordion({ title, children }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="accordion">
      <button
        type="button"
        className="accordion__button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <Icon name="chevron-down" />
      </button>
      {isOpen && <div className="accordion__content">{children}</div>}
    </div>
  )
}

export default Accordion
