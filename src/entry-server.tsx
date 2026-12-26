import { renderToString } from 'react-dom/server'
import App from './App'
export { CONTACT, getWhatsAppUrl } from './config/contact'
export { SITE, SHARE_IMAGE, PAGES, NOT_FOUND, absoluteUrl, structuredData } from './config/site'
export { SERVICES_LIST } from './data/mockData'

export const render = (pathname: string) => renderToString(<App pathname={pathname} />)
