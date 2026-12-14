import Page from '@/views/CherryPrivacy'
import { buildMetadata } from '@/seo/metadata'

export const metadata = buildMetadata('/cherry/privacy')

export default function Route() {
  return <Page />
}
