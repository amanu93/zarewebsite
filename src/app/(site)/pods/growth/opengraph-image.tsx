import { OG_SIZE, podOgImage } from '../_components/pod-og';

export const alt = 'Growth Pods: your own sales and marketing team, from $5,000 a month';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return podOgImage('growth');
}
