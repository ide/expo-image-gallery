import { Redirect } from 'expo-router';
import type { JSX } from 'react';

export default function Page(): JSX.Element {
  return <Redirect href="/standard" />;
}
