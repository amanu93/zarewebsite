import { OG_SIZE, podOgImage } from '../_components/pod-og';

export const alt = 'Build Pods: a tech team embedded in your company, from $4,000 a month';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return podOgImage('build');
}
