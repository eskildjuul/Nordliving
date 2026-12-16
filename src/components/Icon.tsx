import alert from '../assets/icons/alert.svg'
import check from '../assets/icons/check.svg?no-inline'
import chevronDown from '../assets/icons/chevron-down.svg?no-inline'
import inbox from '../assets/icons/inbox.svg'
import search from '../assets/icons/search.svg'

const icons = { alert, check, 'chevron-down': chevronDown, inbox, search }

interface IconProps {
  name: keyof typeof icons
  size?: 'small' | 'medium' | 'large'
}

function Icon({ name, size = 'medium' }: IconProps) {
  const className = `icon icon--${size}`

  // Disse ikoner arver forskellige farver fra de komponenter, der viser dem.
  if (name === 'check' || name === 'chevron-down') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <use href={`${icons[name]}#icon`} />
      </svg>
    )
  }

  return <img className={className} src={icons[name]} alt="" aria-hidden="true" />
}

export default Icon
