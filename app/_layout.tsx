import { NativeTabs } from 'expo-router/native-tabs';
import type { JSX } from 'react';

export default function RootLayout(): JSX.Element {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="standard">
        <NativeTabs.Trigger.Label>Standard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'photo.stack', selected: 'photo.stack.fill' }}
          drawable="ic_menu_gallery"
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="hdr">
        <NativeTabs.Trigger.Label>HDR</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="sparkles" drawable="star_on" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
