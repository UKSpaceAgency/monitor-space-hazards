import { Section } from '@react-email/components';

import { Text } from './text';

/** UK Government Security Classifications marking — centred at top and bottom of emails. */
export const OfficialSensitive = () => (
  <Section className="!w-full py-2" style={{ textAlign: 'center' }}>
    <Text className="text-sm font-bold m-0" style={{ textAlign: 'center' }}>
      OFFICIAL-SENSITIVE
    </Text>
  </Section>
);
