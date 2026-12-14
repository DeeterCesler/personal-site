import Page from '@/views/CherrySupport'
import { buildMetadata } from '@/seo/metadata'

export const metadata = buildMetadata('/cherry/support')

export default function Route() {
  return <Page />
}
