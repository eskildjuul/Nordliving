import Accordion from '../molecules/Accordion'

interface CustomerDetailsProps {
  name: string
  email: string
  orderNumber: string
  orderDetails: string
  history: string
}

function CustomerDetails({
  name, email, orderNumber, orderDetails, history,
}: CustomerDetailsProps) {
  return (
    <section className="customer-details">
      <h2>{name}</h2>
      <p>{email}</p>
      <p>Ordrenummer {orderNumber}</p>
      <Accordion title="Ordreoplysninger">{orderDetails}</Accordion>
      <Accordion title="Tidligere henvendelser">{history}</Accordion>
    </section>
  )
}

export default CustomerDetails
