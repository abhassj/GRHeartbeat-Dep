import logo1x from '@/assets/brand/logo-1x.webp'
import logo2x from '@/assets/brand/logo.webp'

// Brand identity (name, logo). Business facts live in site.js.
export const brand = {
  name: 'GR Heartbeat',
  // As written in the logo lockup. TODO(client): confirm the registered business name.
  fullName: 'GR Heartbeat Training Academy & Consulting',
  logo: {
    // Trimmed (alpha < 8 zeroed, 2% transparent padding, light edge fringe removed) from
    // docs/brand/logo-master.png, which is the master for any later export. Transparent
    // background. Rendered at most 48 CSS px tall, so 1x = 48 px and 2x = 96 px tall.
    // TODO(client): SVG and a reversed (light-on-dark) version of the approved logo.
    src: logo1x,
    srcSet: `${logo1x} 1x, ${logo2x} 2x`,
    width: 182,
    height: 48,
    alt: 'GR Heartbeat Training Academy & Consulting',
  },
  // How the footer shows the logo on slate: 'chip' (on a white chip, the default) or
  // 'plain' (straight on slate). Both are shown on /styleguide for review.
  footerLogo: 'chip',
}
