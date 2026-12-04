import { redirect } from 'next/navigation';

/** /pods has no page of its own yet; Growth Pods is the default side. */
export default function PodsIndex() {
  redirect('/pods/growth');
}
