import { BookingPageContent } from '@/components/booking/BookingForm'

interface Props {
  searchParams: Promise<{ yacht?: string }>
}

export default async function BookingPage({ searchParams }: Props) {
  const { yacht } = await searchParams
  return <BookingPageContent defaultYacht={yacht ?? ''} />
}
