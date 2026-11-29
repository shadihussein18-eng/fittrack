import useInView from '../hooks/useInView'

/** Fades its children in when they scroll into view. `index` staggers siblings. */
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...rest }) {
  const [ref, visible] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--i': index }} {...rest}>
      {children}
    </Tag>
  )
}
